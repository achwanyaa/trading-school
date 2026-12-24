// Calls the real route handlers against the stand-in Supabase, with one cookie jar per browser.
import { randomBytes } from "node:crypto";
import { NextRequest } from "next/server";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { fakeSupabase } from "./support/fake-supabase.ts";

type Jar = Map<string, string>;
let jar: Jar = new Map();
vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  cookies: async () => ({
    getAll: () => [...jar].map(([name, value]) => ({ name, value })),
    set: (name: string, value: string, o?: { maxAge?: number; httpOnly?: boolean }) => {
      expect(o?.httpOnly).toBe(true);
      if (o?.maxAge === 0) jar.delete(name);
      else jar.set(name, value);
    },
  }),
}));

let fake: Awaited<ReturnType<typeof fakeSupabase>>;
const laptop: Jar = new Map(), laptop2: Jar = new Map(), nobody: Jar = new Map();
const word = () => randomBytes(9).toString("hex");
const pass = { first: word(), second: word() };

const ROUTES = {
  setup: () => import("@/app/api/setup/route"), login: () => import("@/app/api/auth/login/route"), logout: () => import("@/app/api/auth/logout/route"),
  newPassword: () => import("@/app/api/auth/new-password/route"), profile: () => import("@/app/api/profile/route"),
  tutor: () => import("@/app/api/tutor/route"), active: () => import("@/app/api/ai/active/route"), connect: () => import("@/app/api/ai/connect/route"), remove: () => import("@/app/api/ai/remove/route"),
};
async function send(who: Jar, route: keyof typeof ROUTES, body: unknown, host = "127.0.0.1:3000", origin = `http://${host}`) {
  jar = who;
  const res = await (await ROUTES[route]()).POST(new Request("http://x/", { method: "POST", headers: { host, origin, "content-type": "application/json" }, body: JSON.stringify(body) }));
  return { status: res.status, ...(await res.json()) };
}
const here = async (who: Jar) => { jar = who; return (await import("@/server/auth")).signedIn(); };

beforeAll(async () => {
  fake = await fakeSupabase();
  vi.stubEnv("SUPABASE_URL", fake.url);
  vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", fake.keys.publishable);
  vi.stubEnv("SUPABASE_SECRET_KEY", fake.keys.secret);
  vi.stubEnv("APP_ENCRYPTION_KEY", randomBytes(32).toString("base64"));
}, 60_000);
afterAll(async () => { vi.unstubAllEnvs(); await fake?.close(); });

// These run in order, like a real first evening.
describe("first-time setup", () => {
  const us = () => ({ nameA: "One", trophyA: "Shoes", nameB: "Two", trophyB: "", email: " Us@Example.com ", password: pass.first });
  it("refuses other computers, Vercel, other websites and short passwords", async () => {
    expect((await send(nobody, "setup", us(), "course.example")).status).toBe(403);
    vi.stubEnv("VERCEL", "1");
    expect((await send(nobody, "setup", us())).status).toBe(403);
    vi.stubEnv("VERCEL", "");
    expect((await send(nobody, "setup", us(), "127.0.0.1:3000", "http://evil.example")).status).toBe(403);
    expect((await send(nobody, "setup", { ...us(), password: "short" })).status).toBe(400);
    expect((await send(nobody, "setup", { ...us(), nameB: "A name that is too long" })).status).toBe(400);
    expect(fake.users.size).toBe(0);
  });
  it("makes one login with two profiles and signs in, once only", async () => {
    expect(await send(laptop, "setup", us())).toMatchObject({ status: 200, signedIn: true });
    expect(await here(laptop)).toMatchObject([{ seat: "a", name: "One", trophy: "Shoes" }, { seat: "b", name: "Two", trophy: null }]);
    expect((await send(nobody, "setup", { ...us(), email: "two@example.com" })).status).toBe(409);
    expect(fake.users.size).toBe(1);
  });
  it("leaves no spare login behind when two setups race", async () => {
    const { createCourse } = await import("@/server/accounts");
    const p = { name: "X", trophy: "" };
    await expect(createCourse("late@example.com", word(), p, p)).rejects.toThrow(/already done/);
    expect(fake.users.size).toBe(1);
    expect((await here(laptop))?.[0]?.name).toBe("One");
  });
});

