import { describe, expect, it } from "vitest";
import { ACCOUNTS } from "@/lib/engine/config";
import type { Action } from "@/lib/engine/replay";
import { DRILL_KINDS, drillQuestion } from "@/lib/lesson/drills";
import { chartFor, grade, recentMove, rolesFor } from "@/lib/lesson/run";
import type { ReplaySpec, Seat } from "@/lib/lesson/types";
import { type ChartSpec, scripted, simulate, SPREAD_BY_HOUR } from "@/lib/market/simulate";

const spec: ChartSpec = { symbol: "EURUSD", seed: 11, count: 3000, minutes: 15, start: "2026-11-02T00:00:00Z", price: 1.1, volPips: 5, spreadPips: SPREAD_BY_HOUR };

describe("the simulated market", () => {
  const candles = simulate(spec);
  it("repeats exactly for one seed and differs for another", () => {
    expect(simulate(spec)).toEqual(candles);
    expect(simulate({ ...spec, seed: 12 })[50]).not.toEqual(candles[50]);
  });
  it("makes sensible candles, joined end to end, and shuts at weekends", () => {
    candles.forEach((k, i) => {
      for (const q of [k.bid, k.ask]) {
        expect(q.h).toBeGreaterThanOrEqual(Math.max(q.o, q.c));
        expect(q.l).toBeLessThanOrEqual(Math.min(q.o, q.c));
      }
      expect(k.ask.c).toBeGreaterThan(k.bid.c);
      if (i) expect(k.bid.o).toBe(candles[i - 1]!.bid.c);
      expect([0, 6]).not.toContain(new Date(k.time).getUTCDay());
    });
  });
  it("has no lean up or down, moves about as much as asked, and is dearest at rollover", () => {
    const moves = Array.from({ length: 60 }, (_, s) => simulate({ ...spec, seed: 900 + s, count: 400 })).map((c) => (c.at(-1)!.bid.c - 1.1) / 0.0001);
    const mean = moves.reduce((a, b) => a + b) / 60, sd = Math.sqrt(moves.reduce((a, b) => a + (b - mean) ** 2, 0) / 60);
    expect(sd).toBeGreaterThan(75);
    expect(sd).toBeLessThan(130);
    expect(Math.abs(mean)).toBeLessThan((3 * 100) / Math.sqrt(60));
    const spreadAt = (h: number) => { const l = candles.filter((k) => new Date(k.time).getUTCHours() === h).map((k) => k.ask.o - k.bid.o); return l.reduce((a, b) => a + b) / l.length / 0.0001; };
    expect(spreadAt(22)).toBeGreaterThan(3);
    expect(spreadAt(13)).toBeLessThan(0.6);
  });
  it("scripted charts pass through their points exactly", () => {
    const k = scripted([0, -35, 60], 5, 1.1, spec.start);
    expect(k).toHaveLength(11);
    expect(Math.min(...k.map((x) => x.bid.l))).toBeCloseTo(1.0965, 9);
    expect(k.at(-1)!.bid.c).toBeCloseTo(1.106, 9);
  });
});

