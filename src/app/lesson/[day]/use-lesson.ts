"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { type Clock, ledElsewhere, pause, resume, start, timeLeft, wake } from "@/lib/lesson/clock";
import { type Each, emptyState, type LessonState } from "@/lib/lesson/state";
import type { Room } from "@/lib/lesson/rooms";
import type { Lesson, Question, Seat } from "@/lib/lesson/types";
import type { OpenedLesson, SavedLesson } from "@/server/lesson";
import { postJson } from "../../post";

/** `within` is how soon it must be saved, in milliseconds. Leave it out for anything the learner did. */
export type Update = (change: (s: LessonState) => LessonState, within?: number) => void;
type Live = { beat: number; clock: Clock; state: LessonState };
type Status = "saved" | "saving" | "failed";

/** A save is normally back in under a second. The second limit is for a line that's slow, not dead. */
const SAVE_LIMIT_MS = 8000, SLOW_LIMIT_MS = 25_000;
const SAVE_AFTER_MS = 1500, HEARTBEAT_MS = 20_000, FOLLOW_MS = 3000, QUIET_MS = 60_000;
const ELSEWHERE = "This lesson is being led from another screen.";

/**
 * Loads a lesson, keeps its clock and saves every change. One save at a time, and always the newest.
 * Only one screen leads. Any other one open on the same lesson follows it, read-only, until someone presses "Lead from here".
 */
