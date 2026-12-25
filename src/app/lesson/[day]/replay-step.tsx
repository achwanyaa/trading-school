"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { SYMBOLS } from "@/lib/engine/config";
import { direction, formatMoney, lotRules, pipValue, riskOf, type Side } from "@/lib/engine/money";
import type { Action } from "@/lib/engine/replay";
import { sameRiskElsewhere, usualWorstFall } from "@/lib/engine/score";
import { MISSIONS, pipsOf } from "@/lib/lesson/missions";
import { chartFor, grade, type GradedTrade, play, recentMove, rolesFor } from "@/lib/lesson/run";
import { type Plan, runKey, runSeats, type SavedRun } from "@/lib/lesson/state";
import type { ReplaySpec, Seat, Step } from "@/lib/lesson/types";
import { type Line, type Mark, PriceChart } from "./price-chart";
import { type Names, type StepProps, Tabs, Text } from "./steps";
import { usePlay } from "./use-play";

/** A pipette, one more decimal than a pip. Gold is quoted to the cent. */
const digitsOf = (run: ReplaySpec) => ({ EURUSD: 5, USDJPY: 3, XAUUSD: 2 })[run.chart.symbol];
export const PAIR = { EURUSD: "EUR/USD", USDJPY: "USD/JPY", XAUUSD: "gold" } as const;
const usd = (n: number) => formatMoney(Object.is(Math.round(n * 100), -0) ? 0 : n, "USD");
const pips = (n: number) => `${n < 0 ? "−" : ""}${Math.abs(n).toFixed(1)} pips`;
export const freshRun = (run: ReplaySpec, attempt = 0): SavedRun => ({ attempt, at: run.warmup - 1, actions: [], vetoes: [] });

export function ReplayStep({ step, state, update, names }: StepProps<Extract<Step, { activity: "replay" }>>) {
  const { run } = step, seats = runSeats(run.who, state.here);
  const desk = (seat: Seat | null) => {
    const key = runKey(step.id, seat);
    return <Desk key={key} run={run} seat={seat} team={state.here} names={names} saved={state.runs[key] ?? freshRun(run)} onChange={(f, within) => update((s) => ({ ...s, runs: { ...s.runs, [key]: f(s.runs[key] ?? freshRun(run)) } }), within)} />;
  };
  return <><Text lines={step.intro} />{seats[0] === null ? desk(null) : <Tabs here={state.here} names={names}>{desk}</Tabs>}</>;
}

type Change = (f: (r: SavedRun) => SavedRun, within?: number) => void;
type DeskProps = { run: ReplaySpec; seat: Seat | null; team: Seat[]; names: Names; saved: SavedRun; onChange: Change; extra?: boolean };

