// Who gets which question. Two people at one laptop should never be able to copy each other.
import type { LessonState } from "./state";
import type { Question, Seat, Step } from "./types";

/** Turns a name into a number that never changes. */
export const numberFrom = (text: string, start = 0) => [...text].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 100_003, start);

/** Whose turn it is for question `n` of a step. It depends on the step too, so the same person doesn't always go first. */
export const turnOf = (here: readonly Seat[], step: string, n: number): Seat => here[(n + numberFrom(step)) % here.length]!;
/** The questions in a step that are for this learner. */
export const turnsOf = (here: readonly Seat[], step: string, count: number, seat: Seat): number[] => Array.from({ length: count }, (_, n) => n).filter((n) => turnOf(here, step, n) === seat);

/** What one learner is asked in a quiz: their own version, then anything they missed before. */
export function questionsFor(step: Extract<Step, { activity: "quiz" }>, seat: Seat, missed: readonly Question[] = []): { today: Question[]; again: Question[] } {
  const today = step.own?.[seat] ?? step.questions;
  return { today, again: step.missed ? missed.filter((m) => !today.some((q) => q.id === m.id)) : [] };
}

/** The pair draw their test papers from separate halves, so no question is on both. Someone on their own draws from all of them. */
export const bankFor = (bank: readonly Question[], seat: Seat): Question[] => (seat === "c" ? [...bank] : bank.filter((_, i) => i % 2 === (seat === "a" ? 0 : 1)));

/** How a drill went for each learner. Older saves only know the total. */
export const drillScores = (state: Pick<LessonState, "here" | "drills">, step: string, count: number) => {
  const by = state.drills[step]?.by;
  return by ? state.here.map((seat) => ({ seat, right: by[seat] ?? 0, of: turnsOf(state.here, step, count, seat).length })) : null;
};
