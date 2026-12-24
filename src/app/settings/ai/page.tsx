import type { Metadata } from "next";
import { headers } from "next/headers";
import { PROVIDER_IDS, PROVIDERS } from "@/lib/ai/providers";
import { aiSettings } from "@/server/ai";
import { isLocalHost } from "@/server/guard";
import { SettingsForm } from "./settings-form";

export const metadata: Metadata = { title: "AI settings" };

export default async function Page() {
  const allowed = isLocalHost((await headers()).get("host"));
  const info = PROVIDER_IDS.map((id) => ({ id, name: PROVIDERS[id].name, keyPage: PROVIDERS[id].keyPage }));
  return (
    <>
      <header className="band yel">
        <div className="in">
          <h1>Choose your AI tutor</h1>
          <p>Paste a key and test it. We send one short question, and save the key only if an answer comes back.</p>
        </div>
      </header>
      <section className="band">
        <div className="in">
          {allowed ? (
            <SettingsForm info={info} initial={await aiSettings().view()} />
          ) : (
            <p>This page works only on the owner’s computer until login is built.</p>
          )}
        </div>
      </section>
    </>
  );
}
