// Runs the real migrations in a small local Postgres, set up like Supabase, then tries to break the access rules.
import { readdirSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";

const A = "00000000-0000-0000-0000-00000000000a", B = "00000000-0000-0000-0000-00000000000b", X = "00000000-0000-0000-0000-0000000000ff";
const TABLES = ["profiles", "sessions", "quiz_answers", "journal_entries", "accounts", "replays", "trades"];
let db: PGlite;

beforeAll(async () => {
  db = new PGlite();
  // Supabase hands these roles full access to new tables by default, so start from that worst case.
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth; create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as
      $$ select nullif(current_setting('request.jwt.claims', true)::json ->> 'sub', '')::uuid $$;
    grant usage on schema auth, public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;`);
  for (const f of readdirSync("supabase/migrations").sort()) await db.exec(readFileSync(`supabase/migrations/${f}`, "utf8"));
  await db.exec(`
    insert into auth.users values ('${A}'), ('${B}'), ('${X}');
    insert into public.profiles (id, seat, display_name, is_owner) values ('${A}', 'a', 'One', true), ('${B}', 'b', 'Two', false);
    insert into public.accounts (learner_id, kind, start_balance, balance) values ('${A}', 'career', 100, 100), ('${B}', 'career', 100, 100);
    insert into public.replays (id, learner_id, day, activity, symbol, source, chart, setup) values ('${A}', '${A}', 1, 'market', 'EURUSD', 'simulated', '[]', '{}');
    insert into public.trades (learner_id, replay_id, trade_key, side, lots, net, score, checks, detail) values ('${A}', '${A}', 't1', 'buy', 0.01, -1, 100, '{}', '{}');
    insert into public.sessions (learner_id, day) values ('${A}', 1), ('${B}', 1);
    insert into public.quiz_answers (learner_id, day, question, choice, correct) values ('${B}', 1, 'q1', 1, true);
    insert into public.journal_entries (learner_id, day, prompt, body) values ('${B}', 1, 'p', 'mine');
    insert into public.app_settings values ('ai', '{"sealed":"x"}');`);
}, 60_000);
beforeEach(() => db.exec("reset role"));

/** Runs one statement as someone, undoes it, and returns the number of rows it touched. */
async function as(who: string | null, sql: string): Promise<number> {
  let rows = -1;
  await db.transaction(async (tx) => {
    await tx.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify(who ? { sub: who } : {})]);
    await tx.exec(`set local role ${who ? "authenticated" : "anon"}`);
    const r = await tx.query(sql);
    rows = /^\s*select/i.test(sql) ? r.rows.length : (r.affectedRows ?? 0);
    await tx.rollback();
  });
  return rows;
}
const denied = (who: string | null, sql: string) => expect(as(who, sql), sql).rejects.toThrow(/permission denied|row-level security/);

describe("reading", () => {
  it("each learner sees both people's progress", async () => {
    for (const who of [A, B]) {
      expect(await as(who, "select id from profiles")).toBe(2);
      expect(await as(who, "select day from sessions")).toBe(2);
      expect(await as(who, "select id from accounts")).toBe(2);
      expect(await as(who, "select id from trades")).toBe(1);
    }
  });
  it("a signed-in stranger sees nothing, and someone not signed in is refused", async () => {
    for (const t of TABLES) {
      expect(await as(X, `select * from ${t}`), t).toBe(0);
      await denied(null, `select * from ${t}`);
    }
  });
  it("nobody but the server can see the saved AI keys", async () => {
    for (const who of [A, B, X, null]) await denied(who, "select * from app_settings");
  });
});

describe("writing", () => {
  it("you can save your own session, name, answers and journal", async () => {
    expect(await as(B, `update sessions set beat = 2 where learner_id = '${B}'`)).toBe(1);
    expect(await as(B, `insert into sessions (learner_id, day) values ('${B}', 2)`)).toBe(1);
    expect(await as(B, `update profiles set display_name = 'New', trophy = 'Shoes' where id = '${B}'`)).toBe(1);
    expect(await as(B, `insert into quiz_answers (learner_id, day, question, choice, correct) values ('${B}', 1, 'q', 1, true)`)).toBe(1);
    expect(await as(B, `insert into journal_entries (learner_id, day, prompt, body) values ('${B}', 1, 'p', 'hello')`)).toBe(1);
    expect(await as(B, `update journal_entries set body = 'edited'`)).toBe(1);
  });
  it("you can't touch your partner's", async () => {
    expect(await as(A, `update sessions set beat = 9 where learner_id = '${B}'`)).toBe(0);
    expect(await as(A, `update profiles set display_name = 'Ha' where id = '${B}'`)).toBe(0);
    expect(await as(A, `update journal_entries set body = 'Ha'`)).toBe(0);
    await denied(A, `insert into sessions (learner_id, day) values ('${B}', 3)`);
    await denied(A, `insert into quiz_answers (learner_id, day, question, choice, correct) values ('${B}', 1, 'q', 1, false)`);
    await denied(A, `insert into journal_entries (learner_id, day, prompt, body) values ('${B}', 1, 'p', 'fake')`);
    await denied(A, `update sessions set learner_id = '${B}', day = 9 where learner_id = '${A}'`);
  });
  it("nobody can write their own scores, balances or replays, or make themselves the owner", async () => {
    await denied(A, "update trades set score = 100");
    await denied(A, `insert into trades (learner_id, trade_key, side, lots, net, score, checks, detail) values ('${A}', 'x', 'buy', 1, 999, 100, '{}', '{}')`);
    await denied(A, "update accounts set balance = 1000000");
    await denied(A, "update replays set decisions = '[]'");
    await denied(B, `update profiles set is_owner = true where id = '${B}'`);
    await denied(B, `update profiles set seat = 'a' where id = '${B}'`);
  });
  it("nobody can delete anything, and a stranger can't add themselves", async () => {
    for (const t of TABLES) await denied(A, `delete from ${t}`);
    await denied(X, `insert into profiles (id, seat, display_name) values ('${X}', 'a', 'Me')`);
    await denied(X, `insert into sessions (learner_id, day) values ('${X}', 1)`).catch(() =>
      expect(as(X, `insert into sessions (learner_id, day) values ('${X}', 1)`)).rejects.toThrow(/foreign key/));
  });
});

describe("the database's own checks", () => {
  it("allows only two learners and one owner", async () => {
    await expect(db.exec(`insert into profiles (id, seat, display_name) values ('${X}', 'c', 'Three')`)).rejects.toThrow(/check/);
    await expect(db.exec(`insert into profiles (id, seat, display_name) values ('${X}', 'a', 'Three')`)).rejects.toThrow(/unique/);
    await expect(db.exec(`update profiles set is_owner = true where seat = 'b'`)).rejects.toThrow(/unique/);
  });
  it("won't attach a trade to the other person's replay", async () => {
    await expect(db.exec(`insert into trades (learner_id, replay_id, trade_key, side, lots, net, score, checks, detail) values ('${B}', '${A}', 'z', 'buy', 1, 0, 0, '{}', '{}')`)).rejects.toThrow(/foreign key/);
  });
  it("every table has row rules switched on", async () => {
    const r = await db.query("select relname from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity");
    expect(r.rows).toEqual([]);
  });
});
