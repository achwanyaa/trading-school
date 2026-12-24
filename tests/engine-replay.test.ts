import { describe, expect, it } from "vitest";
import { ACCOUNTS, SYMBOLS } from "@/lib/engine/config";
import { type Action, type Candle, type ReplaySetup, runReplay } from "@/lib/engine/replay";

const SPREAD = 0.0001;
const START = Date.UTC(2026, 0, 5, 8); // a Monday, 11:00 in Nairobi
/** Builds a candle from bid prices, with the ask one pip higher. */
const c = (i: number, o: number, h: number, l: number, close: number, spread = SPREAD): Candle => ({
  time: START + i * 60_000,
  bid: { o, h, l, c: close },
  ask: { o: o + spread, h: h + spread, l: l + spread, c: close + spread },
});
const flat = (i: number, p = 1.1) => c(i, p, p, p, p);
const setup = (candles: Candle[], more: Partial<ReplaySetup> = {}): ReplaySetup => ({
  symbol: SYMBOLS.EURUSD, account: ACCOUNTS.standard, startBalance: 10_000, candles, rates: {},
  limits: { dailyHaltPct: null, totalStopPct: null, floor: null }, ...more,
});
const buy = (o: Partial<Extract<Action, { type: "open" }>> = {}): Action => ({ type: "open", id: "t1", at: 0, side: "buy", lots: 0.1, ...o });
const sell = (o: Partial<Extract<Action, { type: "open" }>> = {}): Action => buy({ side: "sell", ...o });
const only = (candles: Candle[], actions: Action[], more?: Partial<ReplaySetup>) => {
  const r = runReplay(setup(candles, more), actions);
  expect(r.rejected).toEqual([]);
  expect(r.trades).toHaveLength(1);
  return r.trades[0]!;
};

describe("which price you get", () => {
  it("buys at the ask and closes at the bid", () => {
    const t = only([flat(0), flat(1, 1.102)], [buy(), { type: "close", id: "t1", at: 1 }]);
    expect(t).toMatchObject({ entry: 1.1001, exit: 1.102, reason: "manual" });
    expect(t.net).toBeCloseTo(19, 6);
  });
  it("sells at the bid and closes at the ask", () => {
    const t = only([flat(0), flat(1, 1.098)], [sell(), { type: "close", id: "t1", at: 1 }]);
    expect(t.entry).toBeCloseTo(1.1, 9);
    expect(t.exit).toBeCloseTo(1.0981, 9);
    expect(t.net).toBeCloseTo(19, 6);
  });
  it("splits the result into price movement and costs", () => {
    const t = only([flat(0), flat(1, 1.102)], [buy(), { type: "close", id: "t1", at: 1 }], { account: { ...ACCOUNTS.standard, commissionPerLot: 7 } });
    expect(t.movement).toBeCloseTo(20, 6);
    expect(t.spreadCost).toBeCloseTo(1, 6);
    expect(t.commission).toBeCloseTo(0.7, 6);
    expect(t.net).toBeCloseTo(18.3, 6);
  });
});

describe("stops and targets", () => {
  it("both inside one candle: the stop came first", () => {
    const t = only([flat(0), c(1, 1.1, 1.104, 1.096, 1.103)], [buy({ stop: 1.098, target: 1.102 })]);
    expect(t).toMatchObject({ reason: "stop", exit: 1.098, unclear: true });
  });
  it("same for a sell, judged on the ask", () => {
    const t = only([flat(0), c(1, 1.1, 1.104, 1.096, 1.097)], [sell({ stop: 1.102, target: 1.098 })]);
    expect(t).toMatchObject({ reason: "stop", exit: 1.102, unclear: true });
  });
  it("a stop that price jumps past fills at the next price, not at the stop", () => {
    const t = only([flat(0), c(1, 1.095, 1.096, 1.094, 1.095)], [buy({ stop: 1.098 })]);
    expect(t).toMatchObject({ reason: "stop", exit: 1.095, gapped: true });
    const s = only([flat(0), c(1, 1.105, 1.106, 1.104, 1.105)], [sell({ stop: 1.102 })]);
    expect(s.exit).toBeCloseTo(1.1051, 9);
  });
  it("a sell's stop is hit by the ask even when the bid never got there", () => {
    const t = only([flat(0), c(1, 1.1, 1.1019, 1.1, 1.1005, 0.0003)], [sell({ stop: 1.1021 })]);
    expect(t.reason).toBe("stop");
  });
  it("a buy's target needs the bid; the ask touching it isn't enough", () => {
    const r = runReplay(setup([flat(0), c(1, 1.1, 1.10195, 1.1, 1.1)]), [buy({ target: 1.102 })]);
    expect(r.trades[0]).toMatchObject({ reason: "end" });
  });
  it("nothing can trigger on the candle you traded at the close of", () => {
    const t = only([c(0, 1.1, 1.11, 1.09, 1.1), flat(1)], [buy({ stop: 1.098, target: 1.102 })]);
    expect(t.reason).toBe("end");
  });
});

