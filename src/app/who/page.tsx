import type { Metadata } from "next";
import { usersFrom } from "@/lib/lesson/rooms";
import { requireSignIn } from "@/server/auth";
import { userNow } from "@/server/user";
import { Band, Title } from "../band";
import { Pick } from "./pick";

export const metadata: Metadata = { title: "Who’s learning?" };

export default async function Page() {
  const learners = await requireSignIn(), now = await userNow(learners);
  return (
    <>
      <Title title="Who’s learning?">One sign-in, and each of these has their own lessons, clock and place.</Title>
      <Band><Pick users={usersFrom(learners)} now={now?.room ?? null} /></Band>
    </>
  );
}
