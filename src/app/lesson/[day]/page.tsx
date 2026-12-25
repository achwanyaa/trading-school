import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DAYS } from "@/content/curriculum";
import { lessonFor } from "@/content/lessons";
import { PROVIDERS } from "@/lib/ai/providers";
import { lessonAccess } from "@/lib/lesson/access";
import { aiSettings } from "@/server/ai";
import { requireSignIn } from "@/server/auth";
import { Band, Title } from "../../band";
import { Player } from "./player";
import type { Names } from "./steps";

type Props = { params: Promise<{ day: string }> };
const dayOf = async ({ params }: Props) => {
  const { day } = await params;
  return /^\d{1,3}$/.test(day) ? DAYS[Number(day) - 1] : undefined;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await dayOf(props))?.title ?? "Lesson" };
}

export default async function Page(props: Props) {
  const learners = await requireSignIn();
  const info = await dayOf(props);
  if (!info) notFound();
  const lesson = lessonFor(info.day), access = lessonAccess(info.day, new Date());
  if (!lesson || !access.open) return (
    <>
      <Title title={info.title}>Day {info.day}. {info.cover}.</Title>
      <Band>
        <p>{lesson && !access.open ? access.why : "This lesson isn’t written yet."}</p>
        <Link className="btn go" href="/">Back home</Link>
      </Band>
    </>
  );
  const { active } = await aiSettings().view();
  return (
    <Player
      lesson={lesson} title={info.title} cover={info.cover} cliffhanger={info.cliffhanger} trial={access.trial}
      names={Object.fromEntries(learners.map((l) => [l.seat, l.name])) as Names} tutor={active ? PROVIDERS[active].name : null}
    />
  );
}
