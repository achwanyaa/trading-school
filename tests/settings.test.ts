import { randomBytes } from "node:crypto";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { decrypt, encrypt, readSecret } from "@/lib/ai/crypto";
import { AiSettings, FileBackend } from "@/lib/ai/store";
import { blockReason } from "@/server/guard";

const KEY = "sk-very-secret-key-9876";
const secret = randomBytes(32);
let dir: string, file: string, s: AiSettings;
beforeEach(async () => {
  dir = await mkdtemp(path.join(tmpdir(), "ts-"));
  file = path.join(dir, "ai.json");
  s = new AiSettings(new FileBackend(file), secret);
});
afterEach(() => rm(dir, { recursive: true, force: true }));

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
    expect(await readFile(file, "utf8")).not.toContain(KEY);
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

describe("who may use the key pages", () => {
  const req = (host: string, origin: string | null, type = "application/json") =>
    new Request("http://x/", { method: "POST", headers: { host, "content-type": type, ...(origin ? { origin } : {}) } });
  afterEach(() => vi.unstubAllEnvs());
  it("allows only this computer and this app", () => {
    expect(blockReason(req("127.0.0.1:3000", "http://127.0.0.1:3000"))).toBeNull();
    expect(blockReason(req("evil.com", "http://evil.com"))).toBeTruthy();
    expect(blockReason(req("localhost.evil.com", "http://localhost.evil.com"))).toBeTruthy();
    expect(blockReason(req("localhost:3000", "http://evil.com"))).toBeTruthy();
    expect(blockReason(req("localhost:3000", null))).toBeTruthy();
    expect(blockReason(req("localhost:3000", "http://localhost:3000", "text/plain"))).toBeTruthy();
  });
  it("is closed on Vercel until there is a login", () => {
    vi.stubEnv("VERCEL", "1");
    expect(blockReason(req("localhost:3000", "http://localhost:3000"))).toBeTruthy();
  });
});
