// Charts drawn to show an idea: a trend, a range, a break. Simulated, like everything else here.
import { SYMBOLS } from "../engine/config";
import type { Candle } from "../engine/replay";
import { rng } from "./simulate";

export type ShapeSpec = {
  /** The turning points, in pips from the start. */
  points: readonly number[];
  /** Candles between two turning points. */
  perLeg: number;
  /** Usual size of the wobble around the line, in pips. */
  noise: number;
  seed: number;
  price?: number;
  symbol?: keyof typeof SYMBOLS;
  minutes?: number;
};
const STEPS = 10, START = Date.parse("2026-11-03T07:00:00Z");

export const normalFrom = (random: () => number) => () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());

/** Turns a price for each small step into candles. */
export function toCandles(line: readonly number[], o: { price?: number; symbol?: keyof typeof SYMBOLS; minutes?: number; spread?: number; from?: number } = {}): Candle[] {
  const { pipSize } = SYMBOLS[o.symbol ?? "EURUSD"], digits = Math.round(-Math.log10(pipSize / 10)), start = o.price ?? 1.1;
  const at = (pips: number) => Number((start + pips * pipSize).toFixed(digits)), spread = (o.spread ?? 1) * pipSize;
  return Array.from({ length: Math.floor((line.length - 1) / STEPS) }, (_, i) => {
    const part = line.slice(i * STEPS, (i + 1) * STEPS + 1).map(at), bid = { o: part[0]!, h: Math.max(...part), l: Math.min(...part), c: part.at(-1)! };
    const up = (n: number) => Number((n + spread).toFixed(digits));
    return { time: START + ((o.from ?? 0) + i) * (o.minutes ?? 5) * 60_000, bid, ask: { o: up(bid.o), h: up(bid.h), l: up(bid.l), c: up(bid.c) } };
  });
}

export function shape(s: ShapeSpec): Candle[] {
  const normal = normalFrom(rng(s.seed)), line = [s.points[0]!];
  let wobble = 0;
  s.points.slice(1).forEach((to, leg) => {
    const from = s.points[leg]!, steps = s.perLeg * STEPS;
    for (let i = 1; i <= steps; i++) {
      wobble = wobble * 0.985 + normal() * s.noise * 0.17;
      line.push(from + ((to - from) * i) / steps + wobble);
    }
  });
  return toCandles(line, s);
}

/** Coin-flip prices where the size of the moves changes from candle to candle. */
export function varying(vols: readonly number[], seed: number, minutes = 5): Candle[] {
  const normal = normalFrom(rng(seed)), line = [0];
  for (const v of vols) for (let i = 0; i < STEPS; i++) line.push(line.at(-1)! + (normal() * v) / Math.sqrt(STEPS));
  return toCandles(line, { minutes });
}
