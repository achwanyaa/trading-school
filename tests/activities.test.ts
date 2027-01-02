import { describe, expect, it } from "vitest";
import { drillQuestion } from "@/lib/lesson/drills";
import { LATER } from "@/lib/lesson/drills-later";
import { drawPaper, markPaper } from "@/lib/lesson/exam";
import { gainToRecover, joinedRisk, kellyPct, LAB_IDS, labOf, labStart, runContest, winRange } from "@/lib/lesson/labs";
import { judgeLevel, levelsChart } from "@/lib/lesson/levels";
import { type RoundKind, roundOf } from "@/lib/lesson/rounds";

const KINDS: RoundKind[] = ["next_candle", "trend", "rule_call", "breakout", "session", "structure", "calm_storm", "range", "luck", "pairs"];

describe("rounds", () => {
  it.each(KINDS)("%s always has a valid answer and draws the same way twice", (kind) => {
    const seen = new Set<number>();
    for (let seed = 1; seed <= 25; seed++) for (let n = 0; n < 4; n++) {
      const set = { kind, seed, count: 4 }, r = roundOf(set, n);
      expect(r.options[r.answer]).toBeTruthy();
      expect(r.why).not.toMatch(/NaN|undefined|Infinity/);
      if (r.chart) {
        expect(r.chart.stopAt).toBeLessThan(r.chart.candles.length);
        for (const k of r.chart.candles) { expect(k.bid.h).toBeGreaterThanOrEqual(Math.max(k.bid.o, k.bid.c)); expect(k.bid.l).toBeLessThanOrEqual(Math.min(k.bid.o, k.bid.c)); }
        for (const m of r.chart.marks ?? []) expect(r.chart.candles[m.at]).toBeDefined();
      }
      seen.add(r.answer);
      if (seed < 4) expect(roundOf(set, n)).toEqual(r);
    }
    expect(seen.size).toBeGreaterThan(1);
  });

  it("judges a break only on the close", () => {
    for (let n = 0; n < 30; n++) {
      const r = roundOf({ kind: "breakout", seed: 9, count: 30 }, n), c = r.chart!, k = c.candles[c.stopAt]!.bid, up = c.line!.price > 1.1, past = up ? k.c > c.line!.price : k.c < c.line!.price;
      expect(past).toBe(r.answer === 0);
      expect(up ? k.h > c.line!.price : k.l < c.line!.price).toBe(true);
    }
  });
});

describe("labs", () => {
  it.each(LAB_IDS)("%s never shows a broken number, at any end of its sliders", (id) => {
    const lab = labOf(id), start = labStart(id);
    for (const v of [start, ...lab.inputs.flatMap((i) => [{ ...start, [i.key]: i.min }, { ...start, [i.key]: i.max }])]) {
      const r = lab.run(v);
      expect(JSON.stringify(r.stats)).not.toMatch(/NaN|undefined|Infinity/);
      for (const l of r.curves?.lines ?? []) { expect(l.points.length).toBeGreaterThan(1); expect(l.points.every(Number.isFinite)).toBe(true); }
    }
  });
  it("gets the known sums right", () => {
    expect(gainToRecover(50)).toBe(100);
    expect(gainToRecover(20)).toBe(25);
    expect(kellyPct(0.5, 2)).toBeCloseTo(25);
    expect(kellyPct(0.6, 1)).toBeCloseTo(20);
    expect(joinedRisk(4, 1, 0)).toBeCloseTo(2);
    expect(joinedRisk(4, 1, 1)).toBeCloseTo(4);
    const [low, high] = winRange(55, 100);
    expect(low).toBeCloseTo(45.2, 0);
    expect(high).toBeCloseTo(64.4, 0);
  });
  it("gives every contest choice the same luck", () => {
    const o = { detail: "", win: 0.5, reward: 1.5, risk: 1 }, [a, b] = runContest({ q: "", seed: 3, trades: 80, options: [{ ...o, name: "A" }, { ...o, name: "B" }] });
    expect(a!.line).toEqual(b!.line);
  });
});

describe("later drills", () => {
  it.each(Object.keys(LATER) as (keyof typeof LATER)[])("%s has one right answer among different ones", (kind) => {
    for (let n = 0; n < 200; n++) {
      const d = drillQuestion([kind], n % 7, n);
      expect(d.options.length).toBeGreaterThanOrEqual(2);
      expect(new Set(d.options).size).toBe(d.options.length);
      expect(d.options[d.answer]).toBeTruthy();
      expect(d.q + d.why + d.options.join()).not.toMatch(/NaN|undefined|Infinity/);
    }
  });
});

describe("levels", () => {
  it("knows held from broke", () => {
    const { candles, stopAt } = levelsChart(4), high = Math.max(...candles.map((k) => k.bid.h));
    expect(judgeLevel(candles, stopAt, high + 0.01)).toBe("untouched");
    const all = Array.from({ length: 20 }, (_, i) => levelsChart(i + 1)).flatMap((c) => Array.from({ length: 12 }, (_, j) => judgeLevel(c.candles, c.stopAt, 1.1 + (j - 2) * 0.0003)));
    expect(new Set(all)).toEqual(new Set(["held", "broke", "untouched"]));
  });
});

describe("stage tests", () => {
  const bank = Array.from({ length: 30 }, (_, i) => ({ id: `d1-r${i}`, q: "", options: ["a", "b"], answer: 0, why: "" })), step = { bank, count: 10, pass: 80, signs: ["I did it"] };
  it("draws a paper without repeats, and a new one for a new seed", () => {
    const a = drawPaper(bank, 10, 5).map((q) => q.id);
    expect(new Set(a).size).toBe(10);
    expect(drawPaper(bank, 10, 5).map((q) => q.id)).toEqual(a);
    expect(drawPaper(bank, 10, 6).map((q) => q.id)).not.toEqual(a);
  });
  it("passes at 80% and not below", () => {
    const paper = (right: number) => ({ seed: 5, handed: true, signed: [0], answers: Object.fromEntries(drawPaper(bank, 10, 5).map((q, i) => [q.id, i < right ? 0 : 1])) });
    expect(markPaper(step, "c", paper(8)).passed).toBe(true);
    expect(markPaper(step, "c", paper(7)).passed).toBe(false);
    expect(markPaper(step, "c", undefined).passed).toBe(false);
    expect(markPaper(step, "c", { ...paper(10), signed: [] }).passed).toBe(false);
    expect(markPaper(step, "c", { ...paper(10), handed: false }).passed).toBe(false);
  });
});
