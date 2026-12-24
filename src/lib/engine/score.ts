import { RISK_BREAK_CAP, SCORE_WEIGHTS, type ScoreWeights } from "./config";
import type { ClosedTrade } from "./replay";

/** The rules in force for a lesson. Before week 7 the lesson supplies them; after that, the learner's own rulebook does. */
export type Rulebook = { setups: string[]; riskPct: number; manualExit: boolean };
export type Score = { score: number; checks: Record<keyof ScoreWeights, boolean> };

/** Judges the decisions only. Profit is never looked at. */
export function scoreTrade(t: ClosedTrade, rules: Rulebook, weights: ScoreWeights = SCORE_WEIGHTS): Score {
  const checks = {
    setup: t.setup !== null && rules.setups.includes(t.setup),
    risk: t.riskPct !== null && t.riskPct <= rules.riskPct * (1 + 1e-6),
    stopFirst: t.initialStop !== null,
    stopKept: t.initialStop !== null && !t.stopLoosened,
    exit: t.reason === "stop" || t.reason === "target" || t.reason === "end" || (t.reason === "manual" && rules.manualExit),
  };
  const total = (Object.keys(checks) as (keyof ScoreWeights)[]).reduce((sum, k) => sum + (checks[k] ? weights[k] : 0), 0);
  return { score: checks.risk ? total : Math.min(total, RISK_BREAK_CAP), checks };
}

/** Staying out is right when no setup was there. Missing a real one breaks no rule, so it isn't scored. */
export const scoreStayingOut = (setupWasThere: boolean): number | null => (setupWasThere ? null : 100);

/** The same trade at the same risk percent on other account sizes. Shown after the score, for wins and losses alike. */
export function sameRiskElsewhere(t: { net: number; balanceBefore: number }, balances = [100, 1_000, 10_000]) {
  return balances.map((balance) => ({ balance, money: Number(((t.net / t.balanceBefore) * balance).toFixed(2)) }));
}