export function useLesson(lesson: Lesson, room: Room) {
  const [live, setLive] = useState<Live | null>(null);
  const [extra, setExtra] = useState<{ missed: Each<Question[]>; finished: Seat[]; owed: Each<number[]>; written: OpenedLesson["written"] }>({ missed: {}, finished: [], owed: {}, written: {} });
  const [status, setStatus] = useState<Status>("saved");
  const [error, setError] = useState("");
  const [now, setNow] = useState(0);
  const [following, setFollowing] = useState(false);
  const latest = useRef<Live | null>(null);
  const io = useRef({ writer: "", seq: 0, version: 0, dirty: false, busy: null as Promise<void> | null, timer: undefined as ReturnType<typeof setTimeout> | undefined, due: Infinity, follow: false, tick: 0, heard: 0, failed: false });
  const day = lesson.day;

  /** Puts a saved lesson on screen. The server's clock and this laptop's may differ, so the gap between them is taken out. */
  const show = useCallback((s: SavedLesson, serverNow: number) => {
    const t = Date.now(), ahead = t - serverNow;
    io.current.version = s.version;
    io.current.heard = t;
    latest.current = { beat: Math.min(s.beat, lesson.beats.length - 1), state: s.state, clock: resume({ left_ms: s.left_ms, running_since: s.running_since && new Date(Date.parse(s.running_since) + ahead).toISOString() }, t) };
    setNow(t);
    setLive(latest.current);
  }, [lesson]);

  const follow = useCallback((on: boolean) => { io.current.follow = on; setFollowing(on); }, []);

  const body = useCallback((l: Live) => {
    const t = Date.now();
    return { day, room, beat: l.beat, leftMs: timeLeft(l.clock, t), running: l.clock.since !== null, state: l.state, version: io.current.version, writer: io.current.writer, seq: ++io.current.seq };
  }, [day, room]);

  /** Resolves once everything so far is saved. Throws if it couldn't be. */
  const flush = useCallback(async (): Promise<void> => {
    const c = io.current;
    clearTimeout(c.timer);
    c.due = Infinity;
    while (c.busy) await c.busy.catch(() => {});
    if (c.follow) throw new Error(ELSEWHERE);
    if (!c.dirty || !latest.current) return;
    c.dirty = false;
    setStatus("saving");
    c.busy = postJson<{ version: number | null }>("/api/lesson/save", body(latest.current), { limitMs: c.failed ? SLOW_LIMIT_MS : SAVE_LIMIT_MS }).then(({ version }) => {
      c.failed = false;
      if (version === null) {
        follow(true);
        setStatus("saved");
        throw new Error(ELSEWHERE);
      }
      c.version = version;
      setStatus("saved");
    });
    try {
      await c.busy;
    } catch (e) {
      if (!c.follow) {
        c.dirty = c.failed = true;
        setStatus("failed");
        // Sent again as a new save, so a late copy of this one can't overwrite it.
        c.timer = setTimeout(() => void flush().catch(() => {}), 2000);
      }
      throw e;
    } finally {
      c.busy = null;
    }
    if (c.dirty) await flush();
  }, [body, follow]);

  const change = useCallback((next: (l: Live) => Live, within = SAVE_AFTER_MS) => {
    if (!latest.current || io.current.follow) return;
    latest.current = next(latest.current);
    setLive(latest.current);
    io.current.dirty = true;
    // A steady stream of changes, like a moving chart, must not keep pushing the save back.
    const c = io.current, due = Date.now() + within;
    if (due >= c.due) return;
    clearTimeout(c.timer);
    c.due = due;
    c.timer = setTimeout(() => void flush().catch(() => {}), within);
  }, [flush]);

  useEffect(() => {
    let gone = false;
    const key = `lesson-${day}-${room}-screen`, before = sessionStorage.getItem(key);
    io.current.writer = crypto.randomUUID();
    sessionStorage.setItem(key, io.current.writer);
    postJson<OpenedLesson>("/api/lesson/open", { day, room }, { limitMs: 15_000, tries: 3 }).then((o) => {
      if (gone) return;
      io.current.tick = Date.now();
      setExtra({ missed: o.missed, finished: o.finished, owed: o.owed, written: o.written });
      if (o.saved) {
        show(o.saved, o.now);
        follow(ledElsewhere(o.saved, before ? [before] : [], o.now));
      } else {
        latest.current = { beat: 0, state: emptyState([]), clock: { leftMs: lesson.beats[0]!.minutes * 60_000, since: null } };
        setLive(latest.current);
      }
    }).catch((e) => { if (!gone) setError(e.message); });

    // Sent as the page closes, so the last half-second isn't lost.
    const leave = () => {
      const c = io.current;
      if (!latest.current?.state.here.length || c.follow || (!c.dirty && latest.current.clock.since === null)) return;
      const text = JSON.stringify(body(latest.current));
      if (text.length < 60_000) void fetch("/api/lesson/save", { method: "POST", headers: { "content-type": "application/json" }, body: text, keepalive: true }).catch(() => {});
      c.dirty = false;
    };
    addEventListener("pagehide", leave);
    return () => {
      gone = true;
      removeEventListener("pagehide", leave);
      clearTimeout(io.current.timer);
      leave();
    };
  }, [day, room, lesson, body, show, follow]);

  const running = live?.clock.since != null;
  useEffect(() => {
    if (!running) return;
    io.current.tick = Date.now();
    const tick = setInterval(() => {
      const t = Date.now(), l = latest.current!, woke = wake(l.clock, io.current.tick, t);
      io.current.tick = t;
      if (woke !== l.clock) change((x) => ({ ...x, clock: woke }));
      setNow(t);
    }, 500);
    // Keeps the saved clock fresh, so closing the laptop costs seconds at most.
    const beat = setInterval(() => { if (!io.current.follow) { io.current.dirty = true; void flush().catch(() => {}); } }, HEARTBEAT_MS);
    return () => { clearInterval(tick); clearInterval(beat); };
  }, [running, change, flush]);

  useEffect(() => {
    if (!following) return;
    let gone = false, timer: ReturnType<typeof setTimeout>;
    const look = async () => {
      const c = io.current;
      if (!document.hidden) {
        const r = await postJson<{ saved: SavedLesson | null; now: number }>("/api/lesson/watch", { day, room, version: c.version }, { limitMs: 10_000 }).catch(() => null);
        if (gone || !c.follow) return;
        if (r?.saved && r.saved.version > c.version) {
          show(r.saved, r.now);
          if (r.saved.state.done) return follow(false);
        } else if (r && latest.current?.clock.since != null && Date.now() - c.heard > QUIET_MS) {
          // The other screen was closed. Its time stops where it last saved.
          latest.current = { ...latest.current, clock: { leftMs: latest.current.clock.leftMs, since: null } };
          setLive(latest.current);
        }
      }
      timer = setTimeout(() => void look(), FOLLOW_MS);
    };
    void look();
    return () => { gone = true; clearTimeout(timer); };
  }, [following, day, room, show, follow]);

  /** Takes the newest version and saves it from here, so the other screen starts following this one. */
  const lead = useCallback(async () => {
    const c = io.current;
    for (let tries = 0; tries < 3; tries++) {
      const r = await postJson<{ saved: SavedLesson | null; now: number }>("/api/lesson/watch", { day, room, version: 0 }, { limitMs: 10_000, tries: 2 }).catch(() => null);
      if (!r) return setStatus("failed");
      if (r.saved) show(r.saved, r.now);
      c.follow = false;
      c.dirty = true;
      await flush().catch(() => {});
      // If the other screen saved in between, this one is following again, so try once more.
      if (!c.follow) return setFollowing(false);
    }
  }, [day, room, flush, show]);

  const minutes = (i: number) => lesson.beats[i]!.minutes * 60_000;
  return {
    live, status, error, ...extra, flush, following, lead,
    left: live ? timeLeft(live.clock, Math.max(now, live.clock.since ?? 0)) : 0,
    update: useCallback<Update>((f, within) => change((l) => ({ ...l, state: f(l.state) }), within), [change]),
    toggleClock: () => change((l) => ({ ...l, clock: l.clock.since === null ? start(l.clock, Date.now()) : pause(l.clock, Date.now()) })),
    begin: (here: Seat[]) => change(() => ({ beat: 0, state: emptyState(here), clock: { leftMs: minutes(0), since: Date.now() } })),
    next: () => change((l) => (l.beat + 1 < lesson.beats.length ? { ...l, beat: l.beat + 1, clock: { leftMs: minutes(l.beat + 1), since: Date.now() } } : l)),
    /** `passed` is everyone whose day was recorded. */
    close: (passed: Seat[]) => {
      setExtra((x) => ({ ...x, finished: [...new Set([...x.finished, ...passed])] }));
      change((l) => ({ ...l, clock: pause(l.clock, Date.now()), state: { ...l.state, done: true } }));
    },
  };
}
