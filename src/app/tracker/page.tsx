import type { Metadata } from "next";
import Link from "next/link";
import { DATES, DAYS } from "@/content/curriculum";
import { LESSON_DAYS } from "@/content/lessons";
import { courseDay, owedBefore } from "@/lib/progress";
import { finishedDays } from "@/server/lesson";
import { requireUser } from "@/server/user";
import { Band, Title } from "../band";

export const metadata: Metadata = { title: "Tracker" };
const shortDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });

export default async function Page() {
  const { learners, user } = await requireUser(), done = await finishedDays();
  const today = courseDay(new Date(), DATES), due = LESSON_DAYS.filter((d) => d <= today);
  const people = learners.map((l) => {
    const mine = done(l.id);
    return { l, mine, next: owedBefore(today + 1, mine, LESSON_DAYS)[0], count: due.filter((d) => mine.has(d)).length };
  });
  const weeks = [...new Set(due.map((d) => DAYS[d - 1]!.week))].reverse();
  return (
    <>
      <Title title="Who’s done what">Miss a day and it waits for you. Nobody else has to wait.</Title>
      <Band>
        <ul className="two">
          {people.map(({ l, next, count }) => (
            <li key={l.id}>
              <h2>{l.name}</h2>
              <p><b>{count} of {due.length}</b> lessons done so far.</p>
              <p>{next ? <>Next: {user.seats.includes(l.seat) ? <Link href={`/lesson/${next}`}>Day {next}, {DAYS[next - 1]!.title}</Link> : `Day ${next}, ${DAYS[next - 1]!.title}`}</> : due.length ? "All caught up." : `Day 1 is ${shortDate(DATES[0]!)}.`}</p>
            </li>
          ))}
        </ul>
        {weeks.map((w) => (
          <table className="grid" key={w}>
            <caption>Week {w}</caption>
            <thead><tr><th scope="col">Day</th>{people.map(({ l }) => <th scope="col" key={l.id}>{l.name}</th>)}</tr></thead>
            <tbody>
              {due.filter((d) => DAYS[d - 1]!.week === w).map((d) => (
                <tr key={d}>
                  <th scope="row"><Link href={`/lesson/${d}`}>{d}. {DAYS[d - 1]!.title}</Link><small>{shortDate(DAYS[d - 1]!.date)}</small></th>
                  {people.map(({ l, mine, next }) => (
                    <td key={l.id} className={mine.has(d) ? "yes" : d < today ? "miss" : undefined}>{mine.has(d) ? "✓ Done" : d === today ? "Today" : d === next ? "Do this next" : "Missed"}</td>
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
