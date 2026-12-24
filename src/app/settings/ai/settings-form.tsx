"use client";
import { type FormEvent, useState } from "react";
import type { ProviderId } from "@/lib/ai/providers";
import type { ProviderStatus, PublicSettings } from "@/lib/ai/store";
import { postJson } from "../../post";

type Info = { id: ProviderId; name: string; keyPage: string };
type Tested = { reply: string; ms: number; settings: PublicSettings };

export function SettingsForm({ info, initial }: { info: Info[]; initial: PublicSettings }) {
  const [settings, setSettings] = useState(initial);
  return (
    <>
      <p>Keys are encrypted and stay on this computer’s server. After saving, this page only ever shows the last four characters. Each test and each tutor answer uses a little of your credit.</p>
      <ul className="provs">
        {info.map((i) => (
          <Provider key={i.id} info={i} status={settings.providers.find((p) => p.id === i.id)!} active={settings.active === i.id} onChange={setSettings} />
        ))}
      </ul>
    </>
  );
}

function Provider({ info, status, active, onChange }: { info: Info; status: ProviderStatus; active: boolean; onChange: (s: PublicSettings) => void }) {
  const { id, name, keyPage } = info;
  const saved = status.hint !== null ? status : null;
  const [key, setKey] = useState("");
  const [model, setModel] = useState(saved?.model ?? "");
  const [replacing, setReplacing] = useState(false);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Tested | null>(null);

  async function run(label: string, work: () => Promise<void>) {
    setBusy(label);
    setError("");
    setResult(null);
    try {
      await work();
    } catch (e) {
      setError(e instanceof Error ? e.message : "That didn't go through. Try again.");
    } finally {
      setBusy("");
    }
  }

  const test = (body: { apiKey?: string; model?: string }) =>
    run("Testing…", async () => {
      const r = await postJson<Tested>("/api/ai/connect", { provider: id, ...body });
      const now = r.settings.providers.find((p) => p.id === id);
      if (now && now.hint !== null) setModel(now.model);
      setKey("");
      setReplacing(false);
      setResult(r);
      onChange(r.settings);
    });

  const change = (url: string) =>
    run("Saving…", async () => {
      const r = await postJson<{ settings: PublicSettings }>(url, { provider: id });
      onChange(r.settings);
    });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (key.trim()) void test({ apiKey: key.trim() });
  };

  return (
    <li className="prov">
      <div>
        <h2>{name}</h2>
        {active ? <p className="on">Your tutor now</p> : <p>{saved ? "Tested and ready" : "Not connected"}</p>}
      </div>
      <div className="set">
        {saved && !replacing && (
          <>
            <p className="state">Key ending in {saved.hint} works</p>
            <label>
              Model
              <select value={model} disabled={!!busy} onChange={(e) => setModel(e.target.value)}>
                {[...new Set([saved.model, ...saved.models])].map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
            <div className="row">
              {!active && <button className="go" disabled={!!busy} onClick={() => change("/api/ai/active")}>Use {name} as tutor</button>}
              <button disabled={!!busy} onClick={() => test({ model })}>{model === saved.model ? "Test again" : "Test and use this model"}</button>
              <button className="plain" disabled={!!busy} onClick={() => setReplacing(true)}>Change key</button>
              <button className="plain" disabled={!!busy} onClick={() => confirm(`Remove your ${name} key from this app? You can paste it in again later.`) && change("/api/ai/remove")}>Remove</button>
            </div>
          </>
        )}
        {(!saved || replacing) && (
          <form onSubmit={submit}>
            <label>
              {name} API key
              <input type="password" name={`${id}-key`} value={key} onChange={(e) => setKey(e.target.value)} autoComplete="off" spellCheck={false} maxLength={400} disabled={!!busy} />
            </label>
            <div className="row">
              <button className="go" disabled={!!busy || key.trim().length < 8}>Test and save</button>
              {replacing && <button type="button" className="plain" disabled={!!busy} onClick={() => { setReplacing(false); setKey(""); }}>Keep the old key</button>}
              <a href={keyPage} target="_blank" rel="noreferrer">Get your {name} key</a>
            </div>
          </form>
        )}
        <div role="status">
          {busy && <p>{busy}</p>}
          {error && <p className="err">{error}</p>}
          {result && (
            <div className="said">
              <b>It works. {name} answered in {(result.ms / 1000).toFixed(1)} seconds:</b>
              {result.reply}
              <p style={{ marginTop: 8 }}>We asked what one pip is worth on 0.10 lots of EUR/USD. The right answer is $1.</p>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}
