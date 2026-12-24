import { describe, expect, it } from "vitest";
import { ACCOUNTS, SYMBOLS } from "@/lib/engine/config";
import { type Action, type Candle, runReplay } from "@/lib/engine/replay";
import { type Rulebook, sameRiskElsewhere, scoreStayingOut, scoreTrade } from "@/lib/engine/score";

const rules: Rulebook = { setups: ["support-bounce"], riskPct: 0.5, manualExit: false };
const flat = (i: number, p: number): Candle => ({ time: i * 60_000, bid: { o: p, h: p, l: p, c: p }, ask: { o: p + 0.0001, h: p + 0.0001, l: p + 0.0001, c: p + 0.0001 } });
const play = (prices: number[], actions: Action[]) =>
  runReplay({ symbol: SYMBOLS.EURUSD, account: ACCOUNTS.standard, startBalance: 10_000, candles: prices.map((p, i) => flat(i, p)), rates: {}, limits: { dailyHaltPct: null, totalStopPct: null, floor: null } }, actions).trades[0]!;
const good = { type: "open", id: "a", at: 0, side: "buy", lots: 0.2, stop: 1.0976, target: 1.105, setup: "support-bounce" } as const;

describe("decision score", () => {
  it("a loss that kept every rule scores 100, and beats a win that broke the risk rule", () => {
    const loss = play([1.1, 1.0976], [good]);
    const win = play([1.1, 1.105], [{ ...good, lots: 2 }]);
    expect(loss.net).toBeLessThan(0);
    expect(win.net).toBeGreaterThan(0);
    expect(scoreTrade(loss, rules).score).toBe(100);
    expect(scoreTrade(win, rules).score).toBe(70);
  });
  it("breaking the risk rule can't score above 70, whatever the weights are", () => {
    const win = play([1.1, 1.105], [{ ...good, lots: 2 }]);
    expect(scoreTrade(win, rules, { setup: 40, risk: 0, stopFirst: 20, stopKept: 20, exit: 20 }).score).toBe(70);
  });
  it("the score never depends on profit", () => {
    expect(scoreTrade(play([1.1, 1.105], [good]), rules)).toEqual(scoreTrade(play([1.1, 1.0976], [good]), rules));
  });
  it("marks each rule on its own", () => {
    const checks = (a: Action[], prices = [1.1, 1.1, 1.0976]) => scoreTrade(play(prices, a), rules);
    expect(checks([{ ...good, setup: "a hunch" }]).score).toBe(80);
    expect(checks([good, { type: "modify", id: "a", at: 1, stop: 1.095, target: 1.105 }]).checks.stopKept).toBe(false);
    expect(checks([good, { type: "modify", id: "a", at: 1, stop: 1.0985, target: 1.105 }]).checks.stopKept).toBe(true);
    expect(checks([good, { type: "modify", id: "a", at: 1, target: 1.105 }]).checks.stopKept).toBe(false);
    expect(checks([good, { type: "close", id: "a", at: 1 }]).checks.exit).toBe(false);
  });
  it("tightening and then loosening a stop still counts as moving it away", () => {
    const t = play([1.1, 1.1, 1.1, 1.1], [good, { type: "modify", id: "a", at: 1, stop: 1.0985 }, { type: "modify", id: "a", at: 2, stop: 1.098 }]);
    expect(scoreTrade(t, rules).checks.stopKept).toBe(false);
  });
  it("no stop fails three checks: risk, stop first and stop kept", () => {
    const t = play([1.1, 1.105], [{ ...good, stop: undefined }]);
    expect(scoreTrade(t, rules)).toMatchObject({ score: 35, checks: { risk: false, stopFirst: false, stopKept: false } });
  });
  it("a lesson can allow closing by hand", () => {
    const t = play([1.1, 1.101], [good, { type: "close", id: "a", at: 1 }]);
    expect(scoreTrade(t, { ...rules, manualExit: true }).score).toBe(100);
  });
});

it("staying out scores when there was no setup, and isn't punished when there was", () => {
  expect(scoreStayingOut(false)).toBe(100);
  expect(scoreStayingOut(true)).toBeNull();
});

it("shows the same result at $100, $1,000 and $10,000, losses included", () => {
  const win = sameRiskElsewhere({ net: 100, balanceBefore: 10_000 });
  expect(win).toEqual([{ balance: 100, money: 1 }, { balance: 1000, money: 10 }, { balance: 10_000, money: 100 }]);
  expect(sameRiskElsewhere({ net: -50, balanceBefore: 10_000 }).map((r) => r.money)).toEqual([-0.5, -5, -50]);
});