function Desk({ run, seat, team, names, saved, onChange, extra }: DeskProps) {
  const symbol = SYMBOLS[run.chart.symbol], [fast, setFast] = useState(false), [said, setSaid] = useState(""), [more, setMore] = useState(false);
  const candles = useMemo(() => chartFor(run, seat, saved.attempt), [run, seat, saved.attempt]);
  const at = Math.min(saved.at, candles.length - 1), k = candles[at]!;
  const result = useMemo(() => play(run, candles, at, saved.actions), [run, candles, at, saved.actions]);
  const graded = useMemo(() => grade(run, { ...saved, at, seat, team }, candles), [run, candles, at, saved, seat, team]);
  // The engine closes whatever is left at the last candle, so a trade that ended there is really still open.
  const open = result.trades.find((t) => t.reason === "end"), closed = graded.trades.filter((t) => t.reason !== "end"), last = closed.toSorted((x, y) => x.closedAt - y.closedAt).at(-1);
  const order = result.waiting.length ? saved.actions.find((a) => a.type === "open" && a.id === result.waiting[0]) as Extract<Action, { type: "open" }> : undefined;
  const balance = result.balance - (open?.net ?? 0), ended = at === candles.length - 1, broke = !open && balance < 1;
  const full = run.maxTrades !== null && closed.length + (open ? 1 : 0) >= run.maxTrades, finished = full && !open;
  const { trader, manager } = rolesFor(run, seat, team, closed.length), needsOk = seat === null;
  const earned = (run.missions ?? []).map((_, i) => graded.missions[i]! || (saved.earned ?? []).includes(i));

  // Past the total limit nothing more can be traded, so the run is over.
  const spent = run.totalPct !== undefined && graded.lowestBalance <= run.balance * (1 - run.totalPct / 100);
  const canMove = !ended && !saved.plan && !finished && !(spent && !open);
  const step = () => onChange((r) => ({ ...r, at: Math.min(r.at + 1, candles.length - 1) }), 4000);
  const [playing, setPlaying] = usePlay(step, (run.view === "line" ? 450 : 700) / (fast ? 5 : 1), canMove);
  // Scored replays stop when a trade closes, so nobody misses the score.
  const count = useRef(closed.length);
  useEffect(() => {
    if (run.rules && closed.length > count.current) setPlaying(false);
    count.current = closed.length;
  }, [closed.length, run.rules, setPlaying]);

  /** Tries it first. If the engine refuses, it says why and nothing is recorded. */
  function act(a: Action): boolean {
    const no = play(run, candles, at, [...saved.actions, a]).rejected.find((r) => r.id === a.id && r.at === at);
    setSaid(no?.reason ?? "");
    if (no) return false;
    onChange((r) => ({ ...r, actions: [...r.actions, a], plan: null }));
    return true;
  }
  const place = (p: Plan) => act({ type: "open", id: `t${saved.actions.length + 1}`, at, ...p });

  const lines: Line[] = [
    ...(open ? [{ price: open.entry, name: open.side === "buy" ? "Bought" : "Sold", look: "entry" as const }] : []),
    ...(order?.price ? [{ price: order.price, name: `Waiting to ${order.side}`, look: "waiting" as const }] : []),
    ...([open?.stop ?? order?.stop].filter((x) => x != null).map((price) => ({ price: price!, name: "Stop", look: "stop" as const }))),
    ...([open?.target ?? order?.target].filter((x) => x != null).map((price) => ({ price: price!, name: "Target", look: "target" as const }))),
  ];
  const marks: Mark[] = result.trades.slice(-12).flatMap((t) => [
    { at: t.openedAt, side: t.side, text: t.side === "buy" ? "Buy" : "Sell" },
    ...(t.reason === "end" ? [] : [{ at: t.closedAt, side: t.side === "buy" ? "sell" as const : "buy" as const, text: usd(t.net), out: true }]),
  ]);
  const status = saved.plan ? `${names[manager]}, it’s your call.`
    : spent && !open ? `You reached the ${run.totalPct}% total loss limit. The challenge ends here.`
    : finished ? "All trades done. Move on to see where the money went."
    : ended ? (run.missions ? "This market has closed. Press Start over for a new one." : "The chart has ended. Move on when you’re ready.")
    : said || (run.rules || !last || open ? "" : last.reason === "stop_out"
      ? `Account empty. At ${last.lots.toFixed(2)} lots each pip was ${usd(pipValue(symbol, last.lots, run.account, { [symbol.id]: last.exit }))}, so size killed it, not direction. Press Start over.`
      : `Closed at ${pips(pipsOf(last, symbol))}, ${usd(last.net)}.`);

  return (
    <div className="desk">
      <div>
        <PriceChart candles={candles} at={at} view={run.view} ask={run.view === "line"} lines={lines} marks={run.rules ? marks : []} label={`Simulated ${PAIR[run.chart.symbol]}. Sell price ${k.bid.c.toFixed(digitsOf(run))}, buy price ${k.ask.c.toFixed(digitsOf(run))}`} />
        <div className="row">
          <button onClick={() => { setSaid(""); setPlaying(!playing); }} disabled={!canMove}>{playing ? "Pause" : "Play"}</button>
          {run.view === "candles" && <button onClick={step} disabled={!canMove || playing}>Next candle</button>}
          <button aria-pressed={fast} onClick={() => setFast(!fast)}>{fast ? "Slower" : "Faster"}</button>
          {(run.missions || run.again || extra) && <button onClick={() => { setPlaying(false); setSaid(""); onChange((r) => ({ ...freshRun(run, r.attempt + 1), earned: earned.flatMap((x, i) => (x ? [i] : [])) })); }}>Start over</button>}
          <span className="small">Simulated {PAIR[run.chart.symbol]} prices, {run.chart.minutes === 1 ? "one minute a step" : `${run.chart.minutes} minutes a candle`}. Nairobi time.</span>
        </div>
        {run.rules && last && <ScoreCard trade={last} limit={run.rules.riskPct} own={run.rules.own} name={needsOk ? names[last.trader] : null} />}
      </div>
      <div className="side">
        <div className="nums">
          <div>Balance<b>{usd(balance)}</b></div>
          <div>Open trade<b className={open ? (open.net < 0 ? "down" : "up") : undefined}>{open ? usd(open.net) : "none"}</b></div>
          {run.maxTrades !== null && <div>Trades<b>{closed.length} / {run.maxTrades}</b></div>}
          {run.floor !== undefined && <div>Must stay above<b>{usd(run.floor)}</b>{result.wentBelowFloor && "It went below. Not a pass this time."}</div>}
          {run.totalPct !== undefined && <div>Limits<b>{run.dailyPct}% / {run.totalPct}%</b>a day, and in all</div>}
          {run.rules && <div>Spread now<b>{((k.ask.c - k.bid.c) / symbol.pipSize).toFixed(1)} pips</b></div>}
        </div>
        {run.missions && <ul className="mis">{run.missions.map((m, i) => <li key={m} className={earned[i] ? "ok" : undefined}>{MISSIONS[m].text}<span className="sr">{earned[i] ? " (done)" : ""}</span></li>)}</ul>}
        {earned.length > 0 && earned.every(Boolean) && <p><b>All three missions done. Now try 1.00 lot.</b></p>}
        <p role="status">{status}</p>

        {saved.plan ? (
          <Judge plan={saved.plan} run={run} balance={balance} trader={names[trader]} manager={names[manager]} price={saved.plan.price ?? (saved.plan.side === "buy" ? k.ask.c : k.bid.c)}
            onYes={() => { if (!place(saved.plan!)) onChange((r) => ({ ...r, plan: null })); }}
            onNo={(reason, riskPct) => onChange((r) => ({ ...r, plan: null, vetoes: [...r.vetoes, { at, trader, side: r.plan!.side, lots: r.plan!.lots, riskPct, reason }] }))} />
        ) : open ? (
          <Holding key={open.id} trade={open} run={run} onClose={() => act({ type: "close", id: open.id, at })} onModify={(stop, target) => act({ type: "modify", id: open.id, at, stop, target })} />
        ) : order ? (
          <><p>Your {order.side} {order.order} is waiting at {order.price!.toFixed(digitsOf(run))}.</p><button onClick={() => act({ type: "cancel", id: order.id, at })}>Cancel the order</button></>
        ) : !finished && !ended && !broke && !spent ? (
          run.stops
            ? <Ticket run={run} bid={k.bid.c} ask={k.ask.c} balance={balance} move={recentMove(run, candles, at)} turn={needsOk ? names[trader] : null} button={needsOk ? `Ask ${names[manager]}` : "Place trade"}
                onSend={(p) => { setPlaying(false); return needsOk ? ask(p) : place(p); }} />
            : <Quick run={run} bid={k.bid.c} ask={k.ask.c} onSend={place} />
        ) : null}
        {saved.vetoes.length > 0 && <details><summary>Vetoes: {saved.vetoes.length}</summary><ul>{saved.vetoes.map((v, i) => <li key={i}>{names[v.trader]}’s {v.side}, {v.lots} lots: “{v.reason}”</li>)}</ul></details>}
        {finished && !extra && (more
          ? <p>Extra practice is open below.</p>
          : <button onClick={() => setMore(true)}>Time left? Extra practice trades</button>)}
      </div>
      {more && <Extra run={run} names={names} />}
    </div>
  );

  /** Checks the plan with the engine before bothering the risk manager. */
  function ask(p: Plan): boolean {
    const no = play(run, candles, at, [...saved.actions, { type: "open", id: "check", at, ...p }]).rejected.find((r) => r.id === "check");
    setSaid(no?.reason ?? "");
    if (!no) onChange((r) => ({ ...r, plan: p }));
    return !no;
  }
}

