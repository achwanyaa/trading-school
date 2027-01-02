"use client";
import { type ReactNode, useMemo, useState } from "react";
import { drillSet } from "@/lib/lesson/drills";
import { drillScores, numberFrom, questionsFor, turnOf } from "@/lib/lesson/share";
import type { Each, LessonState } from "@/lib/lesson/state";
import type { Lesson, Question, Seat, Step } from "@/lib/lesson/types";
import { TutorChat } from "../../tutor/tutor-chat";
import { FIGURES } from "./figures";
import { HourHunt } from "./hour-hunt";
import { Art, Checklist, Contest, Exam, LabStep, Levels, LookBack, Rounds, type Written } from "./later-steps";
import { FrozenChart, TwoAccounts } from "./openers";
import { ReplayStep } from "./replay-step";
import { Results } from "./results";
import type { Update } from "./use-lesson";

export type Names = Record<Seat, string>;
type StepOf<A> = Extract<Step, { activity: A }>;
export type StepProps<S = Step> = { step: S; state: LessonState; update: Update; names: Names };
type All = StepProps & { lesson: Lesson; missed: Each<Question[]>; written: Written; tutor: string | null };

export function StepView(p: All) {
  const { step } = p;
  const inside = (() => {
    switch (step.activity) {
      case "explain": return <Explain step={step} />;
      case "quiz": return <Quiz {...p} step={step} />;
      case "drill": return <Drill {...p} step={step} />;
      case "catch_the_ai": return <CatchTheAi {...p} step={step} />;
      case "guess": return <Guess {...p} step={step} />;
      case "frozen_chart": return <FrozenChart {...p} step={step} />;
      case "two_accounts": return <TwoAccounts {...p} step={step} />;
      case "replay": return <ReplayStep {...p} step={step} />;
      case "hour_hunt": return <HourHunt {...p} step={step} />;
      case "results": return <Results {...p} step={step} lesson={p.lesson} />;
      case "teach_back": return <TeachBack {...p} step={step} />;
      case "journal": return <Journal {...p} step={step} />;
      case "rounds": return <Rounds {...p} step={step} />;
      case "lab": return <LabStep {...p} step={step} />;
      case "contest": return <Contest {...p} step={step} />;
      case "levels": return <Levels {...p} step={step} />;
      case "checklist": return <Checklist {...p} step={step} />;
      case "look_back": return <LookBack {...p} step={step} />;
      case "exam": return <Exam {...p} step={step} />;
    }
  })();
  const look = step.activity === "catch_the_ai" ? "band ask" : step.activity === "replay" || step.activity === "frozen_chart" || step.activity === "two_accounts" || step.activity === "levels" || step.activity === "rounds" ? "band mkt" : "band";
  return <section className={look} aria-label={step.title}><div className="in">{step.title && <h2>{step.title}</h2>}{inside}</div></section>;
}

export const Text = ({ lines }: { lines: string[] }) => <>{lines.map((t) => <p key={t}>{t}</p>)}</>;

function Explain({ step }: { step: StepOf<"explain"> }) {
  const Figure = step.figure && FIGURES[step.figure];
  const [head, ...rows] = step.table ?? [];
  return (
    <>
      {step.todo ? <ol className="todo">{step.text.map((t) => <li key={t}>{t}</li>)}</ol> : <Text lines={step.text} />}
      {step.art && <Art art={step.art} />}
      {Figure && <div className="fig"><Figure /></div>}
      {step.code && <pre className="code">{step.code}</pre>}
      {head && <div className="wide"><table className="grid"><thead><tr>{head.map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i ? <td key={i}>{c}</td> : <th scope="row" key={i}>{c}</th>))}</tr>)}</tbody></table></div>}
      {step.after && <Text lines={step.after} />}
    </>
  );
}

/** Each learner's own copy of something, one at a time. */
export function Tabs({ here, names, children, done }: { here: Seat[]; names: Names; children: (seat: Seat) => ReactNode; done?: (seat: Seat) => boolean }) {
  const [on, setOn] = useState<Seat>(here[0]!);
  const seat = here.includes(on) ? on : here[0]!;
  return (
    <>
      {here.length > 1 && (
        <div className="seg" role="group" aria-label="Whose turn?">
          {here.map((s) => <button key={s} aria-pressed={s === seat} onClick={() => setOn(s)}>{names[s]}{done?.(s) ? " ✓" : ""}</button>)}
        </div>
      )}
      <div key={seat}>{children(seat)}</div>
    </>
  );
}

