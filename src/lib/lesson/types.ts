import type { AccountSpec, SwapRates } from "../engine/config";
import type { ChartSpec } from "../market/simulate";
import type { DrillKind } from "./drills";
import type { ContestSpec, LabId } from "./labs";
import type { MissionId } from "./missions";
import type { RoundSet } from "./rounds";

/** One seat for each learner. To add another, add it here, give it a chart in run.ts, and widen the check in the database. */
export const SEATS = ["a", "b", "c"] as const;
export type Seat = (typeof SEATS)[number];
export type BeatType = "cold_open" | "recall" | "learn" | "ai_practice" | "challenge" | "reveal" | "journal";
/** `id` must never change once a lesson has been taught, because saved answers point to it. */
export type Question = { id: string; q: string; options: string[]; answer: number; why: string };

/** The practice rule for scoring: trade the way price has moved over the last few candles. */
export type RunRules = { riskPct: number; lookback: number; manualExit: boolean; /** Uses the learner’s own rulebook. They say whether each trade fits it, because the app can’t read it. */ own?: true };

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
  /** Losing this share of the day’s starting money ends trading for that day. */
  dailyPct?: number;
  /** Falling this far below the starting balance ends the run. */
  totalPct?: number;
  /** May be started over on a new chart. Only the last go counts. */
  again?: true;
  swap?: SwapRates;
  missions?: MissionId[];
};

export type Figure = "bureau" | "move_price" | "words" | "margin" | "same_pip" | "margin_level" | "candle" | "spread_day" | "commission" | "swap";

/** A chart drawn to show an idea. Points and lines are in pips from the start. */
export type ChartArt = { points: number[]; perLeg?: number; noise?: number; seed: number; lines?: { at: number; name: string; look: "entry" | "stop" | "target" | "waiting" }[]; marks?: { at: number; side: "buy" | "sell"; text: string }[]; caption: string };

export type Step = { id: string; title?: string } & (
  | { activity: "explain"; text: string[]; figure?: Figure; after?: string[]; /** Shown as a numbered list of things to do. */ todo?: true; code?: string; table?: string[][]; art?: ChartArt }
  /** Short questions, one at a time. Learners take turns, so each question is for one person. */
  | { activity: "rounds"; intro: string[]; set: RoundSet; after?: string[] }
  | { activity: "lab"; intro: string[]; lab: LabId; start?: Record<string, number>; after?: string[] }
  /** Everyone picks one, then they all run on the same luck. */
  | { activity: "contest"; intro: string[]; contest: ContestSpec; after: string[] }
  | { activity: "levels"; intro: string[]; seed: number; count: number }
  | { activity: "checklist"; intro: string[]; items: string[] }
  /** Shows what each learner wrote on an earlier day. */
  | { activity: "look_back"; intro: string; of: string }
  /** A gate. Anyone below the pass mark does the day again. `bank` is filled in from the days it covers. */
  | { activity: "exam"; intro: string[]; from: number; to: number; count: number; pass: number; bank: Question[]; /** Work done outside the app. Each learner signs for their own. */ signs: string[]; /** Replay trades from this day on: how many, and what share must have kept every rule. */ record?: { from: number; trades: number; kept: number } }
  | { activity: "quiz"; intro?: string; questions: Question[]; /** What one learner gets instead, so two people side by side never share a question. Filled in by index.ts. */ own?: Partial<Record<Seat, Question[]>>; /** Adds questions missed on earlier days. */ missed?: boolean }
  | { activity: "drill"; intro?: string; kinds: DrillKind[]; goal: number }
  | { activity: "catch_the_ai"; ask: string; answers: { big: string; say: string; why: string }[]; right: number }
  /** Everyone commits before the answer shows. */
  | { activity: "guess"; q: string; options: string[]; right?: number; text: string[] }
  | { activity: "frozen_chart"; q: string; options: string[]; chart: ChartSpec; stopAt: number; text: string[] }
  | { activity: "two_accounts"; q: string; options: string[]; right: number; text: string[] }
  | { activity: "replay"; intro: string[]; run: ReplaySpec }
  | { activity: "hour_hunt"; intro: string[]; seed: number; probes: number }
  | { activity: "results"; of: string; text?: string[]; /** Adds the same trades with every broken rule taken out. */ ghost?: true }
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