describe("orders that wait", () => {
  it("a buy limit fills when the ask reaches it", () => {
    const t = only([flat(0), c(1, 1.1, 1.1, 1.0978, 1.099), flat(2, 1.099)], [buy({ order: "limit", price: 1.098 })]);
    expect(t).toMatchObject({ entry: 1.098, openedAt: 1 });
  });
  it("a sell stop fills when the bid falls to it, or at the open if price jumps past", () => {
    expect(only([flat(0), c(1, 1.1, 1.1, 1.0975, 1.098)], [sell({ order: "stop", price: 1.098 })]).entry).toBe(1.098);
    expect(only([flat(0), c(1, 1.095, 1.096, 1.094, 1.095)], [sell({ order: "stop", price: 1.098 })]).entry).toBe(1.095);
  });
  it("filled and stopped in one candle counts as a loss, but a target in that candle is not credited", () => {
    const wild = c(1, 1.1, 1.103, 1.0955, 1.1);
    const lost = only([flat(0), wild], [buy({ order: "limit", price: 1.098, stop: 1.096, target: 1.102 })]);
    expect(lost).toMatchObject({ reason: "stop", exit: 1.096 });
    const open = only([flat(0), c(1, 1.1, 1.103, 1.0975, 1.1)], [buy({ order: "limit", price: 1.098, stop: 1.096, target: 1.102 })]);
    expect(open.reason).toBe("end");
  });
  it("a buy stop fills partway through a candle and stays open if its stop was never reached", () => {
    const t = only([flat(0), c(1, 1.1, 1.1025, 1.1, 1.102)], [buy({ order: "stop", price: 1.1015, stop: 1.0995 })]);
    expect(t).toMatchObject({ entry: 1.1015, reason: "end" });
  });
  it("can be cancelled", () => {
    const r = runReplay(setup([flat(0), flat(1), flat(2, 1.09)]), [buy({ order: "limit", price: 1.098 }), { type: "cancel", id: "t1", at: 1 }]);
    expect(r.trades).toEqual([]);
    expect(r.rejected).toEqual([]);
  });
});

describe("running out of margin", () => {
  const account = { ...ACCOUNTS.standard, leverage: 400 };
  const dip = [flat(0), c(1, 1.1, 1.1, 1.0965, 1.0965), c(2, 1.0965, 1.106, 1.0965, 1.106)];
  it("Tuesday's story: 0.50 lots dies in the dip, 0.05 lots ends about $30 up", () => {
    const big = runReplay(setup(dip, { account, startBalance: 200 }), [buy({ lots: 0.5 })]);
    expect(big.trades[0]!.reason).toBe("stop_out");
    // Closed when equity reached half of the $137.51 margin.
    expect(big.balance).toBeCloseTo(68.76, 1);
    const small = runReplay(setup(dip, { account, startBalance: 200 }), [buy({ lots: 0.05 })]);
    expect(small.balance).toBeCloseTo(229.5, 6); // $30 less the 1 pip spread
  });
  it("a far stop doesn't save an account that runs out first", () => {
    const r = runReplay(setup([flat(0), c(1, 1.1, 1.1, 1.085, 1.085)], { account, startBalance: 200 }), [buy({ lots: 0.5, stop: 1.09 })]);
    expect(r.trades[0]!.reason).toBe("stop_out");
    expect(r.balance).toBeGreaterThan(0);
  });
  it("a near stop is hit before the margin runs out", () => {
    const r = runReplay(setup([flat(0), c(1, 1.1, 1.1, 1.085, 1.085)], { account, startBalance: 200 }), [buy({ lots: 0.5, stop: 1.099 })]);
    expect(r.trades[0]).toMatchObject({ reason: "stop", exit: 1.099 });
  });
  it("refuses a trade the account can't hold", () => {
    const r = runReplay(setup([flat(0)], { account, startBalance: 200 }), [buy({ lots: 5 })]);
    expect(r.rejected[0]!.reason).toMatch(/margin/i);
  });
});

