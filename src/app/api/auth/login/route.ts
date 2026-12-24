import { z } from "zod";
import { fields } from "@/server/fields";
import { Refusal } from "@/server/refusal";
import { openPost } from "@/server/route";
import { userClient } from "@/server/supabase";

export const POST = openPost(z.object({ email: fields.email, password: z.string().min(1).max(200) }), async (body) => {
  const db = await userClient();
  const { error } = await db.auth.signInWithPassword(body);
  if (error?.code === "invalid_credentials") throw new Refusal("That email and password don't match.", 401);
  if (error?.status === 429) throw new Refusal("Too many tries. Wait a few minutes, then try again.", 429);
  if (error) throw new Error(`Sign-in failed: ${error.message}`);
  const seat = await db.from("profiles").select("id");
  if (seat.error) throw new Error(`Couldn't read the profiles: ${seat.error.message}`);
  if (!seat.data.length) {
    await db.auth.signOut({ scope: "local" });
    throw new Refusal("That account isn't on this course.", 403);
  }
  return { ok: true };
});
