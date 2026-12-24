// Checks the parts against each other, and against a second, much simpler way of working out the answer.
import { describe, expect, it } from "vitest";
import { ACCOUNTS, SYMBOLS } from "@/lib/engine/config";
import { type Side, sizeFor } from "@/lib/engine/money";
import { type Action, type Candle, runReplay } from "@/lib/engine/replay";
import { scoreTrade } from "@/lib/engine/score";

const none = { dailyHaltPct: null, totalStopPct: null, floor: null };
const k = (i: number, o: number, h: number, l: number, c: number, sp: number): Candle => ({ time: i * 60_000, bid: { o, h, l, c }, ask: { o: o + sp, h: h + sp, l: l + sp, c: c + sp } });
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

describe("a trade sized by the calculator passes the risk check", () => {
  const cases = [
    { symbol: SYMBOLS.EURUSD, bid: 1.1, sp: 0.0001, stop: 0.001 },
    { symbol: SYMBOLS.USDJPY, bid: 150, sp: 0, stop: 0.15 },
    { symbol: SYMBOLS.USDJPY, bid: 147.313, sp: 0.012, stop: null },
    { symbol: SYMBOLS.XAUUSD, bid: 2600, sp: 0.25, stop: 1 },
  ];
  // With no distance given, use the one that risks exactly the limit.
  for (const { symbol, bid, sp, stop: fixed } of cases)
    for (const side of ["buy", "sell"] as Side[])
      it(`${symbol.id} ${side}, ${fixed ?? "exact"} away`, () => {
        const entry = side === "buy" ? bid + sp : bid, stop = fixed ?? entry / 1000;
        const size = sizeFor({ symbol, account: ACCOUNTS.standard, balance: 200, riskPct: 0.5, stopDistance: stop, rates: { [symbol.id]: entry } });
        expect(size).toMatchObject({ ok: true, lots: 0.01 });
        if (!size.ok) return;
        const r = runReplay(
          { symbol, account: { ...ACCOUNTS.standard, leverage: 1000 }, startBalance: 200, candles: [k(0, bid, bid, bid, bid, sp)], rates: {}, limits: none },
          [{ type: "open", id: "a", at: 0, side, lots: size.lots, stop: side === "buy" ? entry - stop : entry + stop }],
        );
        expect(scoreTrade(r.trades[0]!, { setups: [], riskPct: 0.5, manualExit: false }).checks.risk).toBe(true);
      });
});

it("a candle that opens past the target pays out, even if it then collapses", () => {
  const candles = [k(0, 1.1, 1.1, 1.1, 1.1, 0.0001), k(1, 1.11, 1.11, 1.0, 1.0, 0.0001)];
  const r = runReplay(
    { symbol: SYMBOLS.EURUSD, account: { ...ACCOUNTS.standard, leverage: 400 }, startBalance: 200, candles, rates: {}, limits: none },
    [{ type: "open", id: "a", at: 0, side: "buy", lots: 0.5, target: 1.105 }],
  );
  expect(r.trades[0]).toMatchObject({ reason: "target", exit: 1.11, gapped: true });
});

it("agrees with a simple second version on 3,000 random trades", () => {
  for (let n = 0; n < 3000; n++) {
    let p = 1.1;
    const candles = Array.from({ length: 12 }, (_, i) => {
      const o = p + (rnd() - 0.5) * 0.003, c = o + (rnd() - 0.5) * 0.004;
      p = c;
      return k(i, o, Math.max(o, c) + rnd() * 0.002, Math.min(o, c) - rnd() * 0.002, c, 0.0001 + rnd() * 0.0002);
    });
    const buy = rnd() < 0.5, first = candles[0]!, now = buy ? first.bid.c : first.ask.c;
    const down = 0.0005 + rnd() * 0.006, up = 0.0005 + rnd() * 0.006;
    const stop = buy ? now - down : now + down, target = buy ? now + up : now - up;

    // Second version: look at each later candle in turn, using plain if statements.
    let expected = { reason: "end", exit: buy ? candles[11]!.bid.c : candles[11]!.ask.c };
    for (const x of candles.slice(1)) {
      if (buy) {
        if (x.bid.o <= stop) { expected = { reason: "stop", exit: x.bid.o }; break; }
        if (x.bid.o >= target) { expected = { reason: "target", exit: x.bid.o }; break; }
        if (x.bid.l <= stop) { expected = { reason: "stop", exit: stop }; break; }
        if (x.bid.h >= target) { expected = { reason: "target", exit: target }; break; }
      } else {
        if (x.ask.o >= stop) { expected = { reason: "stop", exit: x.ask.o }; break; }
        if (x.ask.o <= target) { expected = { reason: "target", exit: x.ask.o }; break; }
        if (x.ask.h >= stop) { expected = { reason: "stop", exit: stop }; break; }
        if (x.ask.l <= target) { expected = { reason: "target", exit: target }; break; }
      }
    }
    const t = runReplay(
      { symbol: SYMBOLS.EURUSD, account: ACCOUNTS.standard, startBalance: 10_000, candles, rates: {}, limits: none },
      [{ type: "open", id: "a", at: 0, side: buy ? "buy" : "sell", lots: 0.1, stop, target }],
    ).trades[0]!;
    expect({ reason: t.reason, exit: t.exit }).toEqual(expected);
    const entry = buy ? first.ask.c : first.bid.c;
    expect(t.net).toBeCloseTo((buy ? expected.exit - entry : entry - expected.exit) * 10_000, 6);
  }
});

it("many trades on a tiny account always finish, and a stop-out leaves money unless price jumped", () => {
  let stopOuts = 0;
  for (let n = 0; n < 400; n++) {
    let p = 1.1;
    const candles = Array.from({ length: 25 }, (_, i) => {
      const o = p, c = o + (rnd() - 0.5) * 0.008; // no jumps between candles
      p = c;
      return k(i, o, Math.max(o, c) + rnd() * 0.003, Math.min(o, c) - rnd() * 0.003, c, 0.0001);
    });
    const actions: Action[] = Array.from({ length: 20 }, (_, i) => {
      const side: Side = rnd() < 0.5 ? "buy" : "sell", now = candles[i]!.bid.c, s = side === "buy" ? 1 : -1;
      return { type: "open", id: `t${i}`, at: i, side, lots: 0.05 + Math.floor(rnd() * 20) / 100, ...(rnd() < 0.5 ? { stop: now - s * (0.0005 + rnd() * 0.01) } : {}) };
    });
    const r = runReplay({ symbol: SYMBOLS.EURUSD, account: { ...ACCOUNTS.standard, leverage: 400 }, startBalance: 200, candles, rates: {}, limits: none }, actions);
    stopOuts += r.trades.filter((t) => t.reason === "stop_out").length;
    expect(r.trades.length + r.rejected.length).toBe(20);
    expect(r.balance).toBeGreaterThan(0);
  }
  expect(stopOuts).toBeGreaterThan(50); // otherwise this test proves nothing
});
