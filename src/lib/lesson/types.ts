import type { AccountSpec, SwapRates } from "../engine/config";
import type { ChartSpec } from "../market/simulate";
import type { DrillKind } from "./drills";
import type { MissionId } from "./missions";

/** One seat for each learner. To add another, add it here, give it a chart in run.ts, and widen the check in the database. */
export const SEATS = ["a", "b", "c"] as const;
export type Seat = (typeof SEATS)[number];
export type BeatType = "cold_open" | "recall" | "learn" | "ai_practice" | "challenge" | "reveal" | "journal";
/** `id` must never change once a lesson has been taught, because saved answers point to it. */
export type Question = { id: string; q: string; options: string[]; answer: number; why: string };

/** The practice rule for scoring: trade the way price has moved over the last few candles. */
export type RunRules = { riskPct: number; lookback: number; manualExit: boolean };

export type ReplaySpec = {
  chart: ChartSpec;
  account: AccountSpec;
  balance: number;
  /** Lines for the first days. Candles once they've been explained. */
  view: "line" | "candles";
  /** Candles already on screen at the start. */
  warmup: number;
  /** Turns: each learner has their own chart, or everyone shares one and the roles move round. */
  who: "each" | "team";
  maxTrades: number | null;
  stops: boolean;
  /** Lets orders wait for a price (limit and stop orders). Taught on day 8, so it stays off before then. */
  waiting?: boolean;
  sizes?: number[];
  /** Left out means the trades aren't scored. */
  rules?: RunRules;
  /** The balance must never drop below this. */
  floor?: number;
  swap?: SwapRates;
  missions?: MissionId[];
};

export type Figure = "bureau" | "move_price" | "words" | "margin" | "same_pip" | "margin_level" | "candle" | "spread_day" | "commission" | "swap";

export type Step = { id: string; title?: string } & (
  | { activity: "explain"; text: string[]; figure?: Figure; after?: string[] }
  | { activity: "quiz"; intro?: string; questions: Question[]; /** Adds questions missed on earlier days. */ missed?: boolean }
  | { activity: "drill"; intro?: string; kinds: DrillKind[]; goal: number }
  | { activity: "catch_the_ai"; ask: string; answers: { big: string; say: string; why: string }[]; right: number }
  /** Everyone commits before the answer shows. */
  | { activity: "guess"; q: string; options: string[]; right?: number; text: string[] }
  | { activity: "frozen_chart"; q: string; options: string[]; chart: ChartSpec; stopAt: number; text: string[] }
  | { activity: "two_accounts"; q: string; options: string[]; right: number; text: string[] }
  | { activity: "replay"; intro: string[]; run: ReplaySpec }
  | { activity: "hour_hunt"; intro: string[]; seed: number; probes: number }
  | { activity: "results"; of: string; text?: string[] }
  | { activity: "teach_back"; intro: string }
  | { activity: "journal"; intro: string; prompts: string[] }
);

export type Beat = { type: BeatType; title: string; minutes: number; steps: Step[] };
export type Lesson = {
  day: number;
  beats: Beat[];
  tutor: { covers: string; questions: string[] };
};

export const stepsIn = (lesson: Lesson): Step[] => lesson.beats.flatMap((b) => b.steps);

export const BEAT_NAMES: Record<BeatType, string> = {
  cold_open: "Opening", recall: "Recall", learn: "Learn", ai_practice: "Practice", challenge: "Challenge", reveal: "Reveal", journal: "Journal",
};
