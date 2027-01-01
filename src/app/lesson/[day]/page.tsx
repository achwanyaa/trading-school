import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DAYS } from "@/content/curriculum";
import { LESSON_DAYS, lessonFor } from "@/content/lessons";
import { PROVIDERS } from "@/lib/ai/providers";
import { lessonAccess } from "@/lib/lesson/access";
import { aiSettings } from "@/server/ai";
import { requireUser } from "@/server/user";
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
  const { learners, user: { room } } = await requireUser();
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
  const { active } = await aiSettings().view(), after = LESSON_DAYS.find((d) => d > info.day);
  const next = after ? { day: after, opens: lessonAccess(after, new Date()).open ? null : new Date(DAYS[after - 1]!.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }) } : null;
  return (
    <Player
      key={room} room={room}
      lesson={lesson} title={info.title} cover={info.cover} cliffhanger={info.cliffhanger} trial={access.trial} next={next}
      names={Object.fromEntries(learners.map((l) => [l.seat, l.name])) as Names} tutor={active ? PROVIDERS[active].name : null}
    />
  );
}
