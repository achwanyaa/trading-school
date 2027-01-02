import "server-only";
import { randomUUID } from "node:crypto";
import { LESSON_DAYS, lessonFor, questionById } from "@/content/lessons";
import { owedBefore } from "@/lib/progress";
import { isTrial } from "@/lib/lesson/access";
import { chartFor, grade } from "@/lib/lesson/run";
import { markPaper } from "@/lib/lesson/exam";
import type { Room } from "@/lib/lesson/rooms";
import { roundCount, roundKey, roundOf } from "@/lib/lesson/rounds";
import { type Each, type LessonState, lessonState, runKey, runSeats } from "@/lib/lesson/state";
import { type Lesson, type Question, type Seat, stepsIn, type Step } from "@/lib/lesson/types";
import { type Learner, signedIn } from "./auth";
import { Refusal } from "./refusal";
import { adminClient, userClient } from "./supabase";

/** Old mistakes come back a few at a time. */
const MOST_MISSED = 6;

export type SavedLesson = { beat: number; left_ms: number; running_since: string | null; state: LessonState; version: number; writer: string };
export type OpenedLesson = { saved: SavedLesson | null; missed: Each<Question[]>; finished: Seat[]; /** What each learner wrote on earlier days, for steps that look back at it. */ written: Record<string, Each<{ prompt: string; body: string }[]>>; /** Earlier lessons each learner has to do first. */ owed: Each<number[]>; now: number };

export function openDay(day: number): { lesson: Lesson; trial: boolean } {
  const lesson = lessonFor(day);
  if (!lesson) throw new Refusal("This lesson isn't written yet.", 404);
  return { lesson, trial: isTrial(new Date()) };
}

async function savedLesson(day: number, trial: boolean, room: Room): Promise<SavedLesson | null> {
  const db = await userClient();
  const { data, error } = await db.from("lesson_progress").select("beat,left_ms,running_since,state,version,writer").eq("day", day).eq("trial", trial).eq("room", room);
  if (error) throw new Error(`Couldn't read the lesson: ${error.message}`);
  const row = data[0];
  return row ? { ...row, state: lessonState.parse(row.state) } as SavedLesson : null;
}

/** Gives each learner's finished days. */
export async function finishedDays(): Promise<(learnerId: string) => Set<number>> {
  const { data, error } = await (await userClient()).from("sessions").select("learner_id,day,finished_at");
  if (error) throw new Error(`Couldn't read progress: ${error.message}`);
  return (id) => new Set(data.filter((s) => s.learner_id === id && s.finished_at).map((s) => s.day as number));
}

/** Lessons are done in order, however fast. The screen says so too, but this is what enforces it. */
async function inOrder(day: number, here: Seat[]) {
  const [done, learners] = await Promise.all([finishedDays(), signedIn()]);
  for (const l of learners!) {
    const first = here.includes(l.seat) ? owedBefore(day, done(l.id), LESSON_DAYS)[0] : undefined;
    if (first) throw new Refusal(`${l.name} has Day ${first} to do first.`, 403);
  }
}

/** Nobody can be added to a lesson that someone else is taking alone. */
function onlyOwn(room: Room, here: Seat[]) {
  if (room !== "all" && here.some((s) => s !== room)) throw new Refusal("This lesson belongs to one learner.", 403);
}

export async function openLesson(day: number, room: Room = "all"): Promise<OpenedLesson> {
  const { trial, lesson } = openDay(day), db = await userClient(), learners = (await signedIn())!;
  const [saved, sessions, answers] = await Promise.all([
    savedLesson(day, trial, room),
    finishedDays(),
    // The database hands back 1,000 rows at most, so ask for one learner at a time, newest first. Rounds have a colon in their key and never come back for review.
    Promise.all(learners.map(async ({ id }) => {
      const { data, error } = await db.from("quiz_answers").select("day,question,correct").eq("learner_id", id).lt("day", day).not("question", "like", "%:%").order("day", { ascending: false });
      if (error) throw new Error(`Couldn't read progress: ${error.message}`);
      return [id, data as { day: number; question: string; correct: boolean }[]] as const;
    })).then((list) => new Map(list)),
  ]);
  const missed = ({ id }: Learner): Question[] => {
    const last = new Map<string, { day: number; correct: boolean }>();
    for (const a of answers.get(id)!) if ((last.get(a.question)?.day ?? 0) < a.day) last.set(a.question, a);
    return [...last].filter(([, a]) => !a.correct).flatMap(([q]) => questionById(q) ?? []).slice(0, MOST_MISSED);
  };
  const back = stepsIn(lesson).flatMap((s) => (s.activity === "look_back" ? [s.of] : [])), written: OpenedLesson["written"] = {};
  if (back.length) {
    const days = back.map((id) => Number(id.match(/^d(\d+)-/)![1]));
    const { data, error } = await db.from("journal_entries").select("learner_id,day,prompt,body").in("day", days);
    if (error) throw new Error(`Couldn't read the journal: ${error.message}`);
    for (const [i, id] of back.entries()) {
      const step = stepsIn(lessonFor(days[i]!)!).find((s) => s.id === id), prompts = step?.activity === "journal" ? step.prompts : [];
      written[id] = Object.fromEntries(learners.map((l) => [l.seat, prompts.flatMap((prompt) => data.filter((e) => e.learner_id === l.id && e.day === days[i] && e.prompt === prompt).map((e) => ({ prompt, body: e.body as string })))]));
    }
  }
  return {
    saved,
    written,
    missed: Object.fromEntries(learners.map((l) => [l.seat, missed(l)])),
    finished: trial ? [] : learners.filter((l) => sessions(l.id).has(day)).map((l) => l.seat),
    owed: trial ? {} : Object.fromEntries(learners.map((l) => [l.seat, owedBefore(day, sessions(l.id), LESSON_DAYS)])),
    now: Date.now(),
  };
}

