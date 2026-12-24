"use client";
import { AuthForm, goHome } from "@/app/auth-form";

/**
 * The code sits after the # in the link, so it's never sent to a server or written in a log until the form is used.
 * Opening the link doesn't use it up, so a link preview can't spoil it.
 */
export function PasswordForm({ min }: { min: number }) {
  return (
    <AuthForm url="/api/auth/new-password" button="Save and sign in" busyText="Saving…" extra={() => ({ code: window.location.hash.slice(1) })} onDone={goHome}>
      <label>New password <span>At least {min} characters. A few random words work well.</span>
        <input name="password" type="password" autoComplete="new-password" minLength={min} required />
      </label>
    </AuthForm>
  );
}
