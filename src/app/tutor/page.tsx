import type { Metadata } from "next";
import { DAYS } from "@/content/curriculum";
import { LESSON_DAYS, lessonFor } from "@/content/lessons";
import { PROVIDERS } from "@/lib/ai/providers";
import { aiSettings } from "@/server/ai";
import { finishedDays } from "@/server/lesson";
import { requireUser } from "@/server/user";
import { Band, Title } from "../band";
import { TutorChat } from "./tutor-chat";

export const metadata: Metadata = { title: "Teach it back" };

export default async function Page() {
  const { mine } = await requireUser();
  const [{ active }, done] = await Promise.all([aiSettings().view(), finishedDays()]);
  // The newest lesson they've finished. Before that, the first one.
  const day = Math.max(LESSON_DAYS[0]!, ...mine.flatMap((l) => [...done(l.id)]));
  return (
    <>
      <Title title="Teach it back">Day {day}: {DAYS[day - 1]!.title}. Pick a question and explain it in your own words, as if to a friend.</Title>
      <Band><TutorChat key={day} alone={mine.length === 1} day={day} questions={lessonFor(day)!.tutor.questions} tutor={active ? PROVIDERS[active].name : null} /></Band>
    </>
  );
}
