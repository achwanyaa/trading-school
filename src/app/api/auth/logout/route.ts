import { z } from "zod";
import { openPost } from "@/server/route";
import { userClient } from "@/server/supabase";
import { forgetUser } from "@/server/user";

export const POST = openPost(z.object({}), async () => {
  await (await userClient()).auth.signOut({ scope: "local" });
  await forgetUser();
  return { ok: true };
});
