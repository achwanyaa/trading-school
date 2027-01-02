// Two people at one laptop must never be able to copy, and practice has to end.
import { describe, expect, it } from "vitest";
import { LESSON_DAYS, lessonFor, questionById } from "@/content/lessons";
import { SECOND } from "@/content/lessons/second-set";
import { drillSet } from "@/lib/lesson/drills";
import { paperFor } from "@/lib/lesson/exam";
import { roundCount } from "@/lib/lesson/rounds";
import { chartFor } from "@/lib/lesson/run";
import { numberFrom, questionsFor, turnOf, turnsOf } from "@/lib/lesson/share";
import { stepsIn } from "@/lib/lesson/types";

const steps = LESSON_DAYS.flatMap((day) => stepsIn(lessonFor(day)!).map((s) => ({ day, s })));
const quizzes = steps.flatMap(({ day, s }) => (s.activity === "quiz" ? [{ day, s }] : []));

describe("side by side", () => {
  it("nobody shares a quiz question after day 1", () => {
    for (const { day, s } of quizzes) {
      const a = questionsFor(s, "a").today, b = questionsFor(s, "b").today, same = a.filter((x) => b.some((y) => y.id === x.id || y.q === x.q));
      expect(same.map((q) => q.id), s.id).toEqual(day === 1 ? s.questions.map((q) => q.id) : []);
      expect(b.length, s.id).toBeGreaterThan(0);
    }
  });
  it("nobody is asked the same question in two warm-ups, or about a day that hasn't come", () => {
    for (const seat of ["a", "b", "c"] as const) {
      const ids = quizzes.flatMap(({ day, s }) => questionsFor(s, seat).today.map((q) => { expect(Number(q.id.match(/^d(\d+)-/)![1]), q.id).toBeLessThanOrEqual(day); return q.id; }));
      expect(new Set(ids).size, seat).toBe(ids.length);
    }
  });
  it("whoever learns alone gets the first version every time", () => {
    for (const { s } of quizzes) expect(questionsFor(s, "c").today).toBe(s.questions);
  });
  it("a question missed before isn't asked twice", () => {
    const s = quizzes.find((x) => x.s.missed)!.s, old = questionById("d1-q3")!;
    expect(questionsFor(s, "a", [s.questions[0]!, old]).again).toEqual([old]);
  });
  it("test papers never overlap, and one learner's second try isn't the first", () => {
    for (const { s } of steps) if (s.activity === "exam") for (const [one, two] of [[1, 1], [7, 900]] as const) {
      const a = paperFor(s, "a", one).map((q) => q.id), b = paperFor(s, "b", two).map((q) => q.id);
      expect(a).toHaveLength(s.count);
      expect(b).toHaveLength(s.count);
      expect(a.filter((x) => b.includes(x)), s.id).toEqual([]);
      expect(paperFor(s, "a", one + 1).map((q) => q.id)).not.toEqual(a);
    }
  });
  it("everyone trades their own chart", () => {
    for (const { s } of steps) if (s.activity === "replay") expect(chartFor(s.run, "a", 0)[20], s.id).not.toEqual(chartFor(s.run, "b", 0)[20]);
  });
  it("turns are shared out evenly, and the same person doesn't always start", () => {
    const starts = new Set<string>();
    for (const { s } of steps) if (s.activity === "rounds" || s.activity === "drill") {
      const n = s.activity === "drill" ? s.goal : roundCount(s.set), [a, b] = [turnsOf(["a", "b"], s.id, n, "a"), turnsOf(["a", "b"], s.id, n, "b")];
      expect([...a, ...b].sort((x, y) => x - y)).toEqual(Array.from({ length: n }, (_, i) => i));
      expect(Math.abs(a.length - b.length)).toBeLessThanOrEqual(1);
      expect(turnsOf(["c"], s.id, n, "c")).toHaveLength(n);
      starts.add(turnOf(["a", "b"], s.id, 0));
    }
    expect(starts.size).toBe(2);
  });
});

describe("the second version of each quiz", () => {
  it("exists for every quiz after day 1, with as many questions", () => {
    const due = quizzes.filter(({ day, s }) => day > 1 && (!s.missed || s.id in SECOND));
    expect(Object.keys(SECOND).sort()).toEqual(due.map(({ s }) => s.id).sort());
    for (const { s } of due) expect(SECOND[s.id], s.id).toHaveLength(s.questions.length);
  });
  it("has one marked answer among different options, and a reason", () => {
    for (const [id, list] of Object.entries(SECOND)) list.forEach(([q, options, why], i) => {
      expect(options.filter((o) => o.startsWith("*")), `${id} ${i + 1}`).toHaveLength(1);
      expect(new Set(options).size, `${id} ${i + 1}`).toBe(options.length);
      expect(q.length && why.length).toBeTruthy();
      const saved = questionById(`${id}-b${i + 1}`)!;
      expect(saved.options[saved.answer]).toBe(options.find((o) => o.startsWith("*"))!.slice(1));
    });
  });
  it("doesn't put the right answer in the same place all the time", () => {
    const places = Object.values(SECOND).flat().map(([, options]) => options.findIndex((o) => o.startsWith("*")));
    for (const p of [0, 1]) expect(places.filter((x) => x === p).length / places.length).toBeLessThan(0.6);
  });
});

describe("practice", () => {
  it("has a fixed number of questions, and never asks one twice", () => {
    for (const { s } of steps) if (s.activity === "drill") for (const team of ["ab", "a", "b", "c"]) {
      const list = drillSet(s.kinds, numberFrom(s.id + team), s.goal);
      expect(list).toHaveLength(s.goal);
      expect(new Set(list.map((q) => q.q)).size, `${s.id} ${team}`).toBe(s.goal);
    }
  });
});
