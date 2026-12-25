import { DAY_OFFSET_HOURS } from "./engine/config";

const DAY_MS = 86_400_000;

/** Which day of the course it is in Nairobi. Day 1 is `start`; earlier dates give 0 or less. */
export function courseDay(now: Date, start: string): number {
  return Math.floor((now.getTime() + DAY_OFFSET_HOURS * 3_600_000) / DAY_MS) - Date.parse(start) / DAY_MS + 1;
}

/**
 * Finished sessions in a row, counted back from today. Pass one learner for their own streak, or all of them for the shared one.
 * Rest days are skipped. Each learner gets one free miss a week. Today can't break a streak, because it isn't over yet.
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
  return count;
}
