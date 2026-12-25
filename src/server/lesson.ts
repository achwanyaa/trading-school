import "server-only";
import { randomUUID } from "node:crypto";
import { lessonFor, questionById } from "@/content/lessons";
import { lessonAccess } from "@/lib/lesson/access";
import { chartFor, grade } from "@/lib/lesson/run";
import { type Each, type LessonState, lessonState, runKey, runSeats } from "@/lib/lesson/state";
import { type Lesson, type Question, type Seat, stepsIn } from "@/lib/lesson/types";
import { type Learner, signedIn } from "./auth";
import { Refusal } from "./refusal";
import { adminClient, userClient } from "./supabase";

export type SavedLesson = { beat: number; left_ms: number; running_since: string | null; state: LessonState; version: number; writer: string };
export type OpenedLesson = { saved: SavedLesson | null; missed: Each<Question[]>; finished: Seat[]; now: number };

export function openDay(day: number): { lesson: Lesson; trial: boolean } {
  const lesson = lessonFor(day);
  if (!lesson) throw new Refusal("This lesson isn't written yet.", 404);
  const access = lessonAccess(day, new Date());
  if (!access.open) throw new Refusal(access.why, 403);
  return { lesson, trial: access.trial };
}

async function savedLesson(day: number, trial: boolean): Promise<SavedLesson | null> {
  const db = await userClient();
  const { data, error } = await db.from("lesson_progress").select("beat,left_ms,running_since,state,version,writer").eq("day", day).eq("trial", trial);
  if (error) throw new Error(`Couldn't read the lesson: ${error.message}`);
  const row = data[0];
  return row ? { ...row, state: lessonState.parse(row.state) } as SavedLesson : null;
}

export async function openLesson(day: number): Promise<OpenedLesson> {
  const { trial } = openDay(day), db = await userClient(), learners = (await signedIn())!;
  const [saved, sessions, answers] = await Promise.all([
    savedLesson(day, trial),
    db.from("sessions").select("learner_id,finished_at").eq("day", day),
    db.from("quiz_answers").select("learner_id,day,question,correct"),
  ]);
  const error = sessions.error ?? answers.error;
  if (error) throw new Error(`Couldn't read progress: ${error.message}`);
  const missed = ({ id }: Learner): Question[] => {
    const last = new Map<string, { day: number; correct: boolean }>();
    for (const a of answers.data!) if (a.learner_id === id && a.day < day && (last.get(a.question)?.day ?? 0) < a.day) last.set(a.question, a);
    return [...last].filter(([, a]) => !a.correct).flatMap(([q]) => questionById(q) ?? []);
  };
  return {
    saved,
    missed: Object.fromEntries(learners.map((l) => [l.seat, missed(l)])),
    finished: trial ? [] : learners.filter((l) => sessions.data!.some((s) => s.learner_id === l.id && s.finished_at)).map((l) => l.seat),
    now: Date.now(),
  };
}

/** What a second laptop asks for every few seconds. Empty when nothing has changed since `version`. */
export async function watchLesson(day: number, version: number): Promise<{ saved: SavedLesson | null; now: number }> {
  const saved = await savedLesson(day, openDay(day).trial);
  return { saved: saved?.version === version ? null : saved, now: Date.now() };
}

export type Save = { day: number; beat: number; leftMs: number; running: boolean; state: LessonState; version: number; writer: string; seq: number };

/** Null means another page has saved since this one loaded. */
export async function saveLesson(s: Save): Promise<{ version: number | null }> {
  const { lesson, trial } = openDay(s.day);
  if (s.beat >= lesson.beats.length) throw new Refusal("That part isn't in this lesson.");
  const { data, error } = await (await userClient()).rpc("save_lesson", {
    p_day: s.day, p_trial: trial, p_beat: s.beat, p_left_ms: Math.round(s.leftMs), p_running: s.running,
    p_state: s.state, p_version: s.version, p_writer: s.writer, p_seq: s.seq,
  });
  if (error) throw new Error(`Couldn't save the lesson: ${error.message}`);
  return { version: (data as { version: number }[])[0]?.version ?? null };
}

/** Works out every score from the saved decisions and records them. A trial run records nothing. */
export async function finishLesson(day: number): Promise<{ recorded: boolean }> {
  const { lesson, trial } = openDay(day);
  const saved = await savedLesson(day, trial);
  if (!saved?.state.here.length) throw new Refusal("Start the lesson first.");
  if (saved.beat !== lesson.beats.length - 1) throw new Refusal("You haven't reached the last part yet.");
  const record = recordsFor(lesson, saved.state, (await signedIn())!);
  if (trial) return { recorded: false };
  const { error } = await adminClient().rpc("finish_lesson", { p_day: day, ...record });
  if (error?.message.includes("already finished")) throw new Refusal("This lesson is already finished.", 409);
  if (error) throw new Error(`Couldn't finish the lesson: ${error.message}`);
  return { recorded: true };
}

export function recordsFor(lesson: Lesson, state: LessonState, learners: Learner[]) {
  const idOf = (seat: Seat) => learners.find((l) => l.seat === seat)!.id;
  const answers: object[] = [], journal: object[] = [], replays: object[] = [], trades: object[] = [];
  for (const step of stepsIn(lesson)) {
    for (const seat of state.here) {
      if (step.activity === "quiz") {
        for (const [id, given] of Object.entries(state.quiz[step.id]?.[seat] ?? {})) {
          const q = questionById(id);
          // The first answer is the one that counts. Later tries are for learning.
          if (q?.options[given.first] !== undefined) answers.push({ learner_id: idOf(seat), question: id, choice: given.first, correct: given.first === q.answer });
        }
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
  return { p_learners: state.here.map(idOf), p_answers: answers, p_journal: journal, p_replays: replays, p_trades: trades };
}