describe("what it refuses", () => {
  const no = (a: Action, more?: Partial<ReplaySetup>) => {
    const r = runReplay(setup([flat(0), flat(1)], more), [a]);
    expect(r.trades).toEqual([]);
    return r.rejected[0]?.reason;
  };
  it("a stop or target on the wrong side", () => {
    expect(no(buy({ stop: 1.101 }))).toMatch(/below/);
    expect(no(sell({ stop: 1.099 }))).toMatch(/above/);
    expect(no(buy({ target: 1.099 }))).toMatch(/above/);
  });
  it("a size smaller than the minimum or between steps", () => {
    expect(no(buy({ lots: 0.001 }))).toMatch(/0\.01/);
    expect(no(buy({ lots: 0.015 }))).toMatch(/steps/);
    expect(no(buy({ lots: NaN }))).toBeTruthy();
    expect(no(buy({ lots: -1 }))).toBeTruthy();
  });
  it("a waiting order on the wrong side of the price", () => {
    expect(no(buy({ order: "limit", price: 1.2 }))).toMatch(/below/);
    expect(no(buy({ order: "stop", price: 1.0 }))).toMatch(/above/);
  });
  it("a second trade with the same name, or actions out of order or off the chart", () => {
    const r = runReplay(setup([flat(0), flat(1)]), [buy(), buy()]);
    expect(r.rejected).toHaveLength(1);
    expect(() => runReplay(setup([flat(0), flat(1)]), [buy({ at: 1 }), buy({ id: "t2", at: 0 })])).toThrow();
    expect(() => runReplay(setup([flat(0)]), [buy({ at: 5 })])).toThrow();
  });
});

describe("loss limits belong to the challenge", () => {
  const losing = Array.from({ length: 40 }, (_, i) => flat(i));
  // Each trade opens and closes at once, losing the 1 pip spread: $10 on 1 lot.
  const churn = (n: number): Action[] =>
    Array.from({ length: n }, (_, i): Action[] => [buy({ id: `t${i}`, at: i, lots: 1 }), { type: "close", id: `t${i}`, at: i }]).flat();
  it("stops new trades at 3.5% down for the day", () => {
    const r = runReplay(setup(losing, { startBalance: 1000, limits: { dailyHaltPct: 3.5, totalStopPct: null, floor: null }, account: { ...ACCOUNTS.standard, leverage: 500 } }), churn(10));
    expect(r.trades).toHaveLength(4);
    expect(r.rejected[0]!.reason).toMatch(/today/);
  });
  it("a challenge with its own floor isn't cut short by the defaults", () => {
    const r = runReplay(setup(losing, { startBalance: 1000, limits: { dailyHaltPct: null, totalStopPct: null, floor: 900 }, account: { ...ACCOUNTS.standard, leverage: 500 } }), churn(9));
    expect(r.trades).toHaveLength(9);
    expect(r.wentBelowFloor).toBe(false);
    expect(r.lowestBalance).toBeCloseTo(910, 6);
  });
});

it("gives the same answer every time, and the money always adds up", () => {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let run = 0; run < 150; run++) {
    let p = 1.1;
    const candles = Array.from({ length: 60 }, (_, i) => {
      const o = p + (rnd() - 0.5) * 0.001, cl = o + (rnd() - 0.5) * 0.004;
      p = cl;
      return c(i, o, Math.max(o, cl) + rnd() * 0.002, Math.min(o, cl) - rnd() * 0.002, cl, 0.00005 + rnd() * 0.0003);
    });
    const actions: Action[] = [];
    for (let i = 0; i < 59; i += 3) {
      const side = rnd() < 0.5 ? "buy" : "sell", s = side === "buy" ? 1 : -1, now = candles[i]!.bid.c;
      actions.push({ type: "open", id: `t${i}`, at: i, side, lots: 0.1 + Math.floor(rnd() * 5) / 10, stop: now - s * (0.001 + rnd() * 0.003), target: now + s * (0.001 + rnd() * 0.004) });
    }
    const s = setup(candles, { startBalance: 1000, account: { ...ACCOUNTS.standard, commissionPerLot: 7 } });
    const r = runReplay(s, actions);
    expect(runReplay(s, actions)).toEqual(r);
    expect(r.trades.length + r.rejected.length).toBe(actions.length);
    expect(r.balance).toBeCloseTo(1000 + r.trades.reduce((sum, t) => sum + t.net, 0), 6);
    for (const t of r.trades) {
      expect(t.net).toBeCloseTo(t.movement - t.spreadCost - t.commission, 6);
      const q = candles[t.closedAt]![t.side === "buy" ? "bid" : "ask"];
      expect(t.exit).toBeGreaterThanOrEqual(q.l - 1e-9);
      expect(t.exit).toBeLessThanOrEqual(q.h + 1e-9);
      if (t.reason === "stop") expect(t.side === "buy" ? t.exit <= t.stop! + 1e-9 : t.exit >= t.stop! - 1e-9).toBe(true);
    }
  }
});
