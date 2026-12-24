import type { Metadata } from "next";
import { Band, Title } from "@/app/band";
import { requireSignIn } from "@/server/auth";
import { ProfileForm, SignOut } from "./forms";

export const metadata: Metadata = { title: "Profiles" };

export default async function Page() {
  const learners = await requireSignIn();
  return (
    <>
      <Title title="Your profiles">One sign-in for both of you. Progress and scores are kept for each profile.</Title>
      <Band>
        <ul className="two">
          {learners.map((l) => (
            <li key={l.id}>
              <h2>{l.name}</h2>
              <ProfileForm id={l.id} name={l.name} trophy={l.trophy ?? ""} />
            </li>
          ))}
        </ul>
        <SignOut />
      </Band>
    </>
  );
}
