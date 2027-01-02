"use client";
import { useMemo, useState } from "react";
import { dayOfQuestion, markPaper } from "@/lib/lesson/exam";
import { labOf, labStart, runContest } from "@/lib/lesson/labs";
import { judgeLevel, levelsChart } from "@/lib/lesson/levels";
import { roundCount, roundKey, roundOf } from "@/lib/lesson/rounds";
import { turnOf, turnsOf } from "@/lib/lesson/share";
import type { Each } from "@/lib/lesson/state";
import type { ChartArt, Seat, Step } from "@/lib/lesson/types";
import { shape } from "@/lib/market/shape";
import { Curves } from "./curves";
import { useReveal } from "./openers";
import { PriceChart } from "./price-chart";
import { allPicked, Commit, type StepProps, Tabs, Text } from "./steps";

type StepOf<A> = Extract<Step, { activity: A }>;
const PIP = 0.0001;
const list = (names: string[]) => new Intl.ListFormat("en-GB").format(names);

/** A chart drawn to show an idea. */
export function Art({ art }: { art: ChartArt }) {
  const candles = useMemo(() => shape({ points: art.points, perLeg: art.perLeg ?? 10, noise: art.noise ?? 1.4, seed: art.seed }), [art]);
  const lines = useMemo(() => (art.lines ?? []).map((l) => ({ price: 1.1 + l.at * PIP, name: l.name, look: l.look })), [art]);
  return <div className="panel"><PriceChart candles={candles} at={candles.length - 1} view="candles" whole hideTime lines={lines} marks={art.marks?.map((m) => ({ ...m }))} label={art.caption} /><p className="small">{art.caption} Simulated prices.</p></div>;
}

export function Rounds({ step, state, update, names }: StepProps<StepOf<"rounds">>) {
  const total = roundCount(step.set), place = state.drills[step.id]?.n ?? 0, n = Math.min(place, total - 1), round = useMemo(() => roundOf(step.set, n), [step, n]);
  if (place >= total) {
    const scores = state.here.map((s) => { const mine = turnsOf(state.here, step.id, total, s); return { s, of: mine.length, n: mine.filter((i) => state.picks[roundKey(step.id, i)]?.[s] === roundOf(step.set, i).answer).length }; });
    const share = (x: { n: number; of: number }) => (x.of ? x.n / x.of : 0), top = Math.max(...scores.map(share)), best = scores.filter((x) => share(x) === top);
    const model = Array.from({ length: total }, (_, i) => roundOf(step.set, i)).filter((r) => r.model !== undefined && r.model === r.answer).length, hasModel = roundOf(step.set, 0).model !== undefined;
    return (
      <>
        <div className="nums" role="status">{scores.map((x) => <div key={x.s}>{names[x.s]}<b>{x.n} / {x.of}</b></div>)}{hasModel && <div>The model<b>{model} / {total}</b></div>}</div>
        {state.here.length > 1 && <p className="after"><b>{best.length === 1 ? `${names[best[0]!.s]} wins this one.` : `${list(best.map((x) => names[x.s]))} are level.`}</b></p>}
        {step.after && <Text lines={step.after} />}
      </>
    );
  }
  // Only the person whose turn it is answers, so there's nothing to copy.
  const turn = turnOf(state.here, step.id, n), solo = { ...state, here: [turn] };
  return (
    <>
      {n === 0 && !allPicked(solo, roundKey(step.id, 0)) && <><Text lines={step.intro} />{state.here.length > 1 && <p>You take turns, so every question is for one of you. The other can only watch until it’s answered.</p>}</>}
      <p className="tag">{state.here.length > 1 && `${names[turn]}’s turn. `}{n + 1} of {total}</p>
      <OneRound key={n} round={round} id={roundKey(step.id, n)} {...{ state: solo, update, names }} last={n === total - 1} onNext={() => update((s) => ({ ...s, drills: { ...s.drills, [step.id]: { n: n + 1, right: 0, choice: null } } }))} />
    </>
  );
}