const ALONE: Seat[] = ["a"];
/** More of the same on a new chart. It isn't saved and never counts, so it can't be used to chase a better score. */
function Extra({ run, names }: { run: ReplaySpec; names: Names }) {
  const free = useMemo<ReplaySpec>(() => ({ ...run, who: "each", maxTrades: null, floor: undefined }), [run]);
  const [saved, setSaved] = useState(() => freshRun(free, 1 + Math.floor(Math.random() * 900)));
  return <div className="extra"><h3>Extra practice. It isn’t saved and doesn’t count.</h3><Desk run={free} seat="a" team={ALONE} names={names} saved={saved} onChange={(f) => setSaved(f)} extra /></div>;
}

function Quick({ run, bid, ask, onSend }: { run: ReplaySpec; bid: number; ask: number; onSend: (p: Plan) => void }) {
  const [lots, setLots] = useState(run.sizes![0]!);
  return (
    <>
      <label className="field">Size
        <select value={lots} onChange={(e) => setLots(Number(e.target.value))}>{run.sizes!.map((s) => <option key={s} value={s}>{s.toFixed(2)} {s === 1 ? "lot" : "lots"}</option>)}</select>
      </label>
      <div className="row deal"><button className="go" onClick={() => onSend({ side: "buy", lots })}>Buy {ask.toFixed(digitsOf(run))}</button><button className="go" onClick={() => onSend({ side: "sell", lots })}>Sell {bid.toFixed(digitsOf(run))}</button></div>
    </>
  );
}

