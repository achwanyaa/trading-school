"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { clockText } from "@/lib/lesson/clock";
import type { Each } from "@/lib/lesson/state";
import { needsOthers, type Room, seatsIn } from "@/lib/lesson/rooms";
import { BEAT_NAMES, type Lesson, type Seat } from "@/lib/lesson/types";
import type { Finished } from "@/server/lesson";
import { postJson } from "../../post";
import { type Names, StepView } from "./steps";
import { useLesson } from "./use-lesson";

type Props = { lesson: Lesson; room: Room; title: string; cover: string; cliffhanger: string | null; trial: boolean; /** The lesson after this one. */ next: number | null; names: Names; tutor: string | null };

export function Player({ lesson, room, title, cover, cliffhanger, trial, next, names, tutor }: Props) {
  const L = useLesson(lesson, room);
  /** An earlier part they've gone back to look at. The clock stays with the part they're on. */
  const [back, setBack] = useState<number | null>(null);
  const [ending, setEnding] = useState(""), [retake, setRetake] = useState<Finished["retake"]>([]);
  const head = useRef<HTMLHeadingElement>(null), moved = useRef(false);
  const shown = back ?? L.live?.beat ?? 0;
  useEffect(() => {
    // Lands on the new part's heading, but leaves the page alone when it first loads.
    if (moved.current || L.following) head.current?.focus();
  }, [shown]);

  if (L.error) return <section className="band"><div className="in"><h1>{title}</h1><p className="err" role="alert">{L.error}</p><button onClick={() => location.reload()}>Try again</button></div></section>;
  if (!L.live) return <section className="band"><div className="in"><h1>{title}</h1><p role="status">Opening the lesson…</p></div></section>;

  const { beat, state } = L.live, here = state.here;
  const done = here.length > 0 && (state.done || here.every((s) => L.finished.includes(s)));
  if (!here.length || (done && back === null)) {
    return <Door {...{ lesson, room, title, cover, cliffhanger, trial, next, names, done, finished: L.finished, owed: L.owed, retake, onBegin: L.begin, onLook: () => setBack(0) }} />;
  }

  const now = lesson.beats[shown]!, last = beat === lesson.beats.length - 1, running = L.live.clock.since !== null;
  const go = (to: number | null) => { moved.current = true; setBack(to); };
  async function finish() {
    setEnding("Working out your scores…");
    try {
      // One more go if the first save got lost on the way.
      await L.flush().catch(() => L.flush());
      const r = await postJson<Finished>("/api/lesson/finish", { day: lesson.day, room }, { limitMs: 20_000, tries: 3 });
      setRetake(r.retake);
      L.close(r.recorded ? here.filter((s) => !r.retake.some((x) => x.seat === s)) : []);
      setEnding("");
    } catch (e) {
      setEnding(e instanceof Error ? e.message : "That didn't go through. Try again.");
    }
  }

  return (
    <>
      <div className="bar">
        <div className="in">
          <span className="bar-now"><b>{BEAT_NAMES[lesson.beats[beat]!.type]}</b> {beat + 1} of {lesson.beats.length}</span>
          {!done && <span className="clk" role="timer">{clockText(L.left)}</span>}
          {!done && !L.following && <button onClick={L.toggleClock}>{running ? "Pause clock" : "Start clock"}</button>}
          {!done && !L.following && !last && back === null && <button className="go" onClick={() => { moved.current = true; L.next(); }}>Next part</button>}
          {back !== null && <button className="go" onClick={() => go(null)}>{done ? "Back to the summary" : "Back to where you were"}</button>}
          <span className="bar-save" role="status">{L.following ? "Following" : L.status === "failed" ? "Not saved yet. Trying again…" : L.status === "saving" ? "Saving…" : L.status === "saved" ? "Saved" : ""}</span>
        </div>
      </div>
      {L.following && (
        <div className="note calm" role="status"><div className="in row"><span><b>Another screen is leading this lesson.</b> This one follows along.</span><button onClick={L.lead}>Lead from here</button></div></div>
      )}
      <header className="band yel beat-head">
        <div className="in">
          {trial && <p className="tag">Trial run. Nothing here counts towards your scores.</p>}
          <h1 ref={head} tabIndex={-1}>{now.title}</h1>
          <p>{back !== null ? "You’re looking back at an earlier part." : L.left === 0 ? "Time’s up for this part. Finish your thought, then move on." : `${now.minutes} minutes. Day ${lesson.day}: ${title}.`}</p>
          {here.length === 1 && needsOthers(now) && <p><b>On your own today?</b> Where it asks for someone else, do both sides yourself, out loud.</p>}
          <ol className="parts" aria-label="Parts of today’s lesson">
            {lesson.beats.map((b, i) => (
              <li key={i} style={{ flexGrow: b.minutes }}>
                <button disabled={i > beat || i === shown} aria-current={i === shown ? "step" : undefined} className={i < beat || done ? "was" : undefined} title={b.title}
                  onClick={() => go(i === beat && !done ? null : i)}><span className="sr">{`Part ${i + 1}: ${b.title}`}</span></button>
              </li>
            ))}
          </ol>
        </div>
      </header>
      {/* Swapping between leading and following starts each step afresh, so nothing keeps playing on the wrong screen. */}
      <fieldset key={L.following ? "following" : "leading"} className="steps" disabled={L.following}>
        {now.steps.map((step) => (
          <StepView key={step.id} step={step} lesson={lesson} state={state} update={L.update} names={names} missed={L.missed} written={L.written} tutor={tutor} />
        ))}
      </fieldset>
      <section className="band soft">
        <div className="in row">
          {back !== null ? <button className="go" onClick={() => go(null)}>{done ? "Back to the summary" : "Back to where you were"}</button>
            : L.following ? <span>The screen that’s leading moves everyone on.</span>
            : last ? <button className="go" disabled={ending === "Working out your scores…"} onClick={finish}>Finish day {lesson.day}</button>
            : <button className="go" onClick={() => { moved.current = true; L.next(); }}>Next: {lesson.beats[beat + 1]!.title}</button>}
          <span role="status">{ending}</span>
        </div>
      </section>
    </>
  );
}