function OneRound({ round, id, last, onNext, ...p }: { round: ReturnType<typeof roundOf>; id: string; last: boolean; onNext: () => void } & Omit<StepProps, "step">) {
  const open = allPicked(p.state, id), c = round.chart, end = c ? c.candles.length - 1 : 0, r = useReveal(open, c?.stopAt ?? 0, end, 60);
  const lines = useMemo(() => (c?.line ? [{ price: c.line.price, name: c.line.name, look: "waiting" as const }] : []), [c]);
  return (
    <>
      <p className="ask-q">{round.q}</p>
      {round.code && <pre className="code">{round.code}</pre>}
      {c && <PriceChart candles={c.candles} at={r.at} view="candles" whole hideTime lines={lines} marks={c.marks?.map((m) => ({ at: m.at, side: "sell", text: m.text }))} label="A simulated price chart" />}
      {c && <p className="small">Simulated prices.</p>}
      {round.curves && <Curves lines={round.curves.lines} unit={round.curves.unit} label="A simulated record" />}
      <Commit id={id} options={round.options} right={round.answer} {...p} />
      {open && <div role="status"><p><b>{round.options[round.answer]}.</b> {round.why}</p></div>}
      <div className="row">{r.button}{open && <button className={r.over || !c ? "go" : undefined} onClick={onNext}>{last ? "See the scores" : "Next one"}</button>}</div>
    </>
  );
}

export function LabStep({ step, state, update }: StepProps<StepOf<"lab">>) {
  const lab = labOf(step.lab), v = { ...labStart(step.lab, step.start), ...state.labs[step.id] }, key = JSON.stringify(v), result = useMemo(() => lab.run(JSON.parse(key)), [lab, key]);
  return (
    <>
      <Text lines={step.intro} />
      <div className="sim">
        <div className="ctl">{lab.inputs.map((i) => <label className="field" key={i.key}><span>{i.label}: <b>{i.unit === "$" ? `$${v[i.key]}` : `${v[i.key]}${i.unit}`}</b></span><input type="range" min={i.min} max={i.max} step={i.step} value={v[i.key]} onChange={(e) => { const n = Number(e.target.value); update((s) => ({ ...s, labs: { ...s.labs, [step.id]: { ...labStart(step.lab, step.start), ...s.labs[step.id], [i.key]: n } } })); }} /></label>)}</div>
        <div>
          <div className="nums" aria-live="polite">{result.stats.map(([name, value, note]) => <div key={name}>{name}<b>{value}</b>{note}</div>)}</div>
          <p className="after"><b>{result.say}</b></p>
        </div>
      </div>
      {result.curves && <div className="panel after"><Curves lines={result.curves.lines} unit={result.curves.unit} from={result.curves.from} to={result.curves.to} label={step.title ?? "Result"} /></div>}
      {step.after && <Text lines={step.after} />}
    </>
  );
}

export function Contest({ step, ...p }: StepProps<StepOf<"contest">>) {
  const { contest } = step, open = allPicked(p.state, step.id), runs = useMemo(() => runContest(contest), [contest]), money = (n: number) => `$${n.toFixed(2)}`;
  const chosen = p.state.here.map((s) => contest.options[p.state.picks[step.id]?.[s] ?? -1]?.name ?? ""), order = [...runs].sort((a, b) => b.end - a.end);
  return (
    <>
      <Text lines={step.intro} />
      <table className="grid"><thead><tr><th scope="col">Choice</th><th scope="col">What it is</th></tr></thead><tbody>{contest.options.map((o) => <tr key={o.name}><th scope="row">{o.name}</th><td>{o.detail}</td></tr>)}</tbody></table>
      <p className="ask-q">{contest.q}</p>
      <Commit id={step.id} options={contest.options.map((o) => o.name)} {...p} />
      {open && (
        <div role="status">
          <div className="panel"><Curves lines={runs.map((r) => ({ name: r.name, points: r.line }))} strong={chosen} unit="$" from="$100" to={`Trade ${contest.trades}`} label="Every choice, on the same luck" /></div>
          <table className="grid after"><caption>How each one ended</caption><thead><tr><th scope="col">Choice</th><th scope="col">Balance</th><th scope="col">Worst fall</th><th scope="col">Picked by</th></tr></thead>
            <tbody>{order.map((r) => <tr key={r.name}><th scope="row">{r.name}</th><td>{money(r.end)}</td><td>{r.fall.toFixed(0)}%</td><td>{list(p.state.here.filter((_, i) => chosen[i] === r.name).map((s) => p.names[s])) || "Nobody"}</td></tr>)}</tbody></table>
          <Text lines={step.after} />
        </div>
      )}
    </>
  );
}

