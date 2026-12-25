import { DATES } from "@/content/curriculum";
import { courseDay } from "../progress";

export type Access = { open: true; trial: boolean } | { open: false; why: string };

/** Tomorrow's lesson never opens early. Before the course starts, any written lesson can be tried, and nothing from it counts. */
export function lessonAccess(day: number, now: Date): Access {
  const today = courseDay(now, DATES);
  if (today < 1) return { open: true, trial: true };
  if (day > today) return { open: false, why: "This lesson isn’t open yet. It unlocks on its own day." };
  return { open: true, trial: false };
}
