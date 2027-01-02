// A stand-in for the parts of Supabase this app calls, on this computer only. Real database rules, pretend login service.
import { generateKeyPairSync, randomBytes, randomUUID, sign, verify } from "node:crypto";
import { createServer, type IncomingMessage } from "node:http";
import type { AddressInfo } from "node:net";
import { testDatabase } from "./database.ts";

type User = { id: string; email: string; password?: string };
class Fail extends Error {
  constructor(readonly status: number, readonly code: string, message = code) { super(message); }
}

export async function fakeSupabase(port = 0) {
  const db = await testDatabase();
  const keys = { publishable: "sb_publishable_test", secret: "sb_secret_test" };
  const users = new Map<string, User>(), codes = new Map<string, string>(), refresh = new Map<string, string>();
  const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
  const b64 = (v: object) => Buffer.from(JSON.stringify(v)).toString("base64url");
  let url = "";

  const session = (user: User) => {
    const now = Math.floor(Date.now() / 1000), body = `${b64({ alg: "ES256", typ: "JWT", kid: "k1" })}.${b64({
      sub: user.id, email: user.email, role: "authenticated", aud: "authenticated", iss: `${url}/auth/v1`, iat: now, exp: now + 3600, session_id: randomUUID() })}`;
    const token = `${body}.${sign("sha256", Buffer.from(body), { key: privateKey, dsaEncoding: "ieee-p1363" }).toString("base64url")}`;
    const refresh_token = randomBytes(9).toString("hex");
    refresh.set(refresh_token, user.id);
    return { access_token: token, token_type: "bearer", expires_in: 3600, expires_at: now + 3600, refresh_token, user: shown(user) };
  };
  const shown = (u: User) => ({ id: u.id, email: u.email, aud: "authenticated", role: "authenticated", app_metadata: {}, user_metadata: {}, created_at: "2026-12-24T00:00:00Z" });
  const signedIn = (req: IncomingMessage): string | null => {
    const parts = (req.headers.authorization ?? "").replace("Bearer ", "").split(".");
    if (parts.length !== 3) return null;
    const ok = verify("sha256", Buffer.from(`${parts[0]}.${parts[1]}`), { key: publicKey, dsaEncoding: "ieee-p1363" }, Buffer.from(parts[2]!, "base64url"));
    if (!ok) throw new Fail(401, "bad_jwt");
    return JSON.parse(Buffer.from(parts[1]!, "base64url").toString()).sub;
  };
  const byEmail = (email: string) => [...users.values()].find((u) => u.email === email);
  const need = (u: User | undefined, f: Fail) => { if (!u) throw f; return u; };

  async function auth(req: IncomingMessage, path: string, query: URLSearchParams, body: any) {
    if (path === "/.well-known/jwks.json") return { keys: [{ ...publicKey.export({ format: "jwk" }), kid: "k1", alg: "ES256", use: "sig", key_ops: ["verify"] }] };
    if (path === "/token" && query.get("grant_type") === "password") {
      const u = byEmail(body.email);
      if (!u?.password || u.password !== body.password) throw new Fail(400, "invalid_credentials");
      return session(u);
    }
    if (path === "/token") return session(need(users.get(refresh.get(body.refresh_token) ?? ""), new Fail(400, "refresh_token_not_found")));
    if (path === "/verify") {
      const u = need(users.get(codes.get(body.token_hash) ?? ""), new Fail(403, "otp_expired"));
      codes.delete(body.token_hash);
      return session(u);
    }
    if (path === "/logout") return null;
    if (path === "/user") {
      const u = need(users.get(signedIn(req) ?? ""), new Fail(403, "user_not_found"));
      if (req.method === "PUT") u.password = body.password;
      return shown(u);
    }
    if (req.headers.apikey !== keys.secret) throw new Fail(403, "not_admin");
    if (path === "/admin/users") {
      if (byEmail(body.email)) throw new Fail(422, "email_exists");
      const u: User = { id: randomUUID(), email: body.email, password: body.password };
      users.set(u.id, u);
      await db.query("insert into auth.users values ($1)", [u.id]);
      return shown(u);
    }
    if (path === "/admin/generate_link") {
      const u = need(byEmail(body.email), new Fail(404, "user_not_found"));
      const code = randomBytes(28).toString("hex");
      for (const [k, id] of codes) if (id === u.id) codes.delete(k);
      codes.set(code, u.id);
      return { ...shown(u), hashed_token: code, action_link: "", email_otp: "000000", redirect_to: "", verification_type: body.type };
    }
    const u = need(users.get(path.replace("/admin/users/", "")), new Fail(404, "user_not_found"));
    if (req.method !== "DELETE") return shown(u);
    users.delete(u.id);
    await db.query("delete from auth.users where id = $1", [u.id]);
    return shown(u);
  }

  async function rest(req: IncomingMessage, table: string, query: URLSearchParams, body: any) {
    const word = (s: string) => { if (!/^[a-z_]+$/.test(s)) throw new Fail(400, "stand_in", `Not supported here: ${s}`); return s; };
    const sub = signedIn(req), role = sub ? "authenticated" : req.headers.apikey === keys.secret ? "service_role" : req.headers.apikey === keys.publishable ? "anon" : null;
    if (!role) throw new Fail(401, "bad_key");
    const args: unknown[] = [], arg = (v: unknown) => `$${args.push(v)}`;
    const cols = (query.get("select") ?? "").split(",").filter(Boolean).map(word).join(",");
    const where = [...query].filter(([k]) => !["select", "on_conflict", "columns", "order"].includes(k)).map(([k, v]) => {
      if (/^in\.\([\d,]+\)$/.test(v)) return `${word(k)} in ${v.slice(3)}`;
      if (/^lt\.\d+$/.test(v)) return `${word(k)} < ${v.slice(3)}`;
      if (v.startsWith("not.like.")) return `${word(k)} not like ${arg(v.slice(9))}`;
      if (!v.startsWith("eq.")) throw new Fail(400, "stand_in", `Not supported here: ${v}`);
      return `${word(k)} = ${arg(v.slice(3))}`;
    });
    const [sort, way] = (query.get("order") ?? "").split("."), order = sort ? ` order by ${word(sort)} ${way === "desc" ? "desc" : "asc"}` : "";
    const only = where.length ? ` where ${where.join(" and ")}` : "", back = cols ? ` returning ${cols}` : "", rows = body ? [body].flat() : [], names = Object.keys(rows[0] ?? {}).map(word);
    // Database functions, such as save_lesson. Named arguments, sent as text and turned into each argument's own type.
    if (table.startsWith("rpc/")) {
      const names = Object.keys(body).map(word), fn = word(table.slice(4));
      const { rows } = await db.query<{ args: string }>("select pg_get_function_identity_arguments(p.oid) as args from pg_proc p where proname = $1", [fn]);
      if (!rows[0]) throw new Fail(404, "PGRST202", "No such function");
      const types = new Map(rows[0].args.split(", ").map((a) => [a.split(" ")[0]!, a.split(" ").slice(1).join(" ")]));
      const list = names.map((n) => {
        const type = types.get(n);
        if (!type) throw new Fail(404, "PGRST202", `No argument ${n}`);
        const v = body[n];
        return `${n} => ${arg(type === "jsonb" ? JSON.stringify(v) : Array.isArray(v) ? `{${v.join(",")}}` : v === null ? null : String(v))}::text::${type}`;
      });
      return run(`select * from public.${fn}(${list.join(", ")})`);
    }
    let sql = `select ${cols || "*"} from public.${word(table)}${only}${order} limit 1000`;
    if (req.method === "PATCH") sql = `update public.${word(table)} set ${names.map((n) => `${n} = ${arg(body[n])}`).join(", ")}${only}${back}`;
    if (req.method === "POST") {
      const merge = String(req.headers.prefer).includes("merge-duplicates") ? ` on conflict (${word(query.get("on_conflict") ?? "name")}) do update set ${names.map((n) => `${n} = excluded.${n}`).join(", ")}` : "";
      sql = `insert into public.${word(table)} (${names.join(", ")}) values ${rows.map((r) => `(${names.map((n) => arg(r[n])).join(", ")})`).join(", ")}${merge}${back}`;
    }
    return run(sql);

    async function run(text: string) {
      try {
        return await db.transaction(async (tx) => {
          await tx.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify(sub ? { sub } : {})]);
          await tx.exec(`set local role ${role}`);
          return (await tx.query(text, args)).rows;
        });
      } catch (e: any) {
        throw new Fail(e.code === "42501" ? 403 : e.code === "23505" ? 409 : 400, e.code ?? "unknown", e.message);
      }
    }
  }

  const server = createServer(async (req, res) => {
    const reply = (status: number, value: unknown) => { res.writeHead(status, { "content-type": "application/json" }); res.end(value === null ? undefined : JSON.stringify(value)); };
    try {
      let text = "";
      for await (const part of req) text += part;
      const { pathname, searchParams } = new URL(req.url!, url), body = text ? JSON.parse(text) : undefined;
      const out = pathname.startsWith("/auth/v1") ? await auth(req, pathname.slice(8), searchParams, body) : await rest(req, pathname.replace("/rest/v1/", ""), searchParams, body);
      reply(out === null ? 204 : req.method === "POST" && pathname.startsWith("/rest") ? 201 : 200, out);
    } catch (e) {
      const f = e instanceof Fail ? e : new Fail(500, "stand_in", String(e));
      reply(f.status, { code: f.code, error_code: f.code, msg: f.message, message: f.message });
    }
  });
  await new Promise<void>((r) => server.listen(port, "127.0.0.1", r));
  url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  return { url, keys, db, users, close: () => new Promise((r) => { server.closeAllConnections(); server.close(r); }) };
}
