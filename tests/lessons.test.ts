import { describe, expect, it } from "vitest";
import { DAYS, RECIPES } from "@/content/curriculum";
import { LESSON_DAYS, lessonFor } from "@/content/lessons";
import { SYMBOLS } from "@/lib/engine/config";
import { riskOf, sizeFor } from "@/lib/engine/money";
import { labOf, runContest } from "@/lib/lesson/labs";
import { roundCount, roundOf } from "@/lib/lesson/rounds";
import { chartFor } from "@/lib/lesson/run";
import { type BeatType, stepsIn } from "@/lib/lesson/types";

const ORDER: BeatType[] = ["cold_open", "recall", "learn", "ai_practice", "challenge", "reveal", "journal"];

describe.each(LESSON_DAYS)("day %i", (day) => {
  const lesson = lessonFor(day)!, info = DAYS[day - 1]!, steps = stepsIn(lesson);
  it.runIf(info.recipe)("fits the curriculum's minutes, 120 in all", () => {
    expect(lesson.day).toBe(day);
    const recipe = RECIPES[info.recipe as keyof typeof RECIPES];
    for (const type of ORDER) expect(lesson.beats.filter((b) => b.type === type).reduce((n, b) => n + b.minutes, 0), type).toBe(recipe[type]);
    expect(lesson.beats.reduce((n, b) => n + b.minutes, 0)).toBe(120);
  });
  it.runIf(info.recipe === "packed")("runs a packed day as three rounds of learn 10, practise 10", () => {
    expect(lesson.beats.map((b) => b.type)).toEqual(["cold_open", "recall", "learn", "ai_practice", "learn", "ai_practice", "learn", "ai_practice", "challenge", "reveal", "journal"]);
  });
  it("asks each journal question once, because answers are saved under their question", () => {
    const prompts = steps.flatMap((s) => (s.activity === "journal" ? s.prompts : []));
    expect(prompts.filter((x, i) => prompts.indexOf(x) !== i)).toEqual([]);
    for (const p of prompts) expect(p.length, p).toBeLessThanOrEqual(200);
  });
  it("has unique ids, and answers that exist", () => {
    const ids = steps.flatMap((s) => [s.id, ...(s.activity === "quiz" ? s.questions.map((q) => q.id) : [])]);
    expect(ids.filter((x, i) => ids.indexOf(x) !== i)).toEqual([]);
    for (const id of ids) expect(id.startsWith(`d${day}-`)).toBe(true);
    for (const s of steps) {
      if (s.activity === "quiz") for (const q of s.questions) expect(q.options[q.answer], q.id).toBeTruthy();
      if (s.activity === "catch_the_ai") expect(s.answers[s.right]).toBeTruthy();
      if ((s.activity === "guess" || s.activity === "two_accounts") && s.right !== undefined) expect(s.options[s.right]).toBeTruthy();
      if (s.activity === "results") expect(steps.find((x) => x.id === s.of)?.activity, s.id).toBe("replay");
      if (s.activity === "rounds") for (let n = 0; n < roundCount(s.set); n++) { const r = roundOf(s.set, n); expect(r.options[r.answer], `${s.id} ${n}`).toBeTruthy(); expect(r.options.length).toBeGreaterThan(1); }
      if (s.activity === "contest") for (const line of runContest(s.contest)) expect(line.end).toBeGreaterThanOrEqual(0);
      if (s.activity === "lab") for (const key of Object.keys(s.start ?? {})) { const i = labOf(s.lab).inputs.find((x) => x.key === key); expect(i, `${s.id} ${key}`).toBeDefined(); expect(s.start![key]).toBeGreaterThanOrEqual(i!.min); expect(s.start![key]).toBeLessThanOrEqual(i!.max); }
      if (s.activity === "look_back") { const from = Number(s.of.match(/^d(\d+)-/)?.[1]); expect(from, s.id).toBeLessThan(day); expect(stepsIn(lessonFor(from)!).find((x) => x.id === s.of)?.activity, s.of).toBe("journal"); }
      if (s.activity === "exam") { expect(s.to).toBeLessThan(day + 1); expect(s.bank.length, s.id).toBeGreaterThanOrEqual(s.count * 2); }
      if (s.activity === "journal") { expect(s.prompts.length).toBeLessThanOrEqual(6); expect(new Set(s.prompts).size).toBe(s.prompts.length); }
      if (s.activity === "explain" && s.table) for (const row of s.table) expect(row.length, s.id).toBe(s.table[0]!.length);
      expect(s.id.length).toBeLessThanOrEqual(34);
    }
  });
  it("asks questions with different answers to pick from", () => {
    for (const s of steps) if (s.activity === "quiz") for (const q of s.questions) expect(new Set(q.options).size, q.id).toBe(q.options.length);
    expect(steps.filter((s) => s.activity === "journal").flatMap((s) => (s.activity === "journal" ? s.prompts : [])).every((p, i, l) => l.indexOf(p) === i)).toBe(true);
  });
  it("has charts long enough to use", () => {
    for (const s of steps) if (s.activity === "replay") {
      expect(chartFor(s.run, "a", 0)).toHaveLength(s.run.chart.count);
      expect(s.run.chart.count).toBeGreaterThan(s.run.warmup + (s.run.maxTrades ?? 0) * 20);
      if (s.run.rules) expect(s.run.warmup).toBeGreaterThan(s.run.rules.lookback);
    }
  });
});

const replay = (day: number, id: string) => { const s = stepsIn(lessonFor(day)!).find((x) => x.id === id); if (s?.activity !== "replay") throw new Error(id); return s.run; };
describe("the numbers the lessons promise", () => {
  it("Tuesday: twenty 9-pip losses at 0.01 lots still leave more than $180, and each fits the limit throughout", () => {
    const run = replay(2, "d2-replay");
    let balance = run.balance;
    for (let i = 0; i < run.maxTrades!; i++) {
      expect(sizeFor({ symbol: SYMBOLS.EURUSD, account: run.account, balance, riskPct: run.rules!.riskPct, stopDistance: 0.0009 })).toMatchObject({ ok: true, lots: 0.01 });
      balance -= riskOf({ symbol: SYMBOLS.EURUSD, account: run.account, lots: 0.01, stopDistance: 0.0009 });
    }
    expect(balance).toBeGreaterThan(run.floor!);
  });
  it("Wednesday: a normal stop leaves room for at least 0.02 lots", () => {
    const run = replay(3, "d3-replay");
    const size = sizeFor({ symbol: SYMBOLS.EURUSD, account: run.account, balance: 1000, riskPct: 0.5, stopDistance: 0.002 });
    expect(size).toMatchObject({ ok: true, lots: 0.02 });
  });
  it("Wednesday's opening sum: $20 of spread and $14 of commission", () => {
    expect(200 - 20 * 0.1 * 10 - 20 * 0.1 * 7).toBeCloseTo(166, 9);
  });
});
