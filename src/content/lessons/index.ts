import { type Lesson, type Question, stepsIn } from "@/lib/lesson/types";
import { day001 } from "./day-001";
import { day002 } from "./day-002";
import { day003 } from "./day-003";

/** One file per day. The player is the same for all of them. */
const LESSONS: Record<number, Lesson> = { 1: day001, 2: day002, 3: day003 };

export const LESSON_DAYS = Object.keys(LESSONS).map(Number);
export const lessonFor = (day: number): Lesson | undefined => LESSONS[day];

const QUESTIONS = new Map<string, Question>();
for (const lesson of Object.values(LESSONS)) for (const s of stepsIn(lesson)) if (s.activity === "quiz") for (const q of s.questions) QUESTIONS.set(q.id, q);
export const questionById = (id: string) => QUESTIONS.get(id);
