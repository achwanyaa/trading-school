"use client";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import type { ChatMessage } from "@/lib/ai/providers";
import { postJson } from "../post";

export function TutorChat({ questions, tutor }: { questions: string[]; tutor: string | null }) {
  const [ask, setAsk] = useState(0);
  const [chats, setChats] = useState<Record<number, ChatMessage[]>>({});
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const chat = chats[ask] ?? [];

  async function send(e: FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || busy) return;
    const before = chat;
    const next: ChatMessage[] = [...before, { role: "user", content: text }];
    setChats({ ...chats, [ask]: next });
    setDraft("");
    setBusy(true);
    setError("");
    try {
      const { reply } = await postJson<{ reply: string | null }>("/api/tutor", { question: ask, messages: next.slice(-9) });
      if (reply === null) throw new Error("No AI is connected. Explain it to your partner instead.");
      setChats((c) => ({ ...c, [ask]: [...next, { role: "assistant", content: reply }] }));
    } catch (err) {
      // Give the words back so nothing typed is lost.
      setChats((c) => ({ ...c, [ask]: before }));
      setDraft(text);
      setError(err instanceof Error ? err.message : "That didn't go through. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="tut">
      <div className="pick">
        {questions.map((q, i) => (
          <button key={q} aria-pressed={i === ask} disabled={busy} onClick={() => { setAsk(i); setError(""); }}>{q}</button>
        ))}
      </div>
      {tutor ? (
        <form onSubmit={send}>
          <div className="log" aria-live="polite">
            {chat.map((m, i) => <p key={i} className={m.role === "user" ? "me" : undefined}>{m.content}</p>)}
            {busy && <p>Thinking…</p>}
          </div>
          <label htmlFor="answer"><b>{questions[ask]}</b></label>
          <textarea id="answer" maxLength={1200} value={draft} onChange={(e) => setDraft(e.target.value)} />
          <div className="row">
            <button className="go" disabled={busy || !draft.trim()}>Send to tutor</button>
            <span>Your tutor is {tutor}. It can be wrong, so check its sums.</span>
          </div>
          <p className="err" role="status">{error}</p>
        </form>
      ) : (
        <div>
          <h2>{questions[ask]}</h2>
          <p>No AI is connected, so explain this one to your partner. They may only ask questions.</p>
          <Link className="btn go" href="/settings/ai">Connect an AI</Link>
        </div>
      )}
    </div>
  );
}