/** What a second laptop asks for every few seconds. Empty when nothing has changed since `version`. */
export async function watchLesson(day: number, version: number, room: Room = "all"): Promise<{ saved: SavedLesson | null; now: number }> {
  const saved = await savedLesson(day, openDay(day).trial, room);
  return { saved: saved?.version === version ? null : saved, now: Date.now() };
}

export type Save = { day: number; room?: Room; beat: number; leftMs: number; running: boolean; state: LessonState; version: number; writer: string; seq: number };

/** Null means another page has saved since this one loaded. */
export async function saveLesson(s: Save): Promise<{ version: number | null }> {
  const { lesson, trial } = openDay(s.day);
  if (s.beat >= lesson.beats.length) throw new Refusal("That part isn't in this lesson.");
  const room = s.room ?? "all";
  onlyOwn(room, s.state.here);
  if (!trial) await inOrder(s.day, s.state.here);
  const { data, error } = await (await userClient()).rpc("save_lesson", {
    p_day: s.day, p_trial: trial, p_beat: s.beat, p_left_ms: Math.round(s.leftMs), p_running: s.running,
    p_state: s.state, p_version: s.version, p_writer: s.writer, p_seq: s.seq, p_room: room,
  });
  if (error) throw new Error(`Couldn't save the lesson: ${error.message}`);
  return { version: (data as { version: number }[])[0]?.version ?? null };
}

type Checks = Record<string, boolean>;
type ExamStep = Extract<Step, { activity: "exam" }>;
export type Finished = { recorded: boolean; /** Anyone below the pass mark. Nothing is recorded for them, so the day is still theirs to do. */ retake: { seat: Seat; why: string[] }[] };

/** What still stands between a learner and passing. An empty list is a pass. `today` is the rule checks of the trades just made. */
async function stillToDo(exam: ExamStep, state: LessonState, seat: Seat, learner: string, day: number, trial: boolean, today: Checks[]): Promise<string[]> {
  const m = markPaper(exam, seat, state.exams[exam.id]?.[seat]), why = m.quiz ? [] : [`${m.pct}% on the paper, and the pass mark is ${exam.pass}%.`];
  if (m.unsigned.length) why.push(`Not signed yet: ${m.unsigned.join(" ")}`);
  if (!exam.record || trial) return why;
  const { from, trades, kept } = exam.record, db = adminClient();
  const runs = await db.from("replays").select("id").in("day", Array.from({ length: day - from }, (_, i) => from + i));
  const mine = await db.from("trades").select("replay_id,checks").eq("learner_id", learner).order("created_at", { ascending: false });
  if (runs.error || mine.error) throw new Error(`Couldn't read the trades: ${(runs.error ?? mine.error)!.message}`);
  // Only the latest ones count, today's included, so a bad week can always be put right.
  const ids = new Set(runs.data.map((r) => r.id)), all = [...today, ...mine.data.filter((t) => ids.has(t.replay_id)).map((t) => t.checks as Checks)].slice(0, trades);
  const pct = all.length ? Math.floor((all.filter((c) => Object.values(c).every(Boolean)).length / all.length) * 100) : 0;
  if (all.length < trades) why.push(`${all.length} scored replay trades since Day ${from}. The test asks for ${trades}.`);
  else if (pct < kept) why.push(`${pct}% of the latest ${trades} replay trades kept every rule. The test asks for ${kept}%.`);
  return why;
}