const ORDERS = { market: "Now, at the market price", limit: "Wait for a better price (limit)", stop: "Wait for a breakout (stop order)" } as const;
type TicketProps = { run: ReplaySpec; bid: number; ask: number; balance: number; move: number | null; turn: string | null; button: string; onSend: (p: Plan) => boolean };

function Ticket({ run, bid, ask, balance, move, turn, button, onSend }: TicketProps) {
  const symbol = SYMBOLS[run.chart.symbol], { min, step } = lotRules(symbol, run.account);
  const [side, setSide] = useState<Side | null>(null), [lots, setLots] = useState(String(min)), [stop, setStop] = useState(""), [target, setTarget] = useState("");
  const [kind, setKind] = useState<keyof typeof ORDERS>("market"), [wait, setWait] = useState("");
  const [fits, setFits] = useState<boolean | null>(null), own = run.rules?.own;
  const size = Number(lots), s = side ? direction(side) : 0, entry = kind === "market" ? (side === "sell" ? bid : ask) : Number(wait);
  const away = (text: string, way: number) => (Number(text) > 0 ? Number((entry + way * s * Number(text) * symbol.pipSize).toFixed(digitsOf(run))) : undefined);
  const risk = Number(stop) > 0 && size > 0 ? riskOf({ symbol, lots: size, stopDistance: Number(stop) * symbol.pipSize, account: run.account, rates: { [symbol.id]: bid } }) : null;
  const pct = risk === null ? null : (risk / balance) * 100;
  return (
    <form className="ticket" onSubmit={(e) => {
      e.preventDefault();
      if (!side || !(size > 0) || !(entry > 0) || (own && fits === null)) return;
      if (onSend({ side, lots: size, stop: away(stop, -1), target: away(target, 1), ...(kind === "market" ? {} : { order: kind, price: entry }), ...(own ? { fits: fits! } : {}) })) { setSide(null); setFits(null); setStop(""); setTarget(""); setWait(""); }
    }}>
      {turn && <p><b>{turn} is the trader.</b></p>}
      {run.rules && !run.rules.own && move !== null && <p>Over the last {run.rules.lookback} candles price moved <b>{move > 0 ? "up" : move < 0 ? "down" : "nowhere,"} {Math.abs(move)} pips</b>.</p>}
      <div className="seg" role="group" aria-label="Your trade">
        <button type="button" aria-pressed={side === "buy"} onClick={() => setSide("buy")}>Buy {ask.toFixed(digitsOf(run))}</button>
        <button type="button" aria-pressed={side === "sell"} onClick={() => setSide("sell")}>Sell {bid.toFixed(digitsOf(run))}</button>
      </div>
      {run.waiting && (
        <>
          <label className="field">When<select value={kind} onChange={(e) => setKind(e.target.value as typeof kind)}>{Object.entries(ORDERS).map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>
          {kind !== "market" && <label className="field">At this price<input inputMode="decimal" value={wait} placeholder={bid.toFixed(digitsOf(run))} onChange={(e) => setWait(e.target.value)} /></label>}
        </>
      )}
      <div className="three">
        <label className="field">Lots<input type="number" min={min} step={step} value={lots} onChange={(e) => setLots(e.target.value)} /></label>
        <label className="field">Stop, pips<input type="number" min="0" step="0.1" value={stop} onChange={(e) => setStop(e.target.value)} /></label>
        <label className="field">Target, pips<input type="number" min="0" step="0.1" value={target} onChange={(e) => setTarget(e.target.value)} /></label>
      </div>
      <p>{risk === null ? "No stop yet, so there’s no limit on what this trade could lose." : <>If the stop is hit you lose <b>{usd(risk)}</b>, which is <b>{pct!.toFixed(2)}%</b> of the balance.{run.rules && ` The limit is ${run.rules.riskPct}%, or ${usd((balance * run.rules.riskPct) / 100)}.`}</>}</p>
      {own && <div className="field"><span>Does it fit your rulebook, word for word?</span><div className="seg" role="group" aria-label="Does it fit your rulebook?"><button type="button" aria-pressed={fits === true} onClick={() => setFits(true)}>Yes</button><button type="button" aria-pressed={fits === false} onClick={() => setFits(false)}>No</button></div></div>}
      <button className="go" disabled={!side || !(size > 0) || (own && fits === null)}>{button}</button>
    </form>
  );
}

type JudgeProps = { plan: Plan; run: ReplaySpec; balance: number; price: number; trader: string; manager: string; onYes: () => void; onNo: (reason: string, riskPct: number | null) => void };
function Judge({ plan, run, balance, price, trader, manager, onYes, onNo }: JudgeProps) {
  const [why, setWhy] = useState("");
  const symbol = SYMBOLS[run.chart.symbol], stopPips = plan.stop === undefined ? null : Math.abs(price - plan.stop) / symbol.pipSize;
  const pct = plan.stop === undefined ? null : (riskOf({ symbol, lots: plan.lots, stopDistance: Math.abs(price - plan.stop), account: run.account, rates: { [symbol.id]: price } }) / balance) * 100;
  return (
    <div className="ticket">
      <p><b>{trader} wants to {plan.side} {plan.lots} lots.</b> {stopPips === null ? "There’s no stop." : `The stop is ${stopPips.toFixed(1)} pips away, so it risks ${pct!.toFixed(2)}% of the balance.`} {plan.target === undefined ? "There’s no target." : `The target is ${(Math.abs(plan.target - price) / symbol.pipSize).toFixed(1)} pips away.`}</p>
      <button className="go" onClick={onYes}>Approve</button>
      <label className="field">{manager}, why not?<input maxLength={300} value={why} onChange={(e) => setWhy(e.target.value)} placeholder="A veto needs a reason" /></label>
      <button disabled={why.trim().length < 3} onClick={() => onNo(why.trim(), pct)}>Veto</button>
    </div>
  );
}

type HoldingProps = { trade: { side: Side; lots: number; stop: number | null; target: number | null; swap: number }; run: ReplaySpec; onClose: () => void; onModify: (stop?: number, target?: number) => boolean };
function Holding({ trade, run, onClose, onModify }: HoldingProps) {
  const [stop, setStop] = useState(trade.stop?.toFixed(digitsOf(run)) ?? ""), [target, setTarget] = useState(trade.target?.toFixed(digitsOf(run)) ?? "");
  return (
    <>
      <p>You {trade.side === "buy" ? "bought" : "sold"} {trade.lots.toFixed(2)} {trade.lots === 1 ? "lot" : "lots"}.{trade.swap !== 0 && ` Swap so far: ${usd(trade.swap)}.`}</p>
      <button className={run.stops ? undefined : "go"} onClick={onClose}>Close trade</button>
      {run.rules && !run.rules.manualExit && <p className="small">Today’s rule is to let the stop or target close it. Closing by hand costs 15 points.</p>}
      {run.stops && (
        <details><summary>Move the stop or target</summary>
          <div className="three">
            <label className="field">Stop price<input inputMode="decimal" value={stop} onChange={(e) => setStop(e.target.value)} /></label>
            <label className="field">Target price<input inputMode="decimal" value={target} onChange={(e) => setTarget(e.target.value)} /></label>
          </div>
          <button onClick={() => onModify(Number(stop) || undefined, Number(target) || undefined)}>Save the change</button>
          <p className="small">Moving a stop further away costs 15 points. Moving it closer is fine.</p>
        </details>
      )}
    </>
  );
}

const CHECKS = { setup: "Followed the practice rule", risk: "Kept the risk inside the limit", stopFirst: "Had a stop from the start", stopKept: "Never loosened the stop", exit: "Let the stop or target close it" } as const;
const REASONS = { stop: "Your stop closed it.", target: "Your target closed it.", manual: "You closed it.", stop_out: "The broker closed it. There wasn’t enough money left to hold it.", end: "The chart ended." };

/** The score comes first, then the money. Wins and losses are shown the same way. */
export function ScoreCard({ trade: t, limit, name, own }: { trade: GradedTrade; limit: number; name: string | null; own?: boolean }) {
  const { score, checks } = t.graded!;
  return (
    <div className="scored" role="status">
      <p>{name ? `${name}’s last trade` : "Your last trade"}<b className="big">{score}<small> / 100</small></b></p>
      <ul className="mis">{(Object.keys(CHECKS) as (keyof typeof CHECKS)[]).map((c) => <li key={c} className={checks[c] ? "ok" : "miss"}>{c === "setup" && own ? "Fits your rulebook, by your own answer" : CHECKS[c]}<span className="sr">{checks[c] ? " (yes)" : " (no)"}</span></li>)}</ul>
      <p>{REASONS[t.reason]}{t.gapped && " Price jumped past it, so you got the next price instead."}{t.unclear && " The stop and target were both inside one candle, so we count the stop."} Result: <b>{usd(t.net)}</b></p>
      <p className="small">The same trade at the same risk: {sameRiskElsewhere(t).map((x) => `${usd(x.money)} on $${x.balance.toLocaleString("en-US")}`).join(", ")}.</p>
      {t.net > 0 && !checks.risk && <p>{t.riskPct === null
        ? "It won, but with no stop nothing limited the loss. One bad day can take the whole account."
        : `It won, but it risked ${t.riskPct.toFixed(1)}%. Do that for 100 coin-flip trades and the usual worst fall is ${usualWorstFall(t.riskPct).toFixed(0)}% of the account. At ${limit}% it’s ${usualWorstFall(limit).toFixed(0)}%.`}</p>}
      {t.net <= 0 && score === 100 && <p>A losing trade with every rule kept. That’s a good trade.</p>}
    </div>
  );
}
