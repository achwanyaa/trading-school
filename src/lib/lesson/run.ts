// Turns a lesson's replay and the decisions made on it into results. The browser uses it to draw the screen;
// the server uses it again to work out the scores it saves.
import { SYMBOLS } from "../engine/config";
import { type Action, type Candle, type ClosedTrade, type ReplayResult, runReplay } from "../engine/replay";
import { type Score, scoreTrade } from "../engine/score";
import { simulate } from "../market/simulate";
import { missionsDone } from "./missions";
import type { SavedRun } from "./state";
import type { ReplaySpec, RunRules, Seat } from "./types";

/** `seat` is null when both learners share the run. */
export type RunInput = SavedRun & { seat: Seat | null };

export type GradedTrade = ClosedTrade & { trader: Seat; graded: Score | null };
export type Graded = {
  trades: GradedTrade[];
  balance: number;
  lowestBalance: number;
  totals: { movement: number; spread: number; commission: number; swap: number; net: number };
  missions: boolean[];
  /** Null when the run has nothing to pass or fail. */
  passed: boolean | null;
};

export function chartFor(run: ReplaySpec, seat: Seat | null, attempt: number): Candle[] {
  return simulate({ ...run.chart, seed: run.chart.seed + (seat === "b" ? 5000 : 0) + attempt * 100_000 });
}

/** In a shared run the first half belongs to one learner and the second half to the other. */
export const traderOf = (run: ReplaySpec, seat: Seat | null, tradeNumber: number): Seat =>
  seat ?? (tradeNumber < (run.maxTrades ?? Infinity) / 2 ? "a" : "b");

export function play(run: ReplaySpec, candles: Candle[], at: number, actions: Action[]): ReplayResult {
  return runReplay({
    symbol: SYMBOLS[run.chart.symbol], account: run.account, startBalance: run.balance, candles: candles.slice(0, at + 1), rates: {},
    limits: { dailyHaltPct: null, totalStopPct: null, floor: run.floor ?? null }, swap: run.swap,
  }, actions);
}

/** How far price moved over the last few candles, in pips. Null when there aren't enough candles. */
export function recentMove(run: ReplaySpec, candles: Candle[], at: number): number | null {
  const back = run.rules && candles[at - run.rules.lookback];
  return back ? Math.round(((candles[at]!.bid.c - back.bid.c) / SYMBOLS[run.chart.symbol].pipSize) * 10) / 10 : null;
}

function scoreOne(run: ReplaySpec, rules: RunRules, candles: Candle[], t: ClosedTrade, decidedAt: number): Score {
  const move = recentMove(run, candles, decidedAt) ?? 0;
  const fits = t.side === "buy" ? move > 0 : move < 0;
  return scoreTrade({ ...t, setup: fits ? "with_move" : null }, { setups: ["with_move"], riskPct: rules.riskPct, manualExit: rules.manualExit });
}

export function grade(run: ReplaySpec, input: RunInput, candles = chartFor(run, input.seat, input.attempt)): Graded {
  const r = play(run, candles, input.at, input.actions);
  if (run.maxTrades !== null && r.trades.length > run.maxTrades) throw new Error("More trades than this replay allows");
  // Numbered in the order they were opened, which is the order the turns were taken in.
  const opened = input.actions.filter((a) => a.type === "open" && r.trades.some((t) => t.id === a.id));
  const order = new Map(opened.map((a, i) => [a.id, { i, at: a.at }]));
  const trades = r.trades
    .map((t): GradedTrade => {
      const o = order.get(t.id)!;
      return { ...t, trader: traderOf(run, input.seat, o.i), graded: run.rules ? scoreOne(run, run.rules, candles, t, o.at) : null };
    })
    .sort((x, y) => order.get(x.id)!.i - order.get(y.id)!.i);
  const sum = (f: (t: ClosedTrade) => number) => trades.reduce((n, t) => n + f(t), 0);
  return {
    trades,
    balance: r.balance,
    lowestBalance: r.lowestBalance,
    totals: { movement: sum((t) => t.movement), spread: sum((t) => t.spreadCost), commission: sum((t) => t.commission), swap: sum((t) => t.swap), net: sum((t) => t.net) },
    missions: missionsDone(run.missions ?? [], trades, SYMBOLS[run.chart.symbol]),
    passed: run.floor === undefined ? null : !r.wentBelowFloor && input.vetoes.every((v) => v.reason.trim().length >= 3),
  };
}
