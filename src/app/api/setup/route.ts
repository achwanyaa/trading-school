import { z } from "zod";
import { createCourse } from "@/server/accounts";
import { isSetUp } from "@/server/auth";
import { fields } from "@/server/fields";
import { isLocalHost } from "@/server/guard";
import { Refusal } from "@/server/refusal";
import { openPost } from "@/server/route";
import { userClient } from "@/server/supabase";

const body = z.object({ email: fields.email, password: fields.password, nameA: fields.name, trophyA: fields.trophy, nameB: fields.name, trophyB: fields.trophy });

/** Makes the shared login. Works once, and only on the computer running the app. */
export const POST = openPost(body, async (b, req) => {
  if (!isLocalHost(req.headers.get("host"))) throw new Refusal("Setup works only on the computer running the app.", 403);
  if (await isSetUp()) throw new Refusal("Setup is already done. Sign in instead.", 409);
  await createCourse(b.email, b.password, { name: b.nameA, trophy: b.trophyA }, { name: b.nameB, trophy: b.trophyB });
  const { error } = await (await userClient()).auth.signInWithPassword({ email: b.email, password: b.password });
  return { signedIn: !error };
});
