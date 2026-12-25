"use client";
import { stepsIn } from "@/lib/lesson/types";
import { MISSIONS } from "@/lib/lesson/missions";
import { formatMoney } from "@/lib/engine/money";
import { ghostOf, grade, type GradedTrade } from "@/lib/lesson/run";
import { runKey, runSeats } from "@/lib/lesson/state";
import type { Lesson, Seat, Step } from "@/lib/lesson/types";
import { type StepProps, Text } from "./steps";

const usd = (n: number) => formatMoney(Math.abs(n) < 0.005 ? 0 : n, "USD");
const average = (list: number[]) => Math.round(list.reduce((a, b) => a + b, 0) / list.length);

export function Results({ step, state, names, lesson }: StepProps<Extract<Step, { activity: "results" }>> & { lesson: Lesson }) {
  const from = stepsIn(lesson).find((s) => s.id === step.of);
  if (from?.activity !== "replay") return null;
  const { run } = from;
  return (
    <>
      <div className="two">
        {runSeats(run.who, state.here).map((seat) => {
          const saved = state.runs[runKey(from.id, seat)], g = saved && grade(run, { ...saved, seat, team: state.here });
          const who = seat ? names[seat] : new Intl.ListFormat("en-GB").format(state.here.map((s) => names[s]));
          if (!g || (!g.trades.length && !saved.vetoes.length && !saved.earned?.length)) return <section key={who}><h2>{who}</h2><p>No trades this time.</p></section>;
          const scores = (s: Seat) => g.trades.flatMap((t) => (t.trader === s && t.graded ? [t.graded.score] : []));
          const parts: [string, number][] = [["What price did", g.totals.movement], ["Spread", -g.totals.spread], ...(run.account.commissionPerLot ? [["Commission", -g.totals.commission] as [string, number]] : []), ...(run.swap ? [["Swap", g.totals.swap] as [string, number]] : [])];
          return (
            <section key={who}>
              <h2>{who}</h2>
              {g.passed !== null && <p><b>{!g.passed ? `Not a pass. The lowest balance was ${usd(g.lowestBalance)}.` : g.trades.length === run.maxTrades ? "Passed. " : `Still alive after ${g.trades.length} of ${run.maxTrades} trades. `}{g.passed && `The balance never went below ${usd(g.lowestBalance)}.`}</b></p>}
              {run.rules && (
                <dl className="stats">
                  {(seat ? [seat] : state.here).map((s) => { const list = scores(s); return <div key={s}><dt>{seat ? "Decision score" : `${names[s]}’s decisions`}</dt><dd>{list.length ? <>{average(list)}<small> / 100</small></> : <small>No trades</small>}</dd></div>; })}
                  {run.who === "team" && <div><dt>Vetoes</dt><dd>{saved.vetoes.length}</dd></div>}
                </dl>
              )}
              {step.ghost && run.rules && (() => {
                const ghost = ghostOf(run, { ...saved, seat, team: state.here }), gap = ghost.totals.net - g.totals.net, broken = (c: keyof NonNullable<GradedTrade["graded"]>["checks"]) => g.trades.filter((t) => t.graded && !t.graded.checks[c]).length;
                return <p><b>Your ghost ended at {usd(ghost.balance)}.</b> It took the same trades with every broken rule taken out: {broken("setup")} outside the rules, {broken("risk")} over the limit, {broken("stopKept")} with a loosened stop, {broken("exit")} closed by hand. {Math.abs(gap) < 0.005 ? "You matched it." : gap > 0 ? `Breaking rules cost you ${usd(gap)} this time.` : `Breaking rules happened to earn ${usd(-gap)} this time. That’s luck, and it’s the most dangerous kind.`}</p>;
              })()}
              {run.missions && <ul className="mis">{run.missions.map((m, i) => { const ok = g.missions[i] || saved.earned?.includes(i); return <li key={m} className={ok ? "ok" : undefined}>{MISSIONS[m].text}<span className="sr">{ok ? " (done)" : ""}</span></li>; })}</ul>}
              <table className="bill"><caption>{g.trades.length} {g.trades.length === 1 ? "trade" : "trades"}{(run.missions || run.again) && saved.attempt ? " since the last start over" : ""}</caption><tbody>
                {parts.map(([name, n]) => <tr key={name}><th scope="row">{name}</th><td>{usd(n)}</td></tr>)}
                <tr className="sum"><th scope="row">Result</th><td>{usd(g.totals.net)}</td></tr>
                <tr><th scope="row">Balance</th><td>{usd(g.balance)}</td></tr>
              </tbody></table>
            </section>
          );
        })}
      </div>
      {step.text && <Text lines={step.text} />}
    </>
  );
}
