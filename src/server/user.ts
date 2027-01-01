import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { type Room, type User, userFrom, usersFrom } from "@/lib/lesson/rooms";
import { type Learner, requireSignIn, signedIn } from "./auth";
import { Refusal } from "./refusal";
import { cookieOptions } from "./supabase-env";

// Remembers who is learning on this device. It only chooses what to show: the login is what protects everything.
const NAME = "learning-as";

export async function userNow(learners: Learner[]): Promise<User | null> {
  return userFrom(usersFrom(learners), (await cookies()).get(NAME)?.value);
}

/** For pages: signed in, and one of the users picked. `mine` is that user's learners. */
export async function requireUser(): Promise<{ learners: Learner[]; user: User; mine: Learner[] }> {
  const learners = await requireSignIn(), user = (await userNow(learners)) ?? redirect("/who");
  return { learners, user, mine: learners.filter((l) => user.seats.includes(l.seat)) };
}

export async function pickUser(room: Room) {
  if (!usersFrom((await signedIn())!).some((u) => u.room === room)) throw new Refusal("Nobody here learns under that name.");
  (await cookies()).set(NAME, room, { ...cookieOptions, maxAge: 365 * 24 * 3600 });
  return { ok: true };
}

export async function forgetUser() {
  (await cookies()).set(NAME, "", { ...cookieOptions, maxAge: 0 });
}
