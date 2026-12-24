import "server-only";
import { Refusal } from "./refusal";
import { adminClient } from "./supabase";

type Profile = { name: string; trophy: string };

/** Makes the shared login and both profiles. If anything fails, the login is removed again. */
export async function createCourse(email: string, password: string, a: Profile, b: Profile) {
  const admin = adminClient();
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  if (error?.code === "email_exists") throw new Refusal("That email already has an account here.");
  if (error?.code === "weak_password") throw new Refusal("That password is too easy to guess. Try a longer one.");
  if (error || !data.user) throw new Error(`Couldn't create the login: ${error?.message}`);

  const row = (seat: "a" | "b", p: Profile) => ({ seat, display_name: p.name, trophy: p.trophy || null });
  const login = await admin.from("course_login").insert({ user_id: data.user.id });
  // Matching on the seat means setting up again keeps each profile's progress.
  const failed = login.error ?? (await admin.from("profiles").upsert([row("a", a), row("b", b)], { onConflict: "seat" })).error;
  if (!failed) return;
  const undo = await admin.auth.admin.deleteUser(data.user.id);
  if (undo.error) console.error("An unused login was left behind:", data.user.id);
  if (failed === login.error && failed.code === "23505") throw new Refusal("Setup is already done. Sign in instead.", 409);
  throw new Error(`Couldn't create the course: ${failed.message}`);
}
