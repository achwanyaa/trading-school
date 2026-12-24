import { z } from "zod";
import { PROVIDER_IDS } from "@/lib/ai/providers";
import { aiSettings } from "@/server/ai";
import { post } from "@/server/route";

export const POST = post(z.object({ provider: z.enum(PROVIDER_IDS) }), async ({ provider }) => {
  await aiSettings().activate(provider);
  return { settings: await aiSettings().view() };
});
