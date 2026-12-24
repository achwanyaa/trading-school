import { z } from "zod";
import { openPost } from "@/server/route";
import { userClient } from "@/server/supabase";

export const POST = openPost(z.object({}), async () => {
  await (await userClient()).auth.signOut({ scope: "local" });
  return { ok: true };
});
