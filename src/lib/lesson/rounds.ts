// Quick rounds: everyone answers the same question in secret, then it's shown to all. Used for sorting, spotting and duels.
import { rng, simulate } from "../market/simulate";
import type { Candle } from "../engine/replay";
import { normalFrom, shape, toCandles, varying } from "../market/shape";

export type Card = { q: string; options?: string[]; answer: number; why: string; code?: string };
export type RoundChart = { candles: Candle[]; stopAt: number; line?: { price: number; name: string }; marks?: { at: number; text: string }[] };
export type Curve = { name: string; points: number[] };
export type Round = { q: string; options: string[]; answer: number; why: string; code?: string; chart?: RoundChart; curves?: { unit: string; lines: Curve[] }; /** What a simple model would have picked. */ model?: number };

const PIP = 0.0001;
type Tools = { random: () => number; pick: <T>(l: readonly T[]) => T; between: (a: number, b: number) => number; seed: number };
const closes = (c: Candle[], i: number) => c[i]!.bid.c;
const f1 = (n: number) => Math.abs(n).toFixed(1).replace(/\.0$/, "");

/** What a trade with a 15-pip stop and target would have done, in pips. */
function outcome(c: Candle[], from: number, side: 1 | -1): number {
  const entry = side > 0 ? c[from]!.ask.c : c[from]!.bid.c;
  for (const k of c.slice(from + 1)) {
    const q = side > 0 ? k.bid : k.ask;
    if (side * (entry - (side > 0 ? q.l : q.h)) >= 15 * PIP) return -15;
    if (side * ((side > 0 ? q.h : q.l) - entry) >= 15 * PIP) return 15;
  }
  const q = side > 0 ? c.at(-1)!.bid.c : c.at(-1)!.ask.c;
  return Math.round((side * (q - entry)) / PIP * 10) / 10;
}

