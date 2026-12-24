import { describe, expect, it } from "vitest";
import { chat, listModels, PROVIDER_IDS, PROVIDERS, ProviderError, suggestModel, testConnection, type ProviderId } from "@/lib/ai/providers";

const KEY = "sk-secret-test-key-1234";
type Seen = { url: string; headers: Headers; body: any; redirect?: string };

/** Stands in for a provider: lists models, then answers one chat. */
function fake(models: object[], answer: unknown, status = 200) {
  const seen: Seen[] = [];
  const fn = (async (url: string, init: RequestInit) => {
    seen.push({ url, headers: new Headers(init.headers), body: init.body ? JSON.parse(String(init.body)) : null, redirect: init.redirect });
    return init.method === "GET"
      ? Response.json({ data: models })
      : new Response(typeof answer === "string" ? answer : JSON.stringify(answer), { status });
  }) as unknown as typeof fetch;
  return { fn, seen };
}
const openaiAnswer = (content: string) => ({ choices: [{ message: { content }, finish_reason: "stop" }] });
const claudeAnswer = (text: string) => ({ content: [{ type: "thinking", thinking: "hidden" }, { type: "text", text }], stop_reason: "end_turn" });
const req = { system: "Rules", messages: [{ role: "user" as const, content: "Hi" }] };

describe("every provider", () => {
  it.each(PROVIDER_IDS)("%s sends the key, rules and message, and reads the answer", async (id) => {
    const p = PROVIDERS[id];
    const { fn, seen } = fake([], p.api === "anthropic" ? claudeAnswer("Hello") : openaiAnswer("Hello"));
    expect(await chat(id, KEY, "m1", req, { fetch: fn })).toBe("Hello");
    const s = seen[0]!;
    expect(s.url.startsWith(p.baseUrl)).toBe(true);
    expect(s.redirect).toBe("error");
    expect(s.body[p.limitField]).toBeGreaterThan(0);
    if (p.api === "anthropic") {
      expect(s.headers.get("x-api-key")).toBe(KEY);
      expect(s.body.system).toBe("Rules");
    } else {
      expect(s.headers.get("authorization")).toBe(`Bearer ${KEY}`);
      expect(s.body.messages[0]).toEqual({ role: "system", content: "Rules" });
    }
  });

  it.each(PROVIDER_IDS)("%s: the key never appears in an error, even if the provider repeats it", async (id) => {
    for (const status of [400, 401, 402, 403, 404, 429, 500]) {
      const { fn } = fake([], { error: { message: `bad key ${KEY}` } }, status);
      const e = await chat(id, KEY, "m1", req, { fetch: fn }).catch((x) => x);
      expect(e).toBeInstanceOf(ProviderError);
      expect(e.message).not.toContain(KEY);
    }
  });
});

describe("failures are explained", () => {
  const cases: [ProviderId, number, string, string][] = [
    ["deepseek", 401, "Authentication Fails", "bad_key"],
    ["deepseek", 402, "Insufficient Balance", "no_credit"],
    ["openai", 429, "insufficient_quota", "no_credit"],
    ["openai", 429, "Rate limit reached", "busy"],
    ["claude", 400, "Your credit balance is too low", "no_credit"],
    ["nvidia", 404, "not found", "bad_model"],
    ["claude", 529, "overloaded", "provider_down"],
  ];
  it.each(cases)("%s %i %s → %s", async (id, status, body, kind) => {
    const { fn } = fake([], body, status);
    await expect(chat(id, KEY, "m1", req, { fetch: fn })).rejects.toMatchObject({ kind });
  });

  it("handles no internet, slow answers, empty answers and refusals", async () => {
    const throws = (e: Error) => (async () => { throw e; }) as unknown as typeof fetch;
    await expect(chat("deepseek", KEY, "m", req, { fetch: throws(new TypeError("fetch failed")) })).rejects.toMatchObject({ kind: "offline" });
    await expect(chat("deepseek", KEY, "m", req, { fetch: throws(new DOMException("late", "TimeoutError")) })).rejects.toMatchObject({ kind: "timeout" });
    await expect(chat("deepseek", KEY, "m", req, { fetch: fake([], openaiAnswer("")).fn })).rejects.toMatchObject({ kind: "empty" });
    await expect(chat("claude", KEY, "m", req, { fetch: fake([], { content: [], stop_reason: "refusal" }).fn })).rejects.toMatchObject({ kind: "refused" });
  });
});

describe("models", () => {
  it("picks a chat model and hides the rest", async () => {
    const pick = async (id: ProviderId, ids: string[]) => {
      const models = await listModels(id, KEY, { fetch: fake(ids.map((x, i) => ({ id: x, created: i })), "").fn });
      return suggestModel(id, models);
    };
    expect(await pick("deepseek", ["deepseek-flash", "deepseek-v4-pro"])).toBe("deepseek-flash");
    expect(await pick("claude", ["claude-haiku-5-5", "claude-opus-5", "claude-opus-5-6", "claude-sonnet-5-6"])).toBe("claude-opus-5-6");
    expect(await pick("openai", ["gpt-5", "gpt-6", "gpt-6-mini", "gpt-image-2", "text-embedding-9"])).toBe("gpt-6");
    expect(await pick("nvidia", ["nvidia/nemotron-3.5-embed-8b", "nvidia/nemotron-3.5-super-vl-120b-a12b", "nvidia/nvclip"])).toBe("nvidia/nemotron-3.5-super-vl-120b-a12b");
  });

  it("removes thinking that a model writes into its answer", async () => {
    const { fn } = fake([], openaiAnswer("<think>10,000 × 0.0001</think>\nIt is $1."));
    expect(await chat("nvidia", KEY, "m", req, { fetch: fn })).toBe("It is $1.");
  });
});

it("a test fails when only the model list works, as with NVIDIA and a bad key", async () => {
  const { fn, seen } = fake([{ id: "nvidia/nemotron-3.5-super" }], "denied", 401);
  await expect(testConnection("nvidia", "wrong-key-000", undefined, { fetch: fn })).rejects.toMatchObject({ kind: "bad_key" });
  expect(seen).toHaveLength(2);
});
