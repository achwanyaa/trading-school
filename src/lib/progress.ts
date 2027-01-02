import { DAY_OFFSET_HOURS } from "./engine/config";

const DAY_MS = 86_400_000;

export const nairobiDate = (now: Date) => new Date(now.getTime() + DAY_OFFSET_HOURS * 3_600_000).toISOString().slice(0, 10);

/** The latest day of the course that has begun in Nairobi. Before the course starts it gives 0 or less, counting up to day 1. */
export function courseDay(now: Date, dates: readonly string[]): number {
  const today = nairobiDate(now), first = dates[0]!;
  if (today < first) return (Date.parse(today) - Date.parse(first)) / DAY_MS + 1;
  return dates.findLastIndex((d) => d <= today) + 1;
}

/** Lessons before `day` that a learner hasn't finished, oldest first. They come first: nobody joins `day` while any are left. */
export const owedBefore = (day: number, done: ReadonlySet<number>, lessonDays: readonly number[]): number[] => lessonDays.filter((d) => d < day && !done.has(d));

/**
 * Finished sessions in a row, counted back from today. Pass one learner for their own streak, or all of them for the shared one.
 * Rest days are skipped. Each learner gets one free miss a week. Today can't break a streak, because it isn't over yet.
 * Lessons done ahead of their date count too.
 */
export function streak(learners: ReadonlySet<number>[], today: number, isRest: (day: number) => boolean): number {
  const freeMissUsed = learners.map(() => 0);
  let count = 0;
  for (let day = 1; day <= today; day++) {
    if (isRest(day)) continue;
    const missed = learners.flatMap((done, i) => (done.has(day) ? [] : [i]));
    if (!missed.length) count++;
    else if (day < today) {
      const week = Math.ceil(day / 7);
      if (missed.some((i) => freeMissUsed[i] === week)) count = 0;
      for (const i of missed) freeMissUsed[i] = week;
    }
  }
  const last = Math.max(0, ...learners.flatMap((done) => [...done]));
  for (let day = Math.max(today, 0) + 1; day <= last; day++) {
    if (isRest(day)) continue;
    if (!learners.every((done) => done.has(day))) break;
    count++;
  }
  return count;
}

/** The lesson a learner does next: the first one they haven't finished. Undefined once they've done them all. */
export const nextLesson = (done: ReadonlySet<number>, lessonDays: readonly number[]): number | undefined => lessonDays.find((d) => !done.has(d));