const pickOf = (state: LessonState, id: string): Each<number> => state.picks[id] ?? {};
const setPick = (update: Update, id: string, seat: Seat, n: number) => update((s) => ({ ...s, picks: { ...s.picks, [id]: { ...s.picks[id], [seat]: n } } }));
export const allPicked = (state: LessonState, id: string) => state.here.every((s) => pickOf(state, id)[s] !== undefined);

/** One row of choices for each learner. Nobody can change theirs, and nothing is shown until everyone has chosen. */
export function Commit({ id, options, right, state, update, names }: { id: string; options: string[]; right?: number; state: LessonState; update: Update; names: Names }) {
  const picks = pickOf(state, id), open = allPicked(state, id);
  return (
    <div className="commit">
      {state.here.map((s) => {
        const mine = picks[s];
        return (
          <fieldset key={s} disabled={mine !== undefined}>
            <legend>{names[s]}{mine !== undefined && !open ? ", locked in" : ""}</legend>
            {options.map((o, i) => (
              <button key={o} className={!open ? undefined : i === right ? "ok" : i === mine && right !== undefined ? "no" : undefined} aria-pressed={open && mine === i} onClick={() => setPick(update, id, s, i)}>{o}</button>
            ))}
          </fieldset>
        );
      })}
    </div>
  );
}

function Guess({ step, ...p }: StepProps<StepOf<"guess">>) {
  return <><p className="ask-q">{step.q}</p><Commit id={step.id} options={step.options} right={step.right} {...p} /><div role="status">{allPicked(p.state, step.id) && <Text lines={step.text} />}</div></>;
}

function CatchTheAi({ step, state, update, names }: StepProps<StepOf<"catch_the_ai">>) {
  const picks = pickOf(state, step.id), open = allPicked(state, step.id), waiting = state.here.filter((s) => picks[s] === undefined), next = waiting.length ? turnOf(waiting, step.id, 0) : undefined;
  return (
    <>
      <p>You ask: “{step.ask}” Here are three answers an AI could give, all sounding sure.</p>
      <p role="status"><b>{next ? `${names[next]}, which one do you trust?` : "Here’s what each one did."}</b></p>
      <div className="cards">
        {step.answers.map((a, i) => (
          <button key={a.say} disabled={open} className={open ? (i === step.right ? "ok" : "no") : undefined} onClick={() => next && setPick(update, step.id, next, i)}>
            <b>{a.big}</b>{a.say}
            {open && <span className="why">{i === step.right ? "Right. " : "Wrong. "}{a.why}{state.here.filter((s) => picks[s] === i).map((s) => ` ${names[s]} picked this.`)}</span>}
          </button>
        ))}
      </div>
    </>
  );
}

function Quiz({ step, state, update, names, missed }: StepProps<StepOf<"quiz">> & Pick<All, "missed">) {
  const forSeat = (s: Seat) => { const { today, again } = questionsFor(step, s, missed[s]); return [...today, ...again]; };
  const given = (s: Seat) => state.quiz[step.id]?.[s] ?? {};
  const answer = (seat: Seat, q: Question, i: number) => update((s) => {
    const was = s.quiz[step.id]?.[seat]?.[q.id];
    return { ...s, quiz: { ...s.quiz, [step.id]: { ...s.quiz[step.id], [seat]: { ...s.quiz[step.id]?.[seat], [q.id]: { first: was?.first ?? i, last: i } } } } };
  });
  return (
    <>
      {step.intro && <p>{step.intro}</p>}
      <Tabs here={state.here} names={names} done={(s) => forSeat(s).every((q) => given(s)[q.id])}>
        {(seat) => {
          const list = forSeat(seat), fresh = questionsFor(step, seat).today.length, mine = given(seat), answered = list.filter((q) => mine[q.id]);
          return (
            <>
              {list.map((q, n) => {
                const a = mine[q.id], right = a?.last === q.answer;
                return (
                  <div className="q" key={q.id}>
                    <b>{n + 1}. {q.q}</b>{n >= fresh && <span className="tag">You missed this before</span>}
                    <div className="o">{q.options.map((o, i) => <button key={o} disabled={right} className={a?.last === i ? (right ? "ok" : "no") : undefined} onClick={() => answer(seat, q, i)}>{o}</button>)}</div>
                    <p role="status">{a && (right ? q.why : "Not quite. Try again.")}</p>
                  </div>
                );
              })}
              {answered.length === list.length && <p><b>{names[seat]} got {list.filter((q) => mine[q.id]!.first === q.answer).length} of {list.length} right first time.</b></p>}
            </>
          );
        }}
      </Tabs>
    </>
  );
}

