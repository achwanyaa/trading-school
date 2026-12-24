import type { Metadata } from "next";
import { headers } from "next/headers";
import { QUESTIONS } from "@/content/day-001-tutor";
import { PROVIDERS } from "@/lib/ai/providers";
import { aiSettings } from "@/server/ai";
import { isLocalHost } from "@/server/guard";
import { TutorChat } from "./tutor-chat";

export const metadata: Metadata = { title: "Teach it back" };

export default async function Page() {
  const allowed = isLocalHost((await headers()).get("host"));
  const { active } = allowed ? await aiSettings().view() : { active: null };
  return (
    <>
      <header className="band yel">
        <div className="in">
          <h1>Teach it back</h1>
          <p>Monday’s lesson: what happens when you press Buy. Pick a question and explain it in your own words, as if to a friend.</p>
        </div>
      </header>
      <section className="band">
        <div className="in">
          <TutorChat questions={[...QUESTIONS]} tutor={active ? PROVIDERS[active].name : null} />
        </div>
      </section>
    </>
  );
}
