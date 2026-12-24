import { z } from "zod";
import { fields } from "@/server/fields";
import { post } from "@/server/route";
import { userClient } from "@/server/supabase";

export const POST = post(z.object({ id: z.uuid(), name: fields.name, trophy: fields.trophy }), async ({ id, name, trophy }) => {
  const { data, error } = await (await userClient()).from("profiles").update({ display_name: name, trophy: trophy || null }).eq("id", id).select("id");
  if (error || data.length !== 1) throw new Error(`Couldn't save the profile: ${error?.message ?? "no row changed"}`);
  return { ok: true };
});
