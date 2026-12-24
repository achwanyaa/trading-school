// Talks to the four AI providers. No UI, storage or framework imports, so it can be tested alone.

export const PROVIDER_IDS = ["deepseek", "claude", "openai", "nvidia"] as const;
export type ProviderId = (typeof PROVIDER_IDS)[number];

export type ChatMessage = { role: "user" | "assistant"; content: string };
export type ChatRequest = { system: string; messages: ChatMessage[]; maxTokens?: number };
export type ModelInfo = { id: string; created: number };

type Provider = {
  name: string;
  baseUrl: string;
  keyPage: string;
  api: "openai" | "anthropic";
  /** OpenAI's newer models reject max_tokens; the others expect it. */
  limitField: "max_tokens" | "max_completion_tokens";
  extraBody?: Record<string, unknown>;
  /** Models to try first, best match first. If none match, the newest usable model is picked. */
  prefer: RegExp[];
  /** Listed models that can't hold a text conversation. */
  hide: RegExp;
};

export const PROVIDERS: Record<ProviderId, Provider> = {
  deepseek: {
    name: "DeepSeek",
    baseUrl: "https://api.deepseek.com",
    keyPage: "https://platform.deepseek.com/api_keys",
    api: "openai",
    limitField: "max_tokens",
    // Thinks briefly, so it checks its sums without long waits.
    extraBody: { reasoning_effort: "low" },
    prefer: [/^deepseek-flash$/],
    hide: /embed/i,
  },
  claude: {
    name: "Claude",
    baseUrl: "https://api.anthropic.com/v1",
    keyPage: "https://platform.claude.com/settings/keys",
    api: "anthropic",
    limitField: "max_tokens",
    prefer: [/^claude-opus-/, /^claude-sonnet-/],
    hide: /embed/i,
  },
  openai: {
    name: "OpenAI",
    baseUrl: "https://api.openai.com/v1",
    keyPage: "https://platform.openai.com/api-keys",
    api: "openai",
    limitField: "max_completion_tokens",
    prefer: [/^gpt-[\d.]+$/, /^gpt-/],
    hide: /embed|audio|realtime|image|tts|transcribe|whisper|dall-e|moderation|search|sora|codex|instruct|babbage|davinci|-pro\b|deep-research|computer-use/i,
  },
  nvidia: {
    name: "NVIDIA",
    baseUrl: "https://integrate.api.nvidia.com/v1",
    keyPage: "https://build.nvidia.com/settings/api-keys",
    api: "openai",
    limitField: "max_tokens",
    prefer: [/^nvidia\/nemotron.*super/, /^nvidia\/nemotron.*lightning/, /^nvidia\/nemotron.*ultra/],
    hide: /embed|retriever|guard|safety|clip|detector|riva|translate|cosmos|pii|starcoder|calibration|decision|decider|reward|parse/i,
  },
};

export const isProviderId = (v: unknown): v is ProviderId =>
  typeof v === "string" && (PROVIDER_IDS as readonly string[]).includes(v);

export type FailureKind =
  | "bad_key" | "no_credit" | "busy" | "bad_model" | "timeout" | "offline" | "provider_down" | "empty" | "refused";

/** A failure with a message that is safe and useful to show on screen. It never contains the key. */
export class ProviderError extends Error {
  constructor(readonly kind: FailureKind, message: string) {
    super(message);
    this.name = "ProviderError";
  }
}

const NO_CREDIT = /insufficient[_ ](quota|balance|credit|funds)|credit balance|billing/i;

function failure(id: ProviderId, status: number, body: string, model?: string): ProviderError {
  const { name } = PROVIDERS[id];
  if (status === 401) return new ProviderError("bad_key", `${name} didn't accept this key. Check that you copied all of it.`);
  if (status === 402 || NO_CREDIT.test(body))
    return new ProviderError("no_credit", `${name} knows this key, but the account has no credit. Add some on ${name}'s site, then test again.`);
  if (status === 403) return new ProviderError("bad_key", `${name} says this key isn't allowed to do that. Check the key's permissions.`);
  if (status === 429) return new ProviderError("busy", `${name} is limiting requests right now. Wait a minute and try again.`);
  if (status >= 500) return new ProviderError("provider_down", `${name} is having trouble right now. Try again shortly.`);
  if (model) return new ProviderError("bad_model", `${name} couldn't use the model “${model}”. Pick another one and test again.`);
  return new ProviderError("provider_down", `${name} gave an answer we didn't expect (code ${status}).`);
}

type Options = { fetch?: typeof fetch; timeoutMs?: number };