const SAID = { held: "held", broke: "broke", untouched: "never got tested" } as const;
export function Levels({ step, state, update, names }: StepProps<StepOf<"levels">>) {
  const { candles, stopAt } = useMemo(() => levelsChart(step.seed), [step.seed]), mine = (s: Seat) => state.levels[step.id]?.[s] ?? { marks: [], locked: false };
  const open = state.here.every((s) => mine(s).locked), r = useReveal(open, stopAt, candles.length - 1, 70), next = state.here.find((s) => !mine(s).locked);
  const [seenBy, setSeenBy] = useState<Seat | null>(null), seen = candles.slice(0, stopAt + 1), low = Math.min(...seen.map((k) => k.bid.l)), high = Math.max(...seen.map((k) => k.bid.h));
  const [at, setAt] = useState((low + high) / 2), turn = !open && next && (state.here.length === 1 || seenBy === next) ? next : null;
  const set = (s: Seat, x: { marks: number[]; locked: boolean }) => update((st) => ({ ...st, levels: { ...st.levels, [step.id]: { ...st.levels[step.id], [s]: x } } }));
  const lines = open ? state.here.flatMap((s) => mine(s).marks.map((price, i) => ({ price, name: `${names[s]} ${i + 1}`, look: "target" as const }))) : turn ? [...mine(turn).marks.map((price, i) => ({ price, name: `Level ${i + 1}`, look: "target" as const })), ...(mine(turn).marks.length < step.count ? [{ price: at, name: "Here?", look: "waiting" as const }] : [])] : [];
  return (
    <>
      <Text lines={step.intro} />
      <PriceChart candles={candles} at={r.at} view="candles" whole hideTime lines={lines} label="A simulated chart to mark levels on" />
      <p className="small">Simulated prices.</p>
      {open ? (
        <>
          <div className="row">{r.button}</div>
          {r.over && <div role="status"><ul>{state.here.map((s) => { const said = mine(s).marks.map((m) => judgeLevel(candles, stopAt, m)); return <li key={s}><b>{names[s]}: {said.filter((x) => x === "held").length} of {said.length} held.</b> {said.map((x, i) => `Level ${i + 1} ${SAID[x]}.`).join(" ")}</li>; })}</ul><p>Held means price came to the level and moved 10 pips away before closing 5 pips past it.</p></div>}
        </>
      ) : !turn ? (
        <div className="row"><p><b>{names[next!]}’s turn.</b> Everyone else looks away.</p><button className="go" onClick={() => { setAt((low + high) / 2); setSeenBy(next!); }}>I’m {names[next!]}</button></div>
      ) : (
        <div className="ticket">
          <p role="status"><b>{names[turn]}:</b> {mine(turn).marks.length} of {step.count} levels marked.</p>
          {mine(turn).marks.length < step.count && <label className="field"><span>Slide the line to a level: <b>{at.toFixed(4)}</b></span><input type="range" min={low - 0.0008} max={high + 0.0008} step={0.00005} value={at} onChange={(e) => setAt(Number(e.target.value))} /></label>}
          <div className="row">
            {mine(turn).marks.length < step.count && <button className="go" onClick={() => set(turn, { marks: [...mine(turn).marks, Number(at.toFixed(5))], locked: false })}>Mark this level</button>}
            {mine(turn).marks.length > 0 && <button onClick={() => set(turn, { marks: mine(turn).marks.slice(0, -1), locked: false })}>Undo the last one</button>}
            {mine(turn).marks.length === step.count && <button className="go" onClick={() => { set(turn, { ...mine(turn), locked: true }); setSeenBy(null); }}>Lock them in</button>}
          </div>
        </div>
      )}
    </>
  );
}

export function Checklist({ step, state, update }: StepProps<StepOf<"checklist">>) {
  const done = state.ticks[step.id] ?? [], flip = (i: number) => update((s) => { const was = s.ticks[step.id] ?? []; return { ...s, ticks: { ...s.ticks, [step.id]: was.includes(i) ? was.filter((x) => x !== i) : [...was, i] } }; });
  return (
    <>
      <Text lines={step.intro} />
      <div className="who list">{step.items.map((t, i) => <label key={t}><input type="checkbox" checked={done.includes(i)} onChange={() => flip(i)} /> <span>{t}</span></label>)}</div>
      <p className="small" role="status">{done.length} of {step.items.length} ticked. The app can’t check these, so tick only what you’ve really done.</p>
    </>
  );
}

