// Marking levels on a chart, then letting the rest of the chart judge them.
import { type ShapeSpec, shape } from "../market/shape";
import type { Candle } from "../engine/replay";
import { rng } from "../market/simulate";

const PIP = 0.0001;
export type LevelResult = "held" | "broke" | "untouched";

/** A market that keeps turning near two prices, until one of them gives way. */
export function levelsChart(seed: number): { candles: Candle[]; stopAt: number } {
  const random = rng(seed);
  random();
  const top = 22 + random() * 10, mid = top * (0.45 + random() * 0.15), near = (x: number) => x + (random() - 0.5) * 2.4, up = random() < 0.5;
  const points = [mid, near(top), near(0), near(top), near(mid), near(top), near(0), near(mid), near(0), near(top), near(mid), near(top), near(0), up ? top + 18 : -18];
  const spec: ShapeSpec = { points, perLeg: 11, noise: 1.1, seed };
  return { candles: shape(spec), stopAt: 11 * 8 - 1 };
}

/** Held means price came to the level, then moved 10 pips away before closing 5 pips past it. */
export function judgeLevel(candles: readonly Candle[], from: number, level: number): LevelResult {
  const side = candles[from]!.bid.c >= level ? 1 : -1;
  const i = candles.findIndex((k, n) => n > from && (side > 0 ? k.bid.l <= level + 2 * PIP : k.bid.h >= level - 2 * PIP));
  if (i < 0) return "untouched";
  for (const k of candles.slice(i)) {
    if (side * (level - k.bid.c) >= 5 * PIP) return "broke";
    if (side > 0 ? k.bid.h >= level + 10 * PIP : k.bid.l <= level - 10 * PIP) return "held";
  }
  return "untouched";
}
