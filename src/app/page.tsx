import Link from "next/link";
import { DATES, DAYS, isRestDay, START } from "@/content/curriculum";
import { LESSON_DAYS } from "@/content/lessons";
import { courseDay, nairobiDate, owedBefore, streak } from "@/lib/progress";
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
  const next = DAYS[Math.max(today, 1) - 1]!;
  const upcoming = DAYS.find((d) => d.day > today && LESSON_DAYS.includes(d.day)), lessonToday = next.date === nairobiDate(new Date());
  /** Who still has earlier lessons to do. They do those, oldest first. Only this user's: one user never waits for another. */
  const behind = mine.map((l) => ({ l, owed: owedBefore(today + (lessonToday ? 0 : 1), finished(l), LESSON_DAYS) })).filter((x) => x.owed.length);
  return (
    <>
      <Title title={next.title}>
        {today < 1 ? `Day 1 is ${dateText(START)}. ${plural(1 - today, "day")} to go.` : `Day ${next.day} of ${DAYS.length}, ${dateText(next.date)}.`}
      </Title>
      <Band>
        <ul className="two">
          {mine.map((l) => {
            const done = finished(l), score = scores.data!.find((s) => s.learner_id === l.id);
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
        {mine.length > 1 && <p>Shared streak: <b>{plural(streak(mine.map(finished), today, isRestDay), "session")}</b>. It grows only when you {mine.length === 2 ? "both" : "all"} finish.</p>}
        {behind.length > 0 && (
          <>
            <h2 className="after">Catch up first</h2>
            <p>A missed day comes before the next lesson.</p>
            <ul className="todo">{behind.map(({ l, owed }) => <li key={l.id}><b>{l.name}</b> has {plural(owed.length, "lesson")} to do. Start with <Link href={`/lesson/${owed[0]}`}>Day {owed[0]}: {DAYS[owed[0]! - 1]!.title}</Link>.</li>)}</ul>
          </>
        )}
        {today < 1 ? (
          <>
            <h2 className="after">Try a lesson before the course starts</h2>
            <p>A trial run is the full lesson, but nothing in it counts towards your scores.</p>
            <div className="row">{LESSON_DAYS.slice(0, 6).map((d) => <Link key={d} className="btn" href={`/lesson/${d}`}>Day {d}: {DAYS[d - 1]!.title}</Link>)}</div>
          </>
        ) : (
          <>
            {!lessonToday && today < DAYS.length ? <p className="after">No new lesson today.{upcoming && ` Day ${upcoming.day} is ${dateText(upcoming.date)}.`}</p>
              : today === DAYS.length && !lessonToday ? <p className="after">The course is finished. Every lesson stays open.</p>
              : isRestDay(today) && !LESSON_DAYS.includes(today) ? <p className="after">Today is a rest day. Your streak is safe.</p>
              : !LESSON_DAYS.includes(today) ? <p className="after">Today’s lesson isn’t written yet.</p>
              : <><h2 className="after">Today’s lesson</h2><Link className="btn go" href={`/lesson/${today}`}>{mine.every((l) => finished(l).has(today)) ? "Look back at" : "Open"} Day {today}</Link></>}
          </>
        )}
      </Band>
    </>
  );
}