/** Works out every score from the saved decisions and records them. A trial run records nothing. */
export async function finishLesson(day: number, room: Room = "all"): Promise<Finished> {
  const { lesson, trial } = openDay(day);
  const saved = await savedLesson(day, trial, room);
  if (!saved?.state.here.length) throw new Refusal("Start the lesson first.");
  if (saved.beat !== lesson.beats.length - 1) throw new Refusal("You haven't reached the last part yet.");
  if (!trial) await inOrder(day, saved.state.here);
  const exam = stepsIn(lesson).find((s) => s.activity === "exam");
  const people = (await signedIn())!, retake: Finished["retake"] = [];
  const today = exam ? (recordsFor(lesson, saved.state, people).p_trades as { learner_id: string; checks: Checks }[]) : [];
  if (exam) for (const seat of saved.state.here) { const why = await stillToDo(exam, saved.state, seat, people.find((l) => l.seat === seat)!.id, day, trial, today.filter((t) => t.learner_id === people.find((l) => l.seat === seat)!.id).map((t) => t.checks)); if (why.length) retake.push({ seat, why }); }
  const here = saved.state.here.filter((s) => !retake.some((r) => r.seat === s));
  const record = recordsFor(lesson, { ...saved.state, here }, people);
  if (trial || !here.length) return { recorded: false, retake };
  const { error } = await adminClient().rpc("finish_lesson", { p_day: day, ...record });
  if (error?.message.includes("already finished")) {
    // Asked twice, because the first answer got lost on the way back. It is recorded, and only once.
    const done = await finishedDays();
    if (here.every((s) => done(people.find((l) => l.seat === s)!.id).has(day))) return { recorded: true, retake };
    throw new Refusal("This lesson is already finished.", 409);
  }
  if (error) throw new Error(`Couldn't finish the lesson: ${error.message}`);
  return { recorded: true, retake };
}

export function recordsFor(lesson: Lesson, state: LessonState, learners: Learner[]) {
  const idOf = (seat: Seat) => learners.find((l) => l.seat === seat)!.id;
  const answers: { learner_id: string; question: string; choice: number; correct: boolean }[] = [], journal: object[] = [], replays: object[] = [], trades: object[] = [];
  for (const step of stepsIn(lesson)) {
    for (const seat of state.here) {
      if (step.activity === "quiz") {
        for (const [id, given] of Object.entries(state.quiz[step.id]?.[seat] ?? {})) {
          const q = questionById(id);
          // The first answer is the one that counts. Later tries are for learning.
          if (q?.options[given.first] !== undefined) answers.push({ learner_id: idOf(seat), question: id, choice: given.first, correct: given.first === q.answer });
        }
      }
      if (step.activity === "exam") {
        const paper = state.exams[step.id]?.[seat];
        for (const q of markPaper(step, seat, paper).questions) { const choice = paper!.answers[q.id]; if (choice !== undefined) answers.push({ learner_id: idOf(seat), question: q.id, choice, correct: choice === q.answer }); }
      }
      if (step.activity === "rounds") for (let n = 0; n < roundCount(step.set); n++) {
        const key = roundKey(step.id, n), choice = state.picks[key]?.[seat];
        if (choice !== undefined) answers.push({ learner_id: idOf(seat), question: key, choice, correct: choice === roundOf(step.set, n).answer });
      }
      if (step.activity === "journal") step.prompts.forEach((prompt, i) => {
        const body = state.journal[step.id]?.[seat]?.[i]?.trim();
        if (body) journal.push({ learner_id: idOf(seat), prompt, body });
      });
    }
    if (step.activity !== "replay") continue;
    for (const seat of runSeats(step.run.who, state.here)) {
      const saved = state.runs[runKey(step.id, seat)];
      if (!saved) continue;
      const attempt = step.run.rules ? 0 : saved.attempt, candles = chartFor(step.run, seat, attempt), id = randomUUID();
      let result;
      try {
        if (saved.at >= candles.length) throw new Error("Past the end of the chart");
        result = grade(step.run, { ...saved, seat, attempt, team: state.here }, candles);
      } catch (e) {
        throw new Refusal(`The saved trades don't add up, so nothing was recorded. ${e instanceof Error ? e.message : ""}`);
      }
      replays.push({
        id, learner_id: seat && idOf(seat), activity: step.id, symbol: step.run.chart.symbol, source: "simulated",
        chart: { ...step.run.chart, attempt, candles: candles.slice(0, saved.at + 1).map((k) => [k.time, k.bid.o, k.bid.h, k.bid.l, k.bid.c, Number((k.ask.o - k.bid.o).toFixed(6))]) },
        setup: step.run, decisions: { at: saved.at, actions: saved.actions, vetoes: saved.vetoes },
      });
      for (const { graded, trader, ...t } of result.trades) {
        if (graded) trades.push({ learner_id: idOf(trader), replay_id: id, trade_key: t.id, side: t.side, lots: t.lots, net: t.net, score: graded.score, checks: graded.checks, detail: t });
      }
    }
  }
  // A stage test can draw a question that the warm-up brought back as well. The first answer of the day counts.
  const first = answers.filter((x, i) => answers.findIndex((y) => y.learner_id === x.learner_id && y.question === x.question) === i);
  return { p_learners: state.here.map(idOf), p_answers: first, p_journal: journal, p_replays: replays, p_trades: trades };
}
