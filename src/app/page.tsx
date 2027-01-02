import Link from "next/link";
import { DATES, DAYS, isRestDay, START } from "@/content/curriculum";
import { LESSON_DAYS } from "@/content/lessons";
import { courseDay, nextLesson, owedBefore, streak } from "@/lib/progress";
import type { Learner } from "@/server/auth";
import { userClient } from "@/server/supabase";
import { requireUser } from "@/server/user";
import { Band, Title } from "./band";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const dateText = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

export default async function Home() {
  const { mine } = await requireUser();
  const db = await userClient();
  const [sessions, scores] = await Promise.all([
    db.from("sessions").select("learner_id,day,finished_at"),
    db.from("trade_scores").select("learner_id,average,trades"),
  ]);
  const error = sessions.error ?? scores.error;
  if (error) throw new Error(`Couldn't read progress: ${error.message}`);
  const finished = (l: Learner) => new Set<number>(sessions.data!.filter((s) => s.learner_id === l.id && s.finished_at).map((s) => s.day));

  const today = Math.min(courseDay(new Date(), DATES), DAYS.length);
  const people = mine.map((l) => { const done = finished(l); return { l, done, next: nextLesson(done, LESSON_DAYS) }; });
  /** The lesson to do next. If these learners are on different days, it's the earliest one. */
  const next = people.flatMap((p) => p.next ?? []).sort((a, b) => a - b)[0], together = people.every((p) => p.next === next), info = DAYS[(next ?? DAYS.length) - 1]!;
  const behind = next ? owedBefore(today, new Set(LESSON_DAYS.filter((d) => d < next)), LESSON_DAYS).length : 0, last = Math.max(0, ...people.flatMap((p) => [...p.done]));
  return (
    <>
      <Title title={next ? info.title : "You’ve done every lesson"}>
        {today < 1 ? `Day 1 is ${dateText(START)}. ${plural(1 - today, "day")} to go.` : next ? `Day ${next} of ${DAYS.length}. Planned for ${dateText(info.date)}.` : "All of them stay open, so you can look back whenever you like."}
      </Title>
      <Band>
        <ul className="two">
          {people.map(({ l, done }) => {
            const score = scores.data!.find((s) => s.learner_id === l.id);
            return (
              <li key={l.id}>
                <h2>{l.name}</h2>
                <dl className="stats">
                  <div><dt>Decision score</dt><dd>{score ? <>{score.average}<small> / 100</small></> : <small>No trades yet</small>}</dd></div>
                  <div><dt>Sessions finished</dt><dd>{done.size}</dd></div>
                  <div><dt>Streak</dt><dd>{streak([done], today, isRestDay)}</dd></div>
                </dl>
                <p>{l.trophy ? <>Locked for now: <b>{l.trophy}</b></> : <Link href="/profiles">Choose what to buy first</Link>}</p>
              </li>
            );
          })}
        </ul>
        {mine.length > 1 && <p>Shared streak: <b>{plural(streak(people.map((p) => p.done), today, isRestDay), "session")}</b>. It grows only when you {mine.length === 2 ? "both" : "all"} finish.</p>}
        {today < 1 ? (
          <>
            <h2 className="after">Try a lesson before the course starts</h2>
            <p>A trial run is the full lesson, but nothing in it counts towards your scores.</p>
            <div className="row">{LESSON_DAYS.slice(0, 6).map((d) => <Link key={d} className="btn" href={`/lesson/${d}`}>Day {d}: {DAYS[d - 1]!.title}</Link>)}</div>
          </>
        ) : (
          <>
            {next && together && (
              <>
                <h2 className="after">Your next lesson</h2>
                <p>{next > today ? "You’re ahead of the plan. Carry on now, or wait for the day. Both are fine." : behind ? `You’re ${plural(behind, "lesson")} behind the plan. They wait for you, so take them in order.` : "Finish it and the next one opens straight away."}</p>
              </>
            )}
            {next && !together && (
              <>
                <h2 className="after">You’re on different days</h2>
                <p>Whoever is behind does theirs first. Then you can go on together.</p>
                <ul className="todo">{people.map((p) => <li key={p.l.id}><b>{p.l.name}</b>: {p.next ? <Link href={`/lesson/${p.next}`}>Day {p.next}, {DAYS[p.next - 1]!.title}</Link> : "every lesson done"}.</li>)}</ul>
              </>
            )}
            <div className="row after">
              {next && <Link className="btn go" href={`/lesson/${next}`}>Open Day {next}</Link>}
              {last > 0 && <Link className="btn" href={`/lesson/${last}`}>Look back at Day {last}</Link>}
            </div>
          </>
        )}
      </Band>
    </>
  );
}
