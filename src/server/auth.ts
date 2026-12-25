import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import type { Seat } from "@/lib/lesson/types";
import { adminClient, userClient } from "./supabase";

export type Learner = { id: string; seat: Seat; name: string; trophy: string | null };

/** Every profile, if the course login is signed in. Null otherwise. */
export const signedIn = cache(async (): Promise<Learner[] | null> => {
  const db = await userClient();
  // Checks the login's signature. Reading the cookie alone would trust something anyone can fake.
  const { data } = await db.auth.getClaims();
  if (!data?.claims.sub) return null;
  const { data: rows, error } = await db.from("profiles").select("id,seat,display_name,trophy");
  if (error) throw new Error(`Couldn't read profiles: ${error.message}`);
  // The database shows no rows to any other login.
  if (!rows.length) return null;
  return rows
    .map((r): Learner => ({ id: r.id, seat: r.seat, name: r.display_name, trophy: r.trophy }))
    .sort((x, y) => x.seat.localeCompare(y.seat));
});

/** For pages: sends anyone who isn't signed in to the login page. */
export async function requireSignIn() {
  return (await signedIn()) ?? redirect("/login");
}

export async function isSetUp(): Promise<boolean> {
  const { data, error } = await adminClient().from("course_login").select("user_id");
  if (error) throw new Error(`Couldn't check the setup: ${error.message}`);
  return data.length > 0;
}
