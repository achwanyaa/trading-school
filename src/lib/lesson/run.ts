// Turns a lesson's replay and the decisions made on it into results. The browser uses it to draw the screen;
// the server uses it again to work out the scores it saves.
import { SYMBOLS } from "../engine/config";
import { sizeFor } from "../engine/money";
import { type Action, type Candle, type ClosedTrade, type ReplayResult, runReplay } from "../engine/replay";
import { type Score, scoreTrade } from "../engine/score";
import { simulate } from "../market/simulate";
import { missionsDone } from "./missions";
import type { SavedRun } from "./state";
import type { ReplaySpec, RunRules, Seat } from "./types";

/** `seat` is null when the run is shared, and `team` is who shares it, in turn order. */
export type RunInput = SavedRun & { seat: Seat | null; team: Seat[] };

/** Everyone gets their own market, so nobody can copy. */
const OWN_CHART: Record<Seat, number> = { a: 0, b: 5000, c: 20_900 };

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
  return simulate({ ...run.chart, seed: run.chart.seed + (seat && !run.same ? OWN_CHART[seat] : 0) + attempt * 100_000 });
}

/** A shared run is split into equal turns: 10 and 10 for two learners, 7, 7 and 6 for three. The next person along is the risk manager. */
export function rolesFor(run: ReplaySpec, seat: Seat | null, team: Seat[], tradeNumber: number): { trader: Seat; manager: Seat } {
  if (seat) return { trader: seat, manager: seat };
  const turn = Math.min(team.length - 1, Math.floor((tradeNumber * team.length) / (run.maxTrades ?? Infinity)));
  return { trader: team[turn]!, manager: team[(turn + 1) % team.length]! };
}

export function play(run: ReplaySpec, candles: Candle[], at: number, actions: Action[]): ReplayResult {
  return runReplay({
    symbol: SYMBOLS[run.chart.symbol], account: run.account, startBalance: run.balance, candles: candles.slice(0, at + 1), rates: {},
    limits: { dailyHaltPct: run.dailyPct ?? null, totalStopPct: run.totalPct ?? null, floor: run.floor ?? null }, swap: run.swap,
  }, actions);
}

/** How far price moved over the last few candles, in pips. Null when there aren't enough candles. */
export function recentMove(run: ReplaySpec, candles: Candle[], at: number): number | null {
  const back = run.rules && candles[at - run.rules.lookback];
  return back ? Math.round(((candles[at]!.bid.c - back.bid.c) / SYMBOLS[run.chart.symbol].pipSize) * 10) / 10 : null;
}

function scoreOne(run: ReplaySpec, rules: RunRules, candles: Candle[], t: ClosedTrade, decidedAt: number, said: boolean | undefined): Score {
  const move = recentMove(run, candles, decidedAt) ?? 0;
  const fits = rules.own ? said === true : t.side === "buy" ? move > 0 : move < 0;
  return scoreTrade({ ...t, setup: fits ? "with_move" : null }, { setups: ["with_move"], riskPct: rules.riskPct, manualExit: rules.manualExit });
}

export function grade(run: ReplaySpec, input: RunInput, candles = chartFor(run, input.seat, input.attempt)): Graded {
  const r = play(run, candles, input.at, input.actions);
  if (run.maxTrades !== null && r.trades.length > run.maxTrades) throw new Error("More trades than this replay allows");
  // Numbered in the order they were opened, which is the order the turns were taken in.
  const opened = input.actions.filter((a) => a.type === "open").filter((a) => r.trades.some((t) => t.id === a.id));
  const order = new Map(opened.map((a, i) => [a.id, { i, at: a.at, fits: a.fits }]));
  const trades = r.trades
    .map((t): GradedTrade => {
      const o = order.get(t.id)!;
      return { ...t, trader: rolesFor(run, input.seat, input.team, o.i).trader, graded: run.rules ? scoreOne(run, run.rules, candles, t, o.at, o.fits) : null };
    })
    .sort((x, y) => order.get(x.id)!.i - order.get(y.id)!.i);
  const sum = (f: (t: ClosedTrade) => number) => trades.reduce((n, t) => n + f(t), 0);
  return {
    trades,
    balance: r.balance,
    lowestBalance: r.lowestBalance,
    totals: { movement: sum((t) => t.movement), spread: sum((t) => t.spreadCost), commission: sum((t) => t.commission), swap: sum((t) => t.swap), net: sum((t) => t.net) },
    missions: missionsDone(run.missions ?? [], trades, SYMBOLS[run.chart.symbol]),
    passed: run.floor === undefined && run.totalPct === undefined ? null : !r.wentBelowFloor && r.lowestBalance > run.balance * (1 - (run.totalPct ?? 100) / 100) && input.vetoes.every((v) => v.reason.trim().length >= 3),
  };
}

/** The same trades by someone who never breaks a rule: only trades that fit, the first stop kept, no closing by hand, and size cut to the limit. */
export function ghostOf(run: ReplaySpec, input: RunInput): Graded {
  const candles = chartFor(run, input.seat, input.attempt), real = grade(run, input, candles), symbol = SYMBOLS[run.chart.symbol];
  const keep = new Map(real.trades.filter((t) => t.graded?.checks.setup && t.initialStop !== null).map((t) => [t.id, t]));
  const actions = input.actions.flatMap((a): Action[] => {
    const t = keep.get(a.id);
    if (a.type !== "open" || !t) return [];
    if (t.graded!.checks.risk) return [a];
    const size = sizeFor({ symbol, account: run.account, balance: t.balanceBefore, riskPct: run.rules!.riskPct, stopDistance: Math.abs(t.entry - t.initialStop!), rates: { [symbol.id]: t.entry } });
    return size.ok ? [{ ...a, lots: Math.min(size.lots, a.lots) }] : [];
  });
  return grade(run, { ...input, actions }, candles);
}