describe("drills", () => {
  const nums = (s: string) => [...s.replace(/,/g, "").matchAll(/\d+(?:\.\d+)?/g)].map((m) => Number(m[0]));
  const money = (s: string) => (s.includes("−") ? -1 : 1) * nums(s)[0]!;
  // Works each answer out again from the words of the question alone.
  const check: Record<string, (q: string) => (o: string) => boolean> = {
    direction: (q) => (o) => o.startsWith("Yes") === (q.includes("You buy") === q.includes("rises")),
    pip_count: (q) => { const [a, b] = nums(q) as [number, number]; return (o) => Math.abs(nums(o)[0]! - Math.abs(a - b) / (q.startsWith("USD/JPY") ? 0.01 : 0.0001)) < 1e-6; },
    pip_money: (q) => { const [lots, pips] = nums(q) as [number, number]; return (o) => Math.abs(money(o) - lots * 100_000 * 0.0001 * pips) < 1e-6; },
    margin: (q) => { const [price, lots, , lev] = nums(q) as [number, number, number, number]; return (o) => Math.abs(money(o) - (lots * 100_000 * price) / lev) < 0.0051; },
    same_pip: () => (o) => o.startsWith("Still"),
    margin_level: (q) => { const [m, e, out] = nums(q) as [number, number, number], l = (e / m) * 100; return (o) => Math.abs(nums(o)[0]! - l) < 0.5 && o.includes("closed") === l <= out; },
    spread_cost: (q) => { const [spread, lots] = nums(q) as [number, number]; return (o) => Math.abs(money(o) - spread * lots * 10) < 1e-6; },
    commission: (q) => { const [per, lots] = nums(q) as [number, number]; return (o) => Math.abs(money(o) - per * lots) < 1e-6; },
    total_cost: (q) => { const [spread, per, lots] = nums(q) as [number, number, number]; return (o) => Math.abs(money(o) - (spread * lots * 10 + per * lots)) < 1e-6; },
    swap: (q) => {
      const rate = q.includes("hold a buy") ? -7 : 3, lots = nums(q)[2]!, held = q.split("lots over")[1]!;
      const nights = (held.includes("Monday") ? 1 : 0) + (held.includes("Tuesday") ? 1 : 0) + (held.includes("Wednesday") ? 3 : 0);
      return (o) => Math.abs(money(o) - rate * lots * nights) < 1e-6;
    },
  };
  it.each(DRILL_KINDS)("%s: 300 questions, one right answer each, and it's the marked one", (kind) => {
    const places = new Set<number>();
    for (let n = 0; n < 300; n++) {
      const d = drillQuestion([kind], 3, n);
      expect(new Set(d.options).size, d.q).toBe(d.options.length);
      expect(d.options.map(check[kind]!(d.q)), `${d.q} ${d.options}`).toEqual(d.options.map((_, i) => i === d.answer));
      places.add(d.answer);
    }
    if (kind !== "same_pip") expect(places.size).toBeGreaterThan(1);
  });
});

describe("grading a run", () => {
  const run: ReplaySpec = {
    chart: { ...spec, count: 300, minutes: 5, volPips: 3, spreadPips: 1 }, account: ACCOUNTS.standard, balance: 200, view: "candles", warmup: 30,
    who: "team", maxTrades: 4, stops: true, floor: 180, rules: { riskPct: 0.5, lookback: 20, manualExit: false },
  };
  const candles = chartFor(run, null, 0);
  const place = (id: string, at: number, against = false): Action => {
    const up = recentMove(run, candles, at)! > 0, buy = up !== against, k = candles[at]!, e = buy ? k.ask.c : k.bid.c, s = buy ? 1 : -1;
    return { type: "open", id, at, side: buy ? "buy" : "sell", lots: 0.01, stop: Number((e - s * 0.0009).toFixed(5)), target: Number((e + s * 0.0009).toFixed(5)) };
  };
  const actions = [place("w", 40), place("x", 90, true), place("y", 140), place("z", 190)];
  const g = grade(run, { seat: null, team: ["a", "b"], attempt: 0, at: 299, actions, vetoes: [] });
  it("gives each half to one learner and marks trades against the rule", () => {
    expect(g.trades.map((t) => t.trader)).toEqual(["a", "a", "b", "b"]);
    expect(g.trades.map((t) => t.graded!.score)).toEqual([100, 80, 100, 100]);
    expect(rolesFor(run, "b", ["a", "b"], 0).trader).toBe("b");
  });
  it("shares 20 trades fairly, and the trader is never their own risk manager", () => {
    const day = { ...run, maxTrades: 20 };
    const turns = (team: Seat[]) => Array.from({ length: 20 }, (_, i) => rolesFor(day, null, team, i));
    const count = (team: Seat[]) => team.map((s) => turns(team).filter((t) => t.trader === s).length);
    expect(count(["a", "b"])).toEqual([10, 10]);
    expect(count(["a", "c"])).toEqual([10, 10]);
    expect(count(["a", "b", "c"])).toEqual([7, 7, 6]);
    for (const team of [["a", "b"], ["b", "c"], ["a", "b", "c"]] as Seat[][]) expect(turns(team).every((t) => t.trader !== t.manager)).toBe(true);
  });
  it("adds the money up", () => {
    const { movement, spread, commission, swap, net } = g.totals;
    expect(net).toBeCloseTo(movement - spread - commission + swap, 9);
    expect(g.balance).toBeCloseTo(200 + net, 9);
    expect(spread).toBeCloseTo(0.4, 6);
    expect(g.passed).toBe(true);
  });
  it("fails a veto with no reason", () => {
    const veto = { at: 1, trader: "a" as const, side: "buy" as const, lots: 0.01, riskPct: 0.45, reason: " " };
    expect(grade(run, { seat: null, team: ["a", "b"], attempt: 0, at: 299, actions, vetoes: [veto] }).passed).toBe(false);
  });
});