async function call(id: ProviderId, key: string, path: string, body: unknown, model: string | undefined, o: Options) {
  const p = PROVIDERS[id];
  const headers: Record<string, string> =
    p.api === "anthropic"
      ? { "x-api-key": key, "anthropic-version": "2023-06-01" }
      : { authorization: `Bearer ${key}` };
  if (body) headers["content-type"] = "application/json";

  let res: Response, text: string;
  try {
    res = await (o.fetch ?? fetch)(p.baseUrl + path, {
      method: body ? "POST" : "GET",
      headers,
      body: body ? JSON.stringify(body) : undefined,
      redirect: "error", // never carry a key to another address
      cache: "no-store",
      signal: AbortSignal.timeout(o.timeoutMs ?? 45_000),
    });
    text = await res.text();
  } catch (e) {
    if (e instanceof Error && (e.name === "TimeoutError" || e.name === "AbortError"))
      throw new ProviderError("timeout", `${p.name} took too long to answer. Try again, or pick a faster model.`);
    throw new ProviderError("offline", `Couldn't reach ${p.name}. Check the internet connection.`);
  }
  if (!res.ok) throw failure(id, res.status, text, model);
  try {
    return JSON.parse(text);
  } catch {
    throw failure(id, 502, "", model);
  }
}

/** Models this key can see that suit a text conversation, newest first. */
export async function listModels(id: ProviderId, key: string, o: Options = {}): Promise<ModelInfo[]> {
  const p = PROVIDERS[id];
  const data = await call(id, key, p.api === "anthropic" ? "/models?limit=100" : "/models", null, undefined, o);
  const rows: unknown[] = Array.isArray(data?.data) ? data.data : [];
  return rows
    .map((r) => {
      const m = r as { id?: unknown; created?: unknown; created_at?: unknown };
      const when = typeof m.created === "number" ? m.created : Date.parse(String(m.created_at ?? "")) / 1000;
      return { id: String(m.id ?? ""), created: Number.isFinite(when) ? when : 0 };
    })
    .filter((m) => m.id && !p.hide.test(m.id))
    .sort((a, b) => b.created - a.created || a.id.localeCompare(b.id));
}

export function suggestModel(id: ProviderId, models: ModelInfo[]): string | undefined {
  for (const pattern of PROVIDERS[id].prefer) {
    const hit = models.find((m) => pattern.test(m.id));
    if (hit) return hit.id;
  }
  return models[0]?.id;
}

export async function chat(id: ProviderId, key: string, model: string, req: ChatRequest, o: Options = {}): Promise<string> {
  const p = PROVIDERS[id];
  // Roomy, because thinking models spend part of this before they answer.
  const limit = { [p.limitField]: req.maxTokens ?? 4096 };
  let text: string;
  let refused = false;

  if (p.api === "anthropic") {
    const data = await call(id, key, "/messages", { model, ...limit, system: req.system, messages: req.messages }, model, o);
    const blocks: { type?: string; text?: string }[] = Array.isArray(data?.content) ? data.content : [];
    text = blocks.filter((b) => b.type === "text").map((b) => b.text ?? "").join("");
    refused = data?.stop_reason === "refusal";
  } else {
    const messages = [{ role: "system", content: req.system }, ...req.messages];
    const data = await call(id, key, "/chat/completions", { model, ...limit, ...p.extraBody, messages }, model, o);
    const message = data?.choices?.[0]?.message;
    text = typeof message?.content === "string" ? message.content : "";
    refused = Boolean(message?.refusal) || data?.choices?.[0]?.finish_reason === "content_filter";
  }

  // Some open models write their thinking into the answer.
  text = text.replace(/<think>[\s\S]*?(<\/think>|$)/g, "").trim();
  if (refused) throw new ProviderError("refused", `${p.name} wouldn't answer that. Try wording it differently.`);
  if (!text) throw new ProviderError("empty", `${p.name} sent back an empty answer. Try again, or pick another model.`);
  return text;
}

/** Proves a key and model work by having a real, tiny conversation. Listing models isn't proof: NVIDIA allows it with no key. */
export async function testConnection(id: ProviderId, key: string, model?: string, o: Options = {}) {
  const models = await listModels(id, key, o);
  const chosen = model ?? suggestModel(id, models);
  if (!chosen) throw new ProviderError("bad_model", `${PROVIDERS[id].name} didn't offer any model this key can use.`);
  const started = Date.now();
  const reply = await chat(id, key, chosen, {
    system: "You are checking a connection. Answer in one short, plain sentence.",
    messages: [{ role: "user", content: "On EUR/USD, what is one pip worth in dollars for a 0.10 lot trade?" }],
  }, o);
  return { model: chosen, models: models.map((m) => m.id), reply: reply.slice(0, 300), ms: Date.now() - started };
}
