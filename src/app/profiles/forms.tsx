"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthForm } from "@/app/auth-form";
import { postJson } from "@/app/post";

export function ProfileForm({ id, name, trophy }: { id: string; name: string; trophy: string }) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  return (
    <AuthForm url="/api/profile" button="Save" busyText="Saving…" extra={() => ({ id })} onDone={() => { setSaved(true); router.refresh(); }}>
      <label>Name<input name="name" defaultValue={name} maxLength={14} required onChange={() => setSaved(false)} /></label>
      <label>What will you buy first?<input name="trophy" defaultValue={trophy} maxLength={80} onChange={() => setSaved(false)} /></label>
      <p role="status">{saved && "Saved."}</p>
    </AuthForm>
  );
}

export function SignOut() {
  const [error, setError] = useState("");
  return (
    <p className="after">
      <button onClick={() => postJson("/api/auth/logout", {}).then(() => window.location.assign("/login"), (e) => setError(e.message))}>Sign out</button>{" "}
      <span className="err" role="alert">{error}</span>
    </p>
  );
}
