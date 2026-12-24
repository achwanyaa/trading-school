import type { Metadata } from "next";
import { Band, Title } from "@/app/band";
import { MIN_PASSWORD } from "@/server/fields";
import { PasswordForm } from "./password-form";

export const metadata: Metadata = { title: "Choose a password", referrer: "no-referrer" };

export default function Page() {
  return (
    <>
      <Title title="Choose your password">You both sign in with it, on every laptop. Saving it signs other devices out.</Title>
      <Band><PasswordForm min={MIN_PASSWORD} /></Band>
    </>
  );
}
