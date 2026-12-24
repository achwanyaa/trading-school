"use client";
import { useMemo, useState } from "react";
import { cheapestHour, hourName, spreadDay } from "@/lib/lesson/hunt";
import type { Seat, Step } from "@/lib/lesson/types";
import { SpreadBars } from "./figures";
import { type StepProps, Text } from "./steps";

export function HourHunt({ step, state, update, names }: StepProps<Extract<Step, { activity: "hour_hunt" }>>) {
  const day = useMemo(() => spreadDay(step.seed), [step.seed]), best = cheapestHour(day);
  const mine = (s: Seat) => state.hunts[step.id]?.[s] ?? { peeks: [], lock: null };
  const open = state.here.every((s) => mine(s).lock !== null), next = state.here.find((s) => mine(s).lock === null);
  /** Peeks stay covered until the right person says they're at the screen. */
  const [looking, setLooking] = useState<Seat | null>(null), [choice, setChoice] = useState<number | null>(null);
  const set = (s: Seat, x: { peeks: number[]; lock: number | null }) => update((st) => ({ ...st, hunts: { ...st.hunts, [step.id]: { ...st.hunts[step.id], [s]: x } } }));

  if (open) return (
    <>
      <p>The cheapest hour was <b>{hourName(best)}</b>, at {day[best]} pips. The dearest was <b>{hourName(day.indexOf(Math.max(...day)))}</b>, at {Math.max(...day)}.</p>
      <SpreadBars day={day} marked={state.here.map((s) => ({ hour: mine(s).lock!, name: names[s] }))} />
      <ul>{state.here.map((s) => {
        const h = mine(s).lock!, over = day[h]! - day[best]!;
        return <li key={s}><b>{names[s]}</b> picked {hourName(h)}, at {day[h]} pips. {over === 0 ? "That’s the cheapest one." : `Each 0.10 lot trade there costs ${Math.round(over * 100)} cents more than at the cheapest hour.`}</li>;
      })}</ul>
      <p className="small">One simulated day, in Nairobi time. Real days vary, and so do brokers.</p>
    </>
  );
  const me = mine(next!), left = step.probes - me.peeks.length, picked = choice;
  return (
    <>
      <Text lines={step.intro} />
      {state.here.length > 1 && looking !== next ? (
        <div className="row"><p><b>{names[next!]}’s turn.</b> The other one looks away.</p><button className="go" onClick={() => { setLooking(next!); setChoice(null); }}>I’m {names[next!]}</button></div>
      ) : (
        <>
          <p role="status">{names[next!]}: <b>{left > 0 ? `${left} ${left === 1 ? "peek" : "peeks"} left. Tap an hour to see its spread.` : "No peeks left. Tap the hour you think is cheapest, then lock it in."}</b></p>
          <div className="hours">
            {day.map((spread, h) => {
              const seen = me.peeks.includes(h);
              return <button key={h} aria-pressed={picked === h} onClick={() => { setChoice(h); if (!seen && left > 0) set(next!, { ...me, peeks: [...me.peeks, h] }); }}>{hourName(h)}<b>{seen ? `${spread} pips` : "?"}</b></button>;
            })}
          </div>
          <button className="go" disabled={picked === null} onClick={() => { set(next!, { ...me, lock: picked }); setLooking(null); setChoice(null); }}>{picked === null ? "Choose an hour" : `Lock in ${hourName(picked)}`}</button>
        </>
      )}
    </>
  );
}
