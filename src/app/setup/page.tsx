import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Band, Title } from "@/app/band";
import { isSetUp } from "@/server/auth";
import { MIN_PASSWORD } from "@/server/fields";
import { isLocalHost } from "@/server/guard";
import { SetupForm } from "./setup-form";

export const metadata: Metadata = { title: "Set up" };

export default async function Page() {
  if (!isLocalHost((await headers()).get("host")) || (await isSetUp())) redirect("/login");
  return (
    <>
      <Title title="Set up your course">One sign-in for both of you, and a profile each for progress and scores.</Title>
      <Band><SetupForm min={MIN_PASSWORD} /></Band>
    </>
  );
}