/** A set number of questions, then it's done. Learners take turns, and nobody gets a question twice. */
function Drill({ step, state, update, names }: StepProps<StepOf<"drill">>) {
  const d = state.drills[step.id] ?? { n: 0, right: 0, choice: null }, { here } = state, team = here.join("");
  const questions = useMemo(() => drillSet(step.kinds, numberFrom(step.id + team), step.goal), [step, team]);
  const set = (x: typeof d) => update((s) => ({ ...s, drills: { ...s.drills, [step.id]: x } }));
  if (d.n >= step.goal) {
    const scores = drillScores(state, step.id, step.goal);
    return (
      <div role="status">
        <p><b>Done.</b> {here.length > 1 && scores ? scores.map((x) => `${names[x.seat]} got ${x.right} of ${x.of}.`).join(" ") : `You got ${d.right} of ${d.n} right.`} {d.right >= d.n * 0.8 ? "That’s solid. Move on when you’re ready." : "Talk through the ones that went wrong, then move on."}</p>
      </div>
    );
  }
  const q = questions[d.n]!, turn = turnOf(here, step.id, d.n), last = d.n + 1 === step.goal;
  return (
    <>
      {step.intro && <p>{step.intro}</p>}
      <p><b>Question {d.n + 1} of {step.goal}.</b> {d.right} right so far.</p>
      <progress max={step.goal} value={d.n + (d.choice === null ? 0 : 1)} aria-label="Questions answered" />
      <div className="q">
        {here.length > 1 && <span className="tag">{names[turn]}’s turn</span>}
        <b className="ask-q">{q.q}</b>
        <div className="o">{q.options.map((o, i) => (
          <button key={o} disabled={d.choice !== null} className={d.choice === null ? undefined : i === q.answer ? "ok" : i === d.choice ? "no" : undefined}
            onClick={() => set({ ...d, choice: i, ...(i === q.answer ? { right: d.right + 1, by: { ...d.by, [turn]: (d.by?.[turn] ?? 0) + 1 } } : { by: d.by ?? {} }) })}>{o}</button>
        ))}</div>
        <div role="status">{d.choice !== null && <p>{d.choice === q.answer ? "Right. " : "Not this time. "}{q.why}</p>}</div>
        {d.choice !== null && <button className="go" onClick={() => set({ ...d, n: d.n + 1, choice: null })}>{last ? "See how you did" : "Next question"}</button>}
      </div>
    </>
  );
}

function TeachBack({ step, state, update, lesson, tutor }: StepProps<StepOf<"teach_back">> & Pick<All, "lesson" | "tutor">) {
  return (
    <>
      <p>{state.here.length > 1 ? step.intro : "Explain it out loud, as if to someone who has never heard of it. If you get stuck, go back to that part and try again."}</p>
      <TutorChat alone={state.here.length === 1} day={lesson.day} questions={lesson.tutor.questions} tutor={tutor} saved={state.chats[step.id]} onSave={(chats) => update((s) => ({ ...s, chats: { ...s.chats, [step.id]: chats } }))} />
    </>
  );
}

function Journal({ step, state, update, names }: StepProps<StepOf<"journal">>) {
  return (
    <>
      <p>{step.intro}</p>
      <Tabs here={state.here} names={names} done={(s) => step.prompts.every((_, i) => state.journal[step.id]?.[s]?.[i]?.trim())}>
        {(seat) => step.prompts.map((prompt, i) => (
          <label className="write" key={prompt}>{prompt}
            <textarea maxLength={2000} value={state.journal[step.id]?.[seat]?.[i] ?? ""} onChange={(e) => {
              const text = e.target.value;
              update((s) => {
                const mine = step.prompts.map((_, j) => s.journal[step.id]?.[seat]?.[j] ?? "");
                mine[i] = text;
                return { ...s, journal: { ...s.journal, [step.id]: { ...s.journal[step.id], [seat]: mine } } };
              });
            }} />
          </label>
        ))}
      </Tabs>
    </>
  );
}
