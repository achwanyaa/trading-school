"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { type Clock, pause, resume, start, timeLeft, wake } from "@/lib/lesson/clock";
import { emptyState, type LessonState } from "@/lib/lesson/state";
import type { Lesson, Question, Seat } from "@/lib/lesson/types";
import type { OpenedLesson } from "@/server/lesson";
import { postJson } from "../../post";

/** `within` is how soon it must be saved, in milliseconds. Leave it out for anything the learner did. */
export type Update = (change: (s: LessonState) => LessonState, within?: number) => void;
type Live = { beat: number; clock: Clock; state: LessonState };
type Status = "saved" | "saving" | "failed" | "behind";

const SAVE_AFTER_MS = 600, HEARTBEAT_MS = 20_000;

/** Loads a lesson, keeps its clock and saves every change. One save at a time, and always the newest. */
export function useLesson(lesson: Lesson) {
  const [live, setLive] = useState<Live | null>(null);
  const [extra, setExtra] = useState<{ missed: Record<Seat, Question[]>; finished: Seat[] }>({ missed: { a: [], b: [] }, finished: [] });
  const [status, setStatus] = useState<Status>("saved");
  const [error, setError] = useState("");
  const [now, setNow] = useState(0);
  const latest = useRef<Live | null>(null);
  const io = useRef({ writer: "", seq: 0, version: 0, dirty: false, busy: null as Promise<void> | null, timer: undefined as ReturnType<typeof setTimeout> | undefined, due: Infinity, behind: false, tick: 0 });
  const day = lesson.day;

  const body = useCallback((l: Live) => {
    const t = Date.now();
    return { day, beat: l.beat, leftMs: timeLeft(l.clock, t), running: l.clock.since !== null, state: l.state, version: io.current.version, writer: io.current.writer, seq: ++io.current.seq };
  }, [day]);

  /** Resolves once everything so far is saved. Throws if it couldn't be. */
  const flush = useCallback(async (): Promise<void> => {
    const c = io.current;
    clearTimeout(c.timer);
    c.due = Infinity;
    while (c.busy) await c.busy.catch(() => {});
    if (c.behind) throw new Error("This lesson has moved on in another window.");
    if (!c.dirty || !latest.current) return;
    c.dirty = false;
    setStatus("saving");
    c.busy = postJson<{ version: number | null }>("/api/lesson/save", body(latest.current)).then(({ version }) => {
      if (version === null) {
        c.behind = true;
        setStatus("behind");
        throw new Error("This lesson has moved on in another window.");
      }
      c.version = version;
      setStatus("saved");
    });
    try {
      await c.busy;
    } catch (e) {
      if (!c.behind) {
        c.dirty = true;
        setStatus("failed");
        c.timer = setTimeout(() => void flush().catch(() => {}), 5000);
      }
      throw e;
    } finally {
      c.busy = null;
    }
    if (c.dirty) await flush();
  }, [body]);

  const change = useCallback((next: (l: Live) => Live, within = SAVE_AFTER_MS) => {
    if (!latest.current || io.current.behind) return;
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
    io.current.writer = crypto.randomUUID();
    postJson<OpenedLesson>("/api/lesson/open", { day }).then((o) => {
      if (gone) return;
      const t = Date.now(), ahead = t - o.now, s = o.saved;
      io.current.version = s?.version ?? 0;
      io.current.tick = t;
      latest.current = s
        ? { beat: Math.min(s.beat, lesson.beats.length - 1), state: s.state, clock: resume({ left_ms: s.left_ms, running_since: s.running_since && new Date(Date.parse(s.running_since) + ahead).toISOString() }, t) }
        : { beat: 0, state: emptyState([]), clock: { leftMs: lesson.beats[0]!.minutes * 60_000, since: null } };
      setExtra({ missed: o.missed, finished: o.finished });
      setNow(t);
      setLive(latest.current);
    }).catch((e) => { if (!gone) setError(e.message); });

    // Sent as the page closes, so the last half-second isn't lost.
    const leave = () => {
      const c = io.current;
      if (!latest.current?.state.here.length || c.behind || (!c.dirty && latest.current.clock.since === null)) return;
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
  }, [day, lesson, body]);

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
    const beat = setInterval(() => { io.current.dirty = true; void flush().catch(() => {}); }, HEARTBEAT_MS);
    return () => { clearInterval(tick); clearInterval(beat); };
  }, [running, change, flush]);

  const minutes = (i: number) => lesson.beats[i]!.minutes * 60_000;
  return {
    live, status, error, ...extra, flush,
    left: live ? timeLeft(live.clock, Math.max(now, live.clock.since ?? 0)) : 0,
    update: useCallback<Update>((f, within) => change((l) => ({ ...l, state: f(l.state) }), within), [change]),
    toggleClock: () => change((l) => ({ ...l, clock: l.clock.since === null ? start(l.clock, Date.now()) : pause(l.clock, Date.now()) })),
    begin: (here: Seat[]) => change(() => ({ beat: 0, state: emptyState(here), clock: { leftMs: minutes(0), since: Date.now() } })),
    next: () => change((l) => (l.beat + 1 < lesson.beats.length ? { ...l, beat: l.beat + 1, clock: { leftMs: minutes(l.beat + 1), since: Date.now() } } : l)),
    close: () => change((l) => ({ ...l, clock: pause(l.clock, Date.now()), state: { ...l.state, done: true } })),
  };
}
