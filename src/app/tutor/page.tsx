import type { Metadata } from "next";
import { DATES, DAYS } from "@/content/curriculum";
import { LESSON_DAYS, lessonFor } from "@/content/lessons";
import { PROVIDERS } from "@/lib/ai/providers";
import { courseDay } from "@/lib/progress";
import { aiSettings } from "@/server/ai";
import { requireUser } from "@/server/user";
import { Band, Title } from "../band";
import { TutorChat } from "./tutor-chat";

export const metadata: Metadata = { title: "Teach it back" };

export default async function Page() {
  const { mine } = await requireUser();
  const { active } = await aiSettings().view();
  const today = courseDay(new Date(), DATES);
  // The newest lesson that has opened. Before the course starts, the first one.
  const day = LESSON_DAYS.filter((d) => d <= today).at(-1) ?? LESSON_DAYS[0]!;
  return (
    <>
      <Title title="Teach it back">Day {day}: {DAYS[day - 1]!.title}. Pick a question and explain it in your own words, as if to a friend.</Title>
      <Band><TutorChat key={day} alone={mine.length === 1} day={day} questions={lessonFor(day)!.tutor.questions} tutor={active ? PROVIDERS[active].name : null} /></Band>
    </>
  );
}