type DoorProps = Pick<Props, "lesson" | "room" | "title" | "cover" | "cliffhanger" | "trial" | "next" | "names"> & { done: boolean; finished: Seat[]; owed: Each<number[]>; retake: Finished["retake"]; onBegin: (here: Seat[]) => void; onLook: () => void };

/** Before the lesson starts, and after it ends. */
function Door({ lesson, room, title, cover, cliffhanger, trial, next, names, done, finished, owed, retake, onBegin, onLook }: DoorProps) {
  const seats = seatsIn(room).filter((s) => names[s]);
  const free = seats.filter((s) => !finished.includes(s) && !owed[s]?.length);
  const behind = seats.filter((s) => !finished.includes(s) && owed[s]?.length), left = [...free, ...behind];
  const [here, setHere] = useState<Seat[]>(free);
  const start = here.filter((s) => free.includes(s));
  return (
    <>
      <header className="band yel"><div className="in">
        {trial && <p className="tag">Trial run. Nothing here counts towards your scores.</p>}
        <h1>{done ? `Day ${lesson.day} done` : title}</h1>
        <p>{done ? (cliffhanger ?? "See you next time.") : `Day ${lesson.day}. ${cover}.`}</p>
      </div></header>
      {done && (
        <section className="band"><div className="in">
          {retake.map((r) => <p key={r.seat}><b>{names[r.seat]} hasn’t passed yet.</b> {r.why.join(" ")} That’s what a test is for. Go back over the weak days, then take it again. The next lesson opens once it’s passed.</p>)}
          {next && !trial && seats.some((s) => finished.includes(s)) && <p>Day {next} is open now. Go straight on, or come back to it whenever you like.</p>}
          <div className="row">{next && !trial && seats.some((s) => finished.includes(s)) && <Link className="btn go" href={`/lesson/${next}`}>Go on to Day {next}</Link>}<Link className="btn" href="/">See your scores</Link><button onClick={onLook}>Look back through the lesson</button></div>
        </div></section>
      )}
      {left.length > 0 && (
        <section className={done ? "band soft" : "band"}><div className="in">
          <h2>{done ? (trial ? "Run it again?" : `${new Intl.ListFormat("en-GB").format(left.map((s) => names[s]))} ${left.length === 1 ? "hasn’t" : "haven’t"} done this one yet`) : room === "all" ? "Who’s here today?" : `${names[room]}, this one is yours`}</h2>
          {done && free.length > 0 && <p>{trial ? "This clears your answers from the last trial." : "Starting it clears the answers on screen. Scores already saved stay saved."}</p>}
          {behind.map((s) => {
            const [first, ...more] = owed[s]!;
            return <p key={s}><b>{names[s]} has Day {first} to do first.</b> {more.length > 0 && `Then ${more.length === 1 ? "one more" : `${more.length} more`} before this one. `}<Link href={`/lesson/${first}`}>Open Day {first}</Link></p>;
          })}
          {free.length > 0 && room === "all" && <div className="who">
            {free.map((s) => (
              <label key={s}><input type="checkbox" checked={start.includes(s)} onChange={(e) => setHere(e.target.checked ? [...here, s].sort() : here.filter((x) => x !== s))} /> {names[s]}</label>
            ))}
          </div>}
          {free.length > 0 && <button className={done ? undefined : "go"} disabled={!start.length} onClick={() => onBegin([...start].sort())}>{done ? "Start from the beginning" : "Start the clock"}</button>}
          {!done && <p className="after">{lesson.beats.reduce((n, b) => n + b.minutes, 0)} minutes in {lesson.beats.length} parts. You can pause at any time, and your place is always saved.</p>}
        </div></section>
      )}
    </>
  );
}
