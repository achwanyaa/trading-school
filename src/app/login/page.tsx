import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Band, Title } from "@/app/band";
import { isSetUp, signedIn } from "@/server/auth";
import { isLocalHost } from "@/server/guard";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default async function Page() {
  if (await signedIn()) redirect("/");
  const canSetUp = isLocalHost((await headers()).get("host")) && !(await isSetUp());
  if (canSetUp) redirect("/setup");
  return (
    <>
      <Title title="Sign in">Pick up where you both left off.</Title>
      <Band>
        <LoginForm />
        <p className="after">Forgot the password? On the computer with the course files, run <code>npm run login-link</code>.</p>
      </Band>
    </>
  );
}
