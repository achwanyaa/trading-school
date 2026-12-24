import { randomBytes } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { decrypt, encrypt, readSecret } from "@/lib/ai/crypto";
import { AiSettings, type SettingsData } from "@/lib/ai/store";
import { blockReason, isLocalHost } from "@/server/guard";

const KEY = "sk-very-secret-key-9876";
const secret = randomBytes(32);
let saved: string, s: AiSettings;
beforeEach(() => {
  saved = JSON.stringify({ active: null, providers: {} } satisfies SettingsData);
  s = new AiSettings({ read: async () => JSON.parse(saved), write: async (d) => void (saved = JSON.stringify(d)) }, secret);
});

describe("encryption", () => {
  it("round-trips, and rejects the wrong secret, provider or edited text", () => {
    const sealed = encrypt(KEY, secret, "deepseek");
    expect(decrypt(sealed, secret, "deepseek")).toBe(KEY);
    expect(() => decrypt(sealed, randomBytes(32), "deepseek")).toThrow();
    expect(() => decrypt(sealed, secret, "openai")).toThrow();
    expect(() => decrypt(sealed.slice(0, -4) + "AAAA", secret, "deepseek")).toThrow();
  });
  it("refuses a missing or short secret", () => {
    expect(() => readSecret(undefined)).toThrow(/npm run setup/);
    expect(() => readSecret("c2hvcnQ=")).toThrow();
  });
});

describe("saved settings", () => {
  it("never writes or shows the key itself", async () => {
    await s.save("deepseek", KEY, "deepseek-flash", ["deepseek-flash"]);
    expect(saved).not.toContain(KEY);
    expect(JSON.stringify(await s.view())).not.toMatch(/sk-very|sealed/);
    expect((await s.view()).providers[0]).toMatchObject({ hint: "9876", model: "deepseek-flash" });
    expect(await s.key("deepseek")).toBe(KEY);
  });
  it("uses the first working key, then lets you switch and remove", async () => {
    expect(await s.activeConnection()).toBeNull();
    await s.save("deepseek", KEY, "a", ["a"]);
    await s.save("claude", "other-key-5555", "b", ["b"]);
    expect((await s.activeConnection())?.id).toBe("deepseek");
    await s.activate("claude");
    expect(await s.activeConnection()).toEqual({ id: "claude", key: "other-key-5555", model: "b" });
    await expect(s.activate("openai")).rejects.toThrow();
    await s.remove("claude");
    expect(await s.activeConnection()).toBeNull();
    expect(await s.key("deepseek")).toBe(KEY);
  });
  it("keeps both keys when two are saved at once", async () => {
    await Promise.all([s.save("deepseek", KEY, "a", []), s.save("nvidia", KEY, "b", [])]);
    expect((await s.view()).providers.filter((p) => p.hint)).toHaveLength(2);
  });
});

describe("where a request came from", () => {
  const req = (host: string, origin: string | null, type = "application/json") =>
    new Request("http://x/", { method: "POST", headers: { host, "content-type": type, ...(origin ? { origin } : {}) } });
  afterEach(() => vi.unstubAllEnvs());
  it("accepts only this app's own pages", () => {
    expect(blockReason(req("127.0.0.1:3000", "http://127.0.0.1:3000"))).toBeNull();
    expect(blockReason(req("course.example", "https://course.example"))).toBeNull();
    expect(blockReason(req("course.example", "https://evil.example"))).toBeTruthy();
    expect(blockReason(req("course.example", "null"))).toBeTruthy();
    expect(blockReason(req("course.example", null))).toBeTruthy();
    expect(blockReason(req("course.example", "https://course.example", "text/plain"))).toBeTruthy();
  });
  it("knows when it's running on the owner's own computer", () => {
    expect(isLocalHost("localhost:3000")).toBe(true);
    expect(isLocalHost("localhost.evil.example")).toBe(false);
    expect(isLocalHost(null)).toBe(false);
    vi.stubEnv("VERCEL", "1");
    expect(isLocalHost("localhost:3000")).toBe(false);
  });
});
