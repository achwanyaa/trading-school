import type { Metadata } from "next";
import Link from "next/link";
import { DATES, DAYS } from "@/content/curriculum";
import { LESSON_DAYS } from "@/content/lessons";
import { courseDay, nairobiDate, nextLesson } from "@/lib/progress";
import { finishedDays } from "@/server/lesson";
import { requireUser } from "@/server/user";
import { Band, Title } from "../band";

export const metadata: Metadata = { title: "Tracker" };
const shortDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

export default async function Page() {
  const { learners, user } = await requireUser(), done = await finishedDays();
  const today = courseDay(new Date(), DATES), date = nairobiDate(new Date()), planned = LESSON_DAYS.filter((d) => d <= today).length;
  const people = learners.map((l) => { const mine = done(l.id); return { l, mine, next: nextLesson(mine, LESSON_DAYS), ahead: mine.size - planned }; });
  // Everything that's planned by now, plus whatever anyone has reached early.
  const furthest = Math.max(today, ...people.flatMap((p) => [...p.mine, p.next ?? 0])), shown = LESSON_DAYS.filter((d) => d <= furthest);
  const weeks = [...new Set(shown.map((d) => DAYS[d - 1]!.week))].reverse();
  return (
    <>
      <Title title="Who’s done what">Miss a day and it waits for you. Got more time? Go ahead. Nobody has to wait for anyone.</Title>
      <Band>
        <ul className="two">
          {people.map(({ l, next, mine, ahead }) => (
            <li key={l.id}>
              <h2>{l.name}</h2>
              <p><b>{mine.size} of {LESSON_DAYS.length}</b> lessons done. {ahead > 0 ? `${ahead} ahead of the plan.` : ahead < -1 ? `${-ahead} behind the plan.` : "Right on plan."}</p>
              <p>{next ? <>Next: {user.seats.includes(l.seat) ? <Link href={`/lesson/${next}`}>Day {next}, {DAYS[next - 1]!.title}</Link> : `Day ${next}, ${DAYS[next - 1]!.title}`}</> : "Every lesson done."}</p>
            </li>
          ))}
        </ul>
        {weeks.map((w) => (
          <table className="grid" key={w}>
            <caption>Week {w}</caption>
            <thead><tr><th scope="col">Day</th>{people.map(({ l }) => <th scope="col" key={l.id}>{l.name}</th>)}</tr></thead>
            <tbody>
              {shown.filter((d) => DAYS[d - 1]!.week === w).map((d) => (
                <tr key={d}>
                  <th scope="row"><Link href={`/lesson/${d}`}>{d}. {DAYS[d - 1]!.title}</Link><small>{shortDate(DAYS[d - 1]!.date)}</small></th>
                  {people.map(({ l, mine, next }) => (
                    <td key={l.id} className={mine.has(d) ? "yes" : DATES[d - 1]! < date ? "miss" : undefined}>{mine.has(d) ? "✓ Done" : d === next ? "Do this next" : DATES[d - 1]! < date ? "Missed" : DATES[d - 1] === date ? "Today" : "Later"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </Band>
    </>
  );
}
