// Every lesson, filled in completely, has to fit the database: one answer to a question a day, one page to a prompt.
import { describe, expect, it, vi } from "vitest";
import { LESSON_DAYS, lessonFor } from "@/content/lessons";
import { paperFor } from "@/lib/lesson/exam";
import { roundCount, roundKey } from "@/lib/lesson/rounds";
import { questionsFor } from "@/lib/lesson/share";
import { emptyState, lessonState } from "@/lib/lesson/state";
import { type Seat, stepsIn } from "@/lib/lesson/types";

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({ cookies: async () => ({ getAll: () => [], set: () => {} }) }));

describe("every lesson", () => {
  it.each(LESSON_DAYS)("day %i can be saved, with every answer and page filled in", async (day) => {
    const { recordsFor } = await import("@/server/lesson");
    const seats = ["a", "b", "c"] as Seat[], s = emptyState(seats);
    for (const step of stepsIn(lessonFor(day)!)) {
      if (step.activity === "quiz") s.quiz[step.id] = Object.fromEntries(seats.map((x) => [x, Object.fromEntries(questionsFor(step, x).today.map((q) => [q.id, { first: q.answer, last: q.answer }]))]));
      if (step.activity === "journal") s.journal[step.id] = Object.fromEntries(seats.map((x) => [x, step.prompts.map((_, i) => `${"x".repeat(300)} ${i}`)]));
      if (step.activity === "rounds") for (let n = 0; n < roundCount(step.set); n++) s.picks[roundKey(step.id, n)] = Object.fromEntries(seats.map((x) => [x, 0]));
      if (step.activity === "exam") s.exams[step.id] = Object.fromEntries(seats.map((x) => { const q = paperFor(step, x, 3); return [x, { seed: 3, handed: true, signed: [], answers: Object.fromEntries(q.map((y) => [y.id, 0])) }]; }));
    }
    expect(lessonState.safeParse(s).error).toBeUndefined();
    expect(JSON.stringify(s).length).toBeLessThan(300_000);
    const r = recordsFor(lessonFor(day)!, s, seats.map((seat) => ({ id: seat, seat, name: seat })) as never);
    const answers = (r.p_answers as { learner_id: string; question: string }[]).map((a) => `${a.learner_id} ${a.question}`), pages = (r.p_journal as { learner_id: string; prompt: string }[]).map((a) => `${a.learner_id} ${a.prompt}`);
    expect(new Set(answers).size).toBe(answers.length);
    expect(new Set(pages).size).toBe(pages.length);
  });
});
