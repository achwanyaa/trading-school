import { z } from "zod";
import { PROVIDER_IDS, ProviderError, testConnection } from "@/lib/ai/providers";
import { aiSettings } from "@/server/ai";
import { post } from "@/server/route";

export const maxDuration = 120;

const body = z.object({
  provider: z.enum(PROVIDER_IDS),
  // Left out when testing a saved key again or changing its model.
  apiKey: z.string().trim().min(8).max(400).regex(/^[\x21-\x7e]+$/).optional(),
  model: z.string().min(1).max(200).optional(),
});

/** Test with a real message. The key is saved only if that works. */
export const POST = post(body, async ({ provider, apiKey, model }) => {
  const settings = aiSettings();
  const key = apiKey ?? (await settings.key(provider));
  if (!key) throw new ProviderError("bad_key", "Paste a key first.");
  const result = await testConnection(provider, key, model);
  await settings.save(provider, key, result.model, result.models);
  return { reply: result.reply, ms: result.ms, settings: await settings.view() };
});
