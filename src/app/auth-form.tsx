"use client";
import { type FormEvent, type ReactNode, useState } from "react";
import { postJson } from "./post";

/** One form for signing in, setup, joining and profile. It sends its own fields plus anything in `extra`. */
export function AuthForm<T = unknown>({ url, button, busyText, extra, onDone, children }: {
  url: string; button: string; busyText: string; extra?: () => object; onDone: (result: T) => void; children: ReactNode;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setError("");
    try {
      onDone(await postJson<T>(url, { ...values, ...extra?.() }));
    } catch (err) {
      setError((err as Error).message);
    }
    setBusy(false);
  }
  return (
    <form className="form" method="post" onSubmit={submit}>
      {children}
      <p className="err" role="alert">{error}</p>
      <div className="row"><button className="go" disabled={busy}>{busy ? busyText : button}</button></div>
    </form>
  );
}

/** A full page load, so nothing from before signing in stays on screen. */
export const goHome = () => window.location.assign("/");