const KINDS = {
  next_candle: ({ seed }) => {
    const candles = simulate({ symbol: "EURUSD", seed, count: 52, minutes: 60, start: "2026-11-02T00:00:00Z", price: 1.1, volPips: 8, spreadPips: 1 });
    const up = closes(candles, 51) > closes(candles, 50);
    return { q: "Will the next candle close up or down?", options: ["Up", "Down"], answer: up ? 0 : 1, chart: { candles, stopAt: 50 }, why: `It closed ${up ? "up" : "down"}.` };
  },
  trend: ({ pick, between, seed }) => {
    const way = pick([0, 1, 2]), k = between(0.8, 1.3), up = [0, 14, 7, 23, 15, 32, 24, 41], flat = [0, 13, 1, 12, 0, 14, 1, 7];
    const candles = shape({ points: (way === 2 ? flat : up).map((p) => p * k * (way === 1 ? -1 : 1)), perLeg: 9, noise: 1.8, seed });
    return {
      q: "Up, down or sideways?", options: ["Up", "Down", "Sideways"], answer: way, chart: { candles, stopAt: candles.length - 1 },
      why: way === 2 ? "The highs stop at about the same place, and so do the lows. That’s a range." : way ? "Each high is lower than the last, and so is each low. That’s a downtrend." : "Each high is higher than the last, and so is each low. That’s an uptrend.",
    };
  },
  rule_call: ({ pick, seed }) => {
    const want = pick(["trade", "trade", "flat", "wide"]);
    for (let s = seed; ; s += 7) {
      const spread = want === "wide" ? 3.5 : 1;
      const candles = simulate({ symbol: "EURUSD", seed: s, count: 110, minutes: 5, start: "2026-11-03T07:00:00Z", price: 1.1, volPips: 3, spreadPips: spread });
      const move = (closes(candles, 49) - closes(candles, 29)) / PIP;
      if (want === "flat" ? Math.abs(move) > 7 : Math.abs(move) < 15) continue;
      const side = move > 0 ? 1 : -1, answer = want === "trade" ? (side > 0 ? 0 : 1) : 2, r = outcome(candles, 49, side);
      const far = `Price moved ${f1(move)} pips ${move > 0 ? "up" : "down"} over the last 20 candles`;
      const then = answer === 2 ? "" : r > 0 ? ` It then made ${f1(r)} pips.` : ` It then lost ${f1(r)} pips, and it was still the right call.`;
      return {
        q: `The spread is ${spread} ${spread === 1 ? "pip" : "pips"}. What does the rule say?`, options: ["Buy", "Sell", "Stay out"], answer,
        chart: { candles, stopAt: 49, marks: [{ at: 29, text: "20 candles ago" }] },
        why: want === "wide" ? `${far}, but the spread is over 2 pips. Stay out.` : want === "flat" ? `${far}, which is less than 12. Stay out.` : `${far}, so the rule says ${side > 0 ? "buy" : "sell"}.${then}`,
      };
    }
  },
  breakout: ({ pick, random, seed }) => {
    const real = pick([true, false]), up = pick([1, -1]), worked = random() < 0.75, normal = normalFrom(random);
    const range = shape({ points: [0, 12, 1, 12, 0, 11], perLeg: 9, noise: 1.3, seed }).map((k) => ({ h: (k.bid.h - 1.1) / PIP, c: (k.bid.c - 1.1) / PIP, l: (k.bid.l - 1.1) / PIP, o: (k.bid.o - 1.1) / PIP }));
    const level = Math.max(...range.map((k) => k.h)) + 0.6, line = [range[0]!.o];
    for (const k of range) line.push(...path(k.o, k.h, k.l, k.c));
    const o = range.at(-1)!.c, end = real ? level + 5 : level - 3;
    line.push(...path(o, level + (real ? 6 : 5), o - 1, end));
    const goal = real === worked ? level + 26 : level - 22;
    for (let i = 1; i <= 250; i++) line.push(end + ((goal - end) * i) / 250 + normal() * 0.9);
    const candles = toCandles(line.map((p) => p * up)), stopAt = range.length;
    return {
      q: `Price just pushed through the line. By our rule, is it a break or a trap?`, options: ["A break", "A trap"], answer: real ? 0 : 1,
      chart: { candles, stopAt, line: { price: 1.1 + level * up * PIP, name: "Edge of the range" } },
      why: `${real ? "The candle closed beyond the line, so our rule calls it a break." : "Only the wick went through. The candle closed back inside, so our rule calls it a trap."} ${worked ? "Price then did what you’d expect." : "Price then did the opposite. The rule is a filter, not a promise."}`,
    };
  },
  session: ({ pick, seed }) => {
    const answer = pick([0, 1, 2]), n = 72;
    const vols = Array.from({ length: n }, (_, i) => (answer === 0 ? 1 : answer === 1 ? (i < 30 ? 1 : 4.5) : i < 8 ? 3.4 : i < 50 ? 5 : 2.2));
    return {
      q: "Six hours with the times hidden. Which part of the day is it?", options: ["Asian morning", "London opening", "London and New York together"], answer, chart: { candles: varying(vols, seed), stopAt: n - 1 },
      why: ["Small candles from start to finish. In Nairobi that’s the early morning, before London wakes up.", "Quiet, then the candles suddenly grow. That jump is London opening.", "Big candles nearly all the way, fading near the end as London goes home."][answer]!,
    };
  },
  structure: ({ pick, random, seed }) => {
    const up = pick([1, -1]), pts = [0, 18, 8, 29, 18, 40, 5, 15, -8], perLeg = 10;
    const candles = shape({ points: pts.map((p) => p * up), perLeg, noise: 1.1, seed });
    const low = Math.min(...candles.slice(perLeg * 3, perLeg * 5).map((k) => (up > 0 ? k.bid.l : -k.bid.h))) * 1;
    const at = candles.findIndex((k, i) => i > perLeg * 5 && (up > 0 ? k.bid.c < low : -k.bid.c < low));
    const others = [perLeg - 1, perLeg * 2 - 1, perLeg * 3 - 1, perLeg * 5 - 1, at - 4, at + 9, at + 18].map((x) => ({ x, r: random() })).sort((a, b) => a.r - b.r).slice(0, 3).map((o) => Math.min(o.x, candles.length - 1));
    const four = [at, ...others].sort((a, b) => a - b);
    return {
      q: `This was ${up > 0 ? "an uptrend" : "a downtrend"}. On which candle did the structure break?`, options: ["A", "B", "C", "D"], answer: four.indexOf(at),
      chart: { candles, stopAt: candles.length - 1, marks: four.map((x, i) => ({ at: x, text: "ABCD"[i]! })), line: { price: up * low, name: up > 0 ? "Last higher low" : "Last lower high" } },
      why: up > 0 ? "It’s the first candle to close below the last higher low. Until then, every dip had stopped higher than the one before." : "It’s the first candle to close above the last lower high. Until then, every bounce had stopped lower than the one before.",
    };
  },
  calm_storm: ({ pick, random, seed }) => {
    const storm = pick([true, false]), stays = random() < 0.85, next = storm === stays, n = 60;
    const vols = [...Array(30).fill(storm ? 2 : 7), ...Array(n - 30).fill(storm ? 7 : 2), ...Array(40).fill(next ? 7 : 2)];
    return {
      q: "Will the next 40 candles be calm or stormy?", options: ["Calm", "Stormy"], answer: next ? 1 : 0, chart: { candles: varying(vols, seed, 60), stopAt: n - 1 },
      why: `It was ${storm ? "stormy" : "calm"}, and it ${stays ? "stayed that way. That’s the usual thing." : "changed. That happens too, just less often."}`,
    };
  },
  range: ({ random, seed }) => {
    const normal = normalFrom(random);
    let v = 80 * 80;
    const days = Array.from({ length: 46 }, () => { const sd = Math.sqrt(v), move = normal() * sd; v = 0.08 * 6400 + 0.25 * move * move + 0.67 * v; return sd; });
    const candles = varying(days.map((d) => d * 0.62), seed, 1440), sizes = candles.map((k) => (k.bid.h - k.bid.l) / PIP), real = sizes[45]!;
    let model = 80;
    for (const s of sizes.slice(0, 45)) model = 0.8 * model + 0.2 * s;
    const bucket = (n: number) => (n < 60 ? 0 : n <= 100 ? 1 : 2);
    return {
      q: `One candle is one day. Yesterday’s range was ${sizes[44]!.toFixed(0)} pips, and the last five averaged ${(sizes.slice(40, 45).reduce((a, b) => a + b) / 5).toFixed(0)}. How big will tomorrow’s be?`,
      options: ["Under 60 pips", "60 to 100 pips", "Over 100 pips"], answer: bucket(real), model: bucket(model), chart: { candles, stopAt: 44 },
      why: `It was ${real.toFixed(0)} pips. The model said about ${model.toFixed(0)}.`,
    };
  },
  luck: ({ pick, seed }) => {
    const wantSkill = pick([true, false]);
    for (let s = seed; ; s += 11) {
      const random = rng(s);
      random();
      const n = [30, 60, 120, 300, 600][Math.floor(random() * 5)]!, edge = [0, 0.05, 0.1, 0.2, 0.3][Math.floor(random() * 5)]!;
      const points = [0];
      for (let i = 0; i < n; i++) points.push(points.at(-1)! + (random() < (1 + edge) / 2 ? 1 : -1));
      const total = points.at(-1)!, line = 2 * Math.sqrt(n), ratio = total / line;
      if (total <= 3 || (wantSkill ? ratio < 1.25 : ratio > 0.8)) continue;
      return {
        q: `${n} trades, each winning or losing 1R. The total is +${total}R.`, options: ["Hard to explain by luck", "Could easily be luck"], answer: wantSkill ? 0 : 1, curves: { unit: "R", lines: [{ name: "Total", points }] },
        why: `Luck alone rarely gets past twice the square root of the number of trades. Here that’s ${line.toFixed(0)}R, and this made ${total}R.`,
      };
    }
  },
  pairs: ({ pick, random }) => {
    const answer = pick([0, 1, 2]), normal = normalFrom(random), a = [0], b = [0], c = [0.93, -0.93, 0][answer]!;
    if (answer === 2) for (let tries = 0; ; tries++) { a.length = b.length = 1; for (let i = 0; i < 120; i++) { a.push(a.at(-1)! + normal()); b.push(b.at(-1)! + normal()); } if (Math.abs(correlation(a, b)) < 0.15 || tries > 400) break; }
    else for (let i = 0; i < 120; i++) { const x = normal(); a.push(a.at(-1)! + x); b.push(b.at(-1)! + c * x + Math.sqrt(1 - c * c) * normal()); }
    return {
      q: "Do these two markets move together, opposite, or with no link?", options: ["Together", "Opposite", "No clear link"], answer, curves: { unit: "", lines: [{ name: "Market 1", points: a }, { name: "Market 2", points: b }] },
      why: ["Their small moves match nearly all the way along, not just the start and the end.", "When one goes up, the other goes down. Buying both would mostly cancel out.", "Some stretches match and some don’t. Two wandering lines often look related when they aren’t."][answer]!,
    };
  },
} satisfies Record<string, (t: Tools) => Round>;

