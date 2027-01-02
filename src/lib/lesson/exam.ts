// Stage tests. Questions are drawn from the lessons they cover, so a second try isn't the same paper.
import { rng } from "../market/simulate";
import { bankFor } from "./share";
import type { Question, Seat } from "./types";

export type Paper = { seed: number; answers: Record<string, number>; handed: boolean; signed: number[] };

export function drawPaper(bank: readonly Question[], count: number, seed: number): Question[] {
  const random = rng(seed), list = [...bank];
  random();
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [list[i], list[j]] = [list[j]!, list[i]!]; }
  return list.slice(0, count);
}

export const paperFor = (step: { bank: readonly Question[]; count: number }, seat: Seat, seed: number) => drawPaper(bankFor(step.bank, seat), step.count, seed);

export function markPaper(step: { bank: readonly Question[]; count: number; pass: number; signs: readonly string[] }, seat: Seat, paper: Paper | undefined) {
  const questions = paper ? paperFor(step, seat, paper.seed) : [], right = questions.filter((q) => paper!.answers[q.id] === q.answer).length;
  const pct = questions.length ? Math.floor((right / questions.length) * 100) : 0;
  const quiz = questions.length > 0 && paper!.handed && pct >= step.pass, unsigned = step.signs.filter((_, i) => !paper?.signed.includes(i));
  return { questions, right, pct, quiz, unsigned, passed: quiz && !unsigned.length };
}
/** "d8-r2" was taught on, or just before, day 8. */
export const dayOfQuestion = (id: string) => Number(id.match(/^d(\d+)-/)?.[1] ?? 0);