describe("signing in and out", () => {
  it("refuses a wrong password and an unknown email in the same words", async () => {
    const a = await send(nobody, "login", { email: "us@example.com", password: "wrong" });
    const b = await send(nobody, "login", { email: "who@example.com", password: "wrong" });
    expect(a).toEqual(b);
    expect(a.status).toBe(401);
    expect(nobody.size).toBe(0);
  });
  it("works on two laptops at once, and signs out of just one", async () => {
    expect((await send(laptop2, "login", { email: "US@example.com", password: pass.first })).status).toBe(200);
    expect(await here(laptop2)).toHaveLength(2);
    await send(laptop2, "logout", {});
    expect(await here(laptop2)).toBeNull();
    expect(await here(laptop)).toHaveLength(2);
  });
  it("a one-time link replaces a forgotten password", async () => {
    const { adminClient } = await import("@/server/supabase");
    const { data } = await adminClient().auth.admin.generateLink({ type: "recovery", email: "us@example.com" });
    const code = data.properties!.hashed_token;
    expect((await send(laptop2, "newPassword", { code, password: "short" })).status).toBe(400);
    expect((await send(laptop2, "newPassword", { code, password: pass.second })).status).toBe(200);
    expect(await here(laptop2)).toHaveLength(2);
    expect((await send(nobody, "newPassword", { code, password: word() })).status).toBe(400);
    expect((await send(nobody, "login", { email: "us@example.com", password: pass.first })).status).toBe(401);
    expect(nobody.size).toBe(0);
  });
  it("turns away a real login that isn't the course's", async () => {
    const id = "00000000-0000-0000-0000-0000000000ff", password = word();
    fake.users.set(id, { id, email: "x@example.com", password });
    expect((await send(nobody, "login", { email: "x@example.com", password })).status).toBe(403);
    expect(nobody.size).toBe(0);
  });
  it("doesn't believe an edited cookie", async () => {
    const [name, value] = [...laptop][0]!;
    const cookie = (s: object) => new Map([[name, `base64-${Buffer.from(JSON.stringify(s)).toString("base64url")}`]]);
    const s = JSON.parse(Buffer.from(value.replace("base64-", ""), "base64url").toString());
    expect(await here(cookie(s))).toHaveLength(2);
    const [h, p, sig] = s.access_token.split(".");
    const claims = JSON.parse(Buffer.from(p, "base64url").toString());
    const forged = `${h}.${Buffer.from(JSON.stringify({ ...claims, exp: claims.exp + 9999 })).toString("base64url")}.${sig}`;
    expect(await here(cookie({ ...s, access_token: forged }))).toBeNull();
  });
});

describe("once signed in", () => {
  it("either profile can be renamed", async () => {
    const [, b] = (await here(laptop))!;
    expect((await send(laptop, "profile", { id: b!.id, name: "Deux", trophy: "Headphones" })).status).toBe(200);
    expect(await here(laptop)).toMatchObject([{ name: "One" }, { name: "Deux", trophy: "Headphones" }]);
  });
  it("signed-out visitors reach nothing", async () => {
    for (const r of ["active", "connect", "remove"] as const) expect((await send(nobody, r, { provider: "deepseek" })).status, r).toBe(401);
    expect((await send(nobody, "profile", { id: "00000000-0000-4000-8000-000000000000", name: "X", trophy: "" })).status).toBe(401);
    expect((await send(nobody, "tutor", { day: 1, question: 0, messages: [{ role: "user", content: "hi" }] })).status).toBe(401);
  });
  it("AI settings live in the database, with the key encrypted", async () => {
    const { aiSettings } = await import("@/server/ai");
    await aiSettings().save("deepseek", "sk-very-secret-1234", "m", ["m"]);
    const { rows } = await fake.db.query("select data::text as t from app_settings");
    expect((rows[0] as { t: string }).t).toContain("1234");
    expect((rows[0] as { t: string }).t).not.toContain("very-secret");
    expect((await aiSettings().activeConnection())?.key).toBe("sk-very-secret-1234");
    expect((await send(laptop, "remove", { provider: "deepseek" })).settings.active).toBeNull();
    expect(await send(laptop, "tutor", { day: 1, question: 0, messages: [{ role: "user", content: "hi" }] })).toEqual({ status: 200, reply: null });
  });
});

describe("page protection", () => {
  const visit = async (path: string, who: Jar, host = "127.0.0.1:3000") => {
    const { proxy } = await import("@/proxy");
    const cookie = [...who].map(([k, v]) => `${k}=${v}`).join("; ");
    return (await proxy(new NextRequest(`http://${host}${path}`, { headers: { cookie, host } }))).headers.get("location");
  };
  it("sends signed-out visitors to the login page, at the same address, and lets the course login through", async () => {
    for (const p of ["/", "/profiles", "/tutor", "/settings/ai", "/loginx"]) {
      expect(await visit(p, nobody), p).toBe("http://127.0.0.1:3000/login");
      expect(await visit(p, laptop), p).toBeNull();
    }
    expect(await visit("/", nobody, "localhost:3000")).toBe("http://localhost:3000/login");
    for (const p of ["/login", "/new-password", "/setup"]) expect(await visit(p, nobody), p).toBeNull();
  });
});
