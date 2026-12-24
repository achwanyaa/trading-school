import { z } from "zod";
import { fields } from "@/server/fields";
import { Refusal } from "@/server/refusal";
import { openPost } from "@/server/route";
import { userClient } from "@/server/supabase";

/** Uses up a one-time link, sets the password, and signs every other device out. */
export const POST = openPost(z.object({ code: z.string().min(10).max(300), password: fields.password }), async ({ code, password }) => {
  const db = await userClient();
  const used = await db.auth.verifyOtp({ type: "recovery", token_hash: code });
  if (used.error?.status === 429) throw new Refusal("Too many tries. Wait a few minutes, then try again.", 429);
  if (used.error) throw new Refusal("This link has been used or has run out. Make a new one.");
  const { error } = await db.auth.updateUser({ password });
  if (error && error.code !== "same_password") {
    await db.auth.signOut({ scope: "local" });
    throw new Refusal("That password wasn't accepted, and the link is now used up. Make a new link and try a longer password.");
  }
  await db.auth.signOut({ scope: "others" });
  return { ok: true };
});
