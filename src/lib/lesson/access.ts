import { DATES } from "@/content/curriculum";
import { courseDay } from "../progress";

/**
 * Before the course starts, any written lesson can be tried, and nothing from it counts.
 * After that the dates are only a plan: a lesson opens as soon as the ones before it are done (see `owedBefore`).
 */
export const isTrial = (now: Date): boolean => courseDay(now, DATES) < 1;
