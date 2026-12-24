import Link from "next/link";
import { DAYS, isRestDay, START } from "@/content/curriculum";
import { LESSON_DAYS } from "@/content/lessons";
import { courseDay, streak } from "@/lib/progress";
import { type Learner, requireSignIn } from "@/server/auth";
import { userClient } from "@/server/supabase";
import { Band, Title } from "./band";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const dateText = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

export default async function Home() {
  const learners = await requireSignIn();
  const db = await userClient();
  const [sessions, scores] = await Promise.all([
    db.from("sessions").select("learner_id,day,finished_at"),
    db.from("trade_scores").select("learner_id,average,trades"),
  ]);
  const error = sessions.error ?? scores.error;
  if (error) throw new Error(`Couldn't read progress: ${error.message}`);
  const finished = (l: Learner) => new Set<number>(sessions.data!.filter((s) => s.learner_id === l.id && s.finished_at).map((s) => s.day));

  const today = Math.min(courseDay(new Date(), START), DAYS.length);
  const next = DAYS[Math.max(today, 1) - 1]!;
  const missed = LESSON_DAYS.filter((d) => d < today && learners.some((l) => !finished(l).has(d)));
  return (
    <>
      <Title title={next.title}>
        {today < 1 ? `Day 1 is ${dateText(START)}. ${plural(1 - today, "day")} to go.` : `Day ${next.day} of ${DAYS.length}, ${dateText(next.date)}.`}
      </Title>
      <Band>
        <ul className="two">
          {learners.map((l) => {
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
        <p>Shared streak: <b>{plural(streak(learners.map(finished), today, isRestDay), "session")}</b>. It grows only when you both finish.</p>
        {today < 1 ? (
          <>
            <h2 className="after">Try a lesson before the course starts</h2>
            <p>A trial run is the full lesson, but nothing in it counts towards your scores.</p>
            <div className="row">{LESSON_DAYS.map((d) => <Link key={d} className="btn" href={`/lesson/${d}`}>Day {d}: {DAYS[d - 1]!.title}</Link>)}</div>
          </>
        ) : (
          <>
            {isRestDay(today) ? <p className="after">Today is a rest day. Your streak is safe.</p>
              : !LESSON_DAYS.includes(today) ? <p className="after">Today’s lesson isn’t written yet.</p>
              : <p className="after"><Link className="btn go" href={`/lesson/${today}`}>{learners.every((l) => finished(l).has(today)) ? "Look back at today’s lesson" : "Open today’s lesson"}</Link></p>}
            {missed.length > 0 && <><h2 className="after">Catch up</h2><div className="row">{missed.map((d) => <Link key={d} className="btn" href={`/lesson/${d}`}>Day {d}: {DAYS[d - 1]!.title}</Link>)}</div></>}
          </>
        )}
      </Band>
    </>
  );
}
