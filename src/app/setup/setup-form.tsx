"use client";
import { AuthForm, goHome } from "@/app/auth-form";

function Person({ title, side }: { title: string; side: "A" | "B" }) {
  return (
    <fieldset>
      <legend>{title}</legend>
      <label>Name<input name={`name${side}`} maxLength={14} autoComplete="off" required /></label>
      <label>What will you buy first? <span>It sits on your home screen, locked, until you’ve earned it.</span><input name={`trophy${side}`} maxLength={80} autoComplete="off" /></label>
    </fieldset>
  );
}

export function SetupForm({ min }: { min: number }) {
  return (
    <AuthForm url="/api/setup" button="Start the course" busyText="Setting up…" onDone={goHome}>
      <Person title="First learner" side="A" />
      <Person title="Second learner" side="B" />
      <fieldset>
        <legend>Your shared sign-in</legend>
        <label>Email<input name="email" type="email" autoComplete="username" required /></label>
        <label>Password <span>At least {min} characters. A few random words work well.</span>
          <input name="password" type="password" autoComplete="new-password" minLength={min} required />
        </label>
      </fieldset>
    </AuthForm>
  );
}
