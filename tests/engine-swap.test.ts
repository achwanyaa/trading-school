import { describe, expect, it } from "vitest";
import { ACCOUNTS, EXAMPLE_SWAP, SYMBOLS } from "@/lib/engine/config";
import { type Action, type Candle, runReplay, swapNights } from "@/lib/engine/replay";
import { usualWorstFall } from "@/lib/engine/score";

const at = (s: string) => Date.parse(`${s}Z`);
describe("counting nights", () => {
  // 4 January 2027 is a Monday. Rollover is 22:00 UTC, which is 01:00 in Nairobi.
  it.each([
    ["2027-01-04T21:59", "2027-01-04T22:00", 1], ["2027-01-04T22:00", "2027-01-05T21:59", 0],
    ["2027-01-04T12:00", "2027-01-06T12:00", 2], ["2027-01-06T12:00", "2027-01-07T12:00", 3],
    ["2027-01-08T21:00", "2027-01-11T12:00", 1], ["2027-01-04T12:00", "2027-01-11T12:00", 7],
  ])("%s to %s is %i", (a, b, n) => expect(swapNights(at(a), at(b), 3)).toBe(n));
});

describe("swap in a trade", () => {
  const hours = (n: number): Candle[] => Array.from({ length: n }, (_, i) => {
    const k = { o: 1.1, h: 1.1, l: 1.1, c: 1.1 };
    return { time: at("2027-01-05T20:00") + i * 3_600_000, bid: k, ask: k };
  });
  const run = (side: "buy" | "sell", extra: Action[] = [], swap: typeof EXAMPLE_SWAP | null = EXAMPLE_SWAP) => runReplay(
    { symbol: SYMBOLS.EURUSD, account: ACCOUNTS.standard, startBalance: 1000, candles: hours(30), rates: {}, limits: { dailyHaltPct: null, totalStopPct: null, floor: null }, swap: swap ?? undefined },
    [{ type: "open", id: "t", at: 0, side, lots: 0.1 }, ...extra]);
  it("is charged on a buy and paid on a sell, triple on Wednesday, and never blamed on price", () => {
    expect(run("buy").trades[0]).toMatchObject({ reason: "end" });
    // Tuesday night once, then Wednesday night three times.
    expect(run("buy").trades[0]!.swap).toBeCloseTo(-0.7 * 4, 9);
    expect(run("sell").trades[0]!.swap).toBeCloseTo(0.3 * 4, 9);
    for (const side of ["buy", "sell"] as const) {
      const t = run(side).trades[0]!;
      expect(t.movement).toBeCloseTo(0, 9);
      expect(t.net).toBeCloseTo(t.movement - t.spreadCost - t.commission + t.swap, 9);
      expect(run(side).balance).toBeCloseTo(1000 + t.net, 9);
    }
  });
  it("costs nothing when closed before rollover, or when a lesson leaves it out", () => {
    expect(run("buy", [{ type: "close", id: "t", at: 1 }]).trades[0]!.swap).toBe(0);
    expect(run("buy", [], null).trades[0]!.swap).toBe(0);
  });
  it("lists orders that never filled", () => {
    expect(run("buy", [{ type: "open", id: "w", at: 1, side: "buy", lots: 0.1, order: "limit", price: 1.05 }]).waiting).toEqual(["w"]);
  });
});

it("bigger risk means a deeper usual fall, and the same answer every time", () => {
  const [half, two, five] = [0.5, 2, 5].map(usualWorstFall) as [number, number, number];
  expect(half).toBeGreaterThan(2);
  expect(half).toBeLessThan(10);
  expect(two).toBeGreaterThan(half * 3);
  expect(five).toBeGreaterThan(two * 1.8);
  expect(usualWorstFall(5)).toBe(five);
  expect(usualWorstFall(100)).toBeLessThanOrEqual(100);
});
