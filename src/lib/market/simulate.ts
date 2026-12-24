// Made-up prices for practice. Every screen that shows them must say they're simulated.
// Each step is a fair coin flip, so nobody can learn to predict them, and winning on them proves nothing.
import { SYMBOLS } from "../engine/config";
import type { Candle } from "../engine/replay";

/** The same seed always gives the same numbers, so a chart can be replayed on Saturday and checked by the server. */
export function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

/** A day of EUR/USD spreads in pips, by UTC hour. Made up, but shaped like a usual day: tight when London and New York overlap, wide at rollover. */
export const SPREAD_BY_HOUR = [1.6, 1.4, 1.3, 1.2, 1.2, 1.1, 1.0, 0.8, 0.8, 0.7, 0.7, 0.7, 0.6, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.3, 2.2, 3.5, 2.1] as const;

export type ChartSpec = {
  symbol: keyof typeof SYMBOLS;
  seed: number;
  count: number;
  /** Length of one candle. */
  minutes: number;
  /** UTC, for example 2026-11-02T07:00:00Z. */
  start: string;
  price: number;
  /** Usual size of the move from one candle to the next. */
  volPips: number;
  /** One number, or one for each UTC hour. */
  spreadPips: number | readonly number[];
};

const STEPS = 10;

export function simulate(spec: ChartSpec): Candle[] {
  const random = rng(spec.seed), { pipSize } = SYMBOLS[spec.symbol];
  const digits = Math.round(-Math.log10(pipSize / 10));
  const round = (n: number) => Number(n.toFixed(digits));
  const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
  const stepSize = (spec.volPips * pipSize) / Math.sqrt(STEPS);
  const candles: Candle[] = [];
  let time = Date.parse(spec.start), price = spec.price;
  while (candles.length < spec.count) {
    const at = new Date(time);
    if (at.getUTCDay() === 0 || at.getUTCDay() === 6) { time += 3_600_000; continue; } // The market is shut at weekends.
    const usual = typeof spec.spreadPips === "number" ? spec.spreadPips : spec.spreadPips[at.getUTCHours()]!;
    const wobble = typeof spec.spreadPips === "number" ? 0 : normal() * usual * 0.06;
    const spread = Math.max(0.1, Math.round((usual + wobble) * 10) / 10) * pipSize;
    const o = price;
    let h = o, l = o;
    for (let i = 0; i < STEPS; i++) {
      price += normal() * stepSize;
      h = Math.max(h, price);
      l = Math.min(l, price);
    }
    const bid = { o: round(o), h: round(h), l: round(l), c: round(price) };
    candles.push({ time, bid, ask: { o: round(bid.o + spread), h: round(bid.h + spread), l: round(bid.l + spread), c: round(bid.c + spread) } });
    time += spec.minutes * 60_000;
  }
  return candles;
}

/** A chart that passes through set points, given in pips from the start. For stories where the numbers must come out exactly. */
export function scripted(points: number[], perLeg: number, price: number, start: string, pipSize = 0.0001): Candle[] {
  // The first candle stands still, so a trade opened on it gets exactly the starting price.
  const line = [points[0]!, ...points.slice(1).flatMap((to, i) => Array.from({ length: perLeg }, (_, j) => points[i]! + ((to - points[i]!) * (j + 1)) / perLeg))];
  let before = points[0]!;
  return line.map((p, i) => {
    const [o, c] = [before, p].map((x) => Number((price + x * pipSize).toFixed(6))) as [number, number];
    before = p;
    const k = { o, c, h: Math.max(o, c), l: Math.min(o, c) };
    return { time: Date.parse(start) + i * 300_000, bid: k, ask: { ...k } };
  });
}
