"use client";
import { AuthForm, goHome } from "@/app/auth-form";

export function LoginForm() {
  return (
    <AuthForm url="/api/auth/login" button="Sign in" busyText="Signing in…" onDone={goHome}>
      <label>Email<input name="email" type="email" autoComplete="username" required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
    </AuthForm>
  );
}
