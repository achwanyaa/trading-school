import { simulate, SPREAD_BY_HOUR } from "../market/simulate";

/** Average EUR/USD spread in each hour of one simulated day, in pips. Index 0 is midnight in Nairobi. */
export function spreadDay(seed: number): number[] {
  const candles = simulate({ symbol: "EURUSD", seed, count: 96, minutes: 15, start: "2026-11-03T21:00:00Z", price: 1.1, volPips: 4, spreadPips: SPREAD_BY_HOUR });
  return Array.from({ length: 24 }, (_, h) => {
    const four = candles.slice(h * 4, h * 4 + 4).map((k) => (k.ask.o - k.bid.o) / 0.0001);
    return Math.round((four.reduce((a, b) => a + b) / 4) * 100) / 100;
  });
}
export const cheapestHour = (day: number[]) => day.indexOf(Math.min(...day));
/** 0 becomes "12 am". Nairobi time. */
export const hourName = (h: number) => `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;