export type Written = Record<string, Each<{ prompt: string; body: string }[]>>;
export function LookBack({ step, state, names, written }: StepProps<StepOf<"look_back">> & { written: Written }) {
  const day = dayOfQuestion(step.of);
  return (
    <>
      <p>{step.intro}</p>
      <Tabs here={state.here} names={names}>{(s) => { const mine = written[step.of]?.[s] ?? []; return mine.length ? mine.map((e) => <div className="wrote" key={e.prompt}><b>{e.prompt}</b><p>{e.body}</p></div>) : <p>{names[s]} has nothing saved from Day {day}. Say it out loud from memory instead, and write it down in today’s journal.</p>; }}</Tabs>
    </>
  );
}

export function Exam({ step, state, update, names }: StepProps<StepOf<"exam">>) {
  return (
    <>
      <Text lines={step.intro} />
      <p><b>{step.count} questions. The pass mark is {step.pass}%.</b> Nothing is marked until you hand it in, and you can change an answer before then.{step.record && ` The app also checks your latest ${step.record.trades} replay trades since Day ${step.record.from}. At least ${step.record.kept}% must have kept every rule.`}</p>
      <Tabs here={state.here} names={names} done={(s) => state.exams[step.id]?.[s]?.handed ?? false}>
        {(seat) => {
          const paper = state.exams[step.id]?.[seat], set = (f: (p: NonNullable<typeof paper>) => NonNullable<typeof paper>) => update((s) => ({ ...s, exams: { ...s.exams, [step.id]: { ...s.exams[step.id], [seat]: f(s.exams[step.id]?.[seat] ?? { seed: 1 + Math.floor(Math.random() * 90_000), answers: {}, handed: false, signed: [] }) } } }));
          if (!paper) return <button className="go after" onClick={() => set((p) => p)}>Start {names[seat]}’s paper</button>;
          const { questions, right, pct, quiz: passed } = markPaper(step, seat, paper), left = questions.filter((q) => paper.answers[q.id] === undefined).length, wrong = questions.filter((q) => paper.answers[q.id] !== q.answer);
          return (
            <>
              {paper.handed && <div role="status" className="after"><p className="huge">{pct}%</p><p><b>{passed ? "Paper passed." : "Not passed yet."}</b> {right} of {questions.length} right.{!passed && ` Finish today, then go back over ${list([...new Set(wrong.map((q) => dayOfQuestion(q.id)))].sort((a, b) => a - b).map((d) => `Day ${d}`))} and take it again.`}</p></div>}
              {questions.map((q, n) => (
                <div className="q" key={q.id}>
                  <b>{n + 1}. {q.q}</b>
                  <div className="o">{q.options.map((o, i) => <button key={o} disabled={paper.handed} aria-pressed={paper.answers[q.id] === i} className={!paper.handed ? undefined : i === q.answer ? "ok" : i === paper.answers[q.id] ? "no" : undefined} onClick={() => set((p) => ({ ...p, answers: { ...p.answers, [q.id]: i } }))}>{o}</button>)}</div>
                  {paper.handed && <p>{q.why} <span className="small">From Day {dayOfQuestion(q.id)}.</span></p>}
                </div>
              ))}
              {step.signs.length > 0 && <fieldset className="who list"><legend><b>{names[seat]} signs for this</b></legend>{step.signs.map((t, i) => <label key={t}><input type="checkbox" checked={paper.signed.includes(i)} onChange={() => set((p) => ({ ...p, signed: p.signed.includes(i) ? p.signed.filter((x) => x !== i) : [...p.signed, i] }))} /> <span>{t}</span></label>)}<p className="small">The app can’t check these. They count towards passing, so tick only what’s true.</p></fieldset>}
              {!paper.handed && <button className="go" disabled={left > 0} onClick={() => set((p) => ({ ...p, handed: true }))}>{left ? `${left} still to answer` : "Hand it in"}</button>}
            </>
          );
        }}
      </Tabs>
    </>
  );
}