/** A candle's path from open to close through its high and low. */
function path(o: number, h: number, l: number, c: number): number[] {
  return [o, (o + l) / 2, l, (l * 2 + h) / 3, (l + h * 2) / 3, h, h, (h + c) / 2, c, c];
}

/** How closely the changes in two lines match: 1 is the same, −1 is opposite, 0 is no link. */
export function correlation(a: readonly number[], b: readonly number[]): number {
  const x = a.slice(1).map((v, i) => v - a[i]!), y = b.slice(1).map((v, i) => v - b[i]!), mean = (l: number[]) => l.reduce((p, q) => p + q, 0) / l.length, mx = mean(x), my = mean(y);
  const sum = (f: (i: number) => number) => x.reduce((t, _, i) => t + f(i), 0);
  return sum((i) => (x[i]! - mx) * (y[i]! - my)) / Math.sqrt(sum((i) => (x[i]! - mx) ** 2) * sum((i) => (y[i]! - my) ** 2));
}

export type RoundKind = keyof typeof KINDS;
export type RoundSet = { kind: "cards"; options?: string[]; cards: Card[] } | { kind: RoundKind; seed: number; count: number };

export const roundCount = (set: RoundSet) => (set.kind === "cards" ? set.cards.length : set.count);
/** Round `n` of a set. The same set always gives the same rounds, so everyone faces the same question and a refresh changes nothing. */
export function roundOf(set: RoundSet, n: number): Round {
  if (set.kind === "cards") { const c = set.cards[n]!; return { ...c, options: c.options ?? set.options ?? [] }; }
  const seed = set.seed * 1009 + n * 97, random = rng(seed);
  random();
  return KINDS[set.kind]({ random, seed, pick: (l) => l[Math.floor(random() * l.length)]!, between: (a, b) => a + random() * (b - a) });
}
export const roundKey = (step: string, n: number) => `${step}:${n}`;
