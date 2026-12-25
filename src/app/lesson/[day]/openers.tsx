"use client";
import { useMemo, useState } from "react";
import { ACCOUNTS, SYMBOLS } from "@/lib/engine/config";
import { formatMoney } from "@/lib/engine/money";
import { runReplay } from "@/lib/engine/replay";
import { scripted, simulate } from "@/lib/market/simulate";
import type { Step } from "@/lib/lesson/types";
import { PriceChart } from "./price-chart";
import { allPicked, Commit, type StepProps, Text } from "./steps";
import { calm, usePlay } from "./use-play";

type StepOf<A> = Extract<Step, { activity: A }>;

/** Plays from `from` to `to` once everyone has chosen. If they'd already chosen before a refresh, it opens at the end. */
export function useReveal(open: boolean, from: number, to: number, everyMs: number) {
  const [at, setAt] = useState(open ? to : from);
  const [playing, setPlaying] = usePlay(() => setAt((x) => Math.min(to, x + 1)), everyMs, open && at < to);
  const press = () => (calm() ? setAt(to) : setPlaying(!playing));
  return { at, over: at === to, button: open && at < to && <button className="go" onClick={press}>{playing ? "Pause" : at === from ? "See what happens" : "Carry on"}</button> };
}

export function FrozenChart({ step, ...p }: StepProps<StepOf<"frozen_chart">>) {
  const candles = useMemo(() => simulate(step.chart), [step]);
  const open = allPicked(p.state, step.id), r = useReveal(open, step.stopAt, step.chart.count - 1, 90);
  return (
    <>
      <p className="ask-q">{step.q}</p>
      <PriceChart candles={candles} at={r.at} view="line" whole label="A simulated EUR/USD price, frozen partway" />
      <p className="small">Simulated prices, not a real market.</p>
      <Commit id={step.id} options={step.options} {...p} />
      <div className="row">{r.button}</div>
      <div role="status">{r.over && <><p><b>Price went {candles.at(-1)!.bid.c > candles[step.stopAt]!.bid.c ? "up" : "down"}.</b></p><Text lines={step.text} /></>}</div>
    </>
  );
}

export const TWO = { points: [0, -35, 60], perLeg: 30, leverage: 400, balance: 200, people: [{ name: "Amani", lots: 0.05 }, { name: "Baraka", lots: 0.5 }] };
export function twoAccounts() {
  const candles = scripted(TWO.points, TWO.perLeg, 1.1, "2026-11-03T08:00:00Z");
  return {
    candles,
    runs: TWO.people.map(({ name, lots }) => ({
      name, lots,
      ...runReplay(
        { symbol: SYMBOLS.EURUSD, account: { ...ACCOUNTS.standard, leverage: TWO.leverage }, startBalance: TWO.balance, candles, rates: {}, limits: { dailyHaltPct: null, totalStopPct: null, floor: null } },
        [{ type: "open", id: "t", at: 0, side: "buy", lots }],
      ),
    })),
  };
}

export function TwoAccounts({ step, ...p }: StepProps<StepOf<"two_accounts">>) {
  const { candles, runs } = useMemo(twoAccounts, []);
  const open = allPicked(p.state, step.id), r = useReveal(open, 0, candles.length - 1, 110);
  return (
    <>
      <p className="ask-q">{step.q}</p>
      <Commit id={step.id} options={step.options} right={r.over ? step.right : undefined} {...p} />
      <div className="row">{r.button}</div>
      {open && (
        <>
          <PriceChart candles={candles} at={r.at} view="line" whole label="The price dips, then rises" />
          <p className="small">A made-up price, drawn to tell this story.</p>
          <div className="nums">
            {runs.map((x) => {
              const t = x.trades[0]!, shut = t.reason === "stop_out" && r.at >= t.closedAt;
              return <div key={x.name}>{x.name}, {x.lots.toFixed(2)} lots<b>{formatMoney(r.at === candles.length - 1 ? x.balance : x.equity[r.at]!, "USD")}</b>{shut ? "Closed by the broker" : r.over ? "Still in the trade" : "Trade open"}</div>;
            })}
          </div>
        </>
      )}
      <div role="status">{r.over && <Text lines={step.text} />}</div>
    </>
  );
}
