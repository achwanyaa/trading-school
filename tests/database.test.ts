// Runs the real migrations in a small local Postgres, set up like Supabase, then tries to break the access rules.
import type { PGlite } from "@electric-sql/pglite";
import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { testDatabase } from "./support/database.ts";

// US is the shared course login. X is some other login. A and B are the two profiles.
const US = "00000000-0000-0000-0000-000000000001", X = "00000000-0000-0000-0000-0000000000ff";
const A = "00000000-0000-0000-0000-00000000000a", B = "00000000-0000-0000-0000-00000000000b";
const TABLES = ["profiles", "sessions", "quiz_answers", "journal_entries", "accounts", "replays", "trades"];
const trade = (who: string, replay: string, key: string, score: number) =>
  `insert into public.trades (learner_id, replay_id, trade_key, side, lots, net, score, checks, detail) values ('${who}', '${replay}', '${key}', 'buy', 0.01, -1, ${score}, '{}', '{}')`;
let db: PGlite;

beforeAll(async () => {
  db = await testDatabase();
  await db.exec(`
    insert into auth.users values ('${US}'), ('${X}');
    insert into public.course_login (user_id) values ('${US}');
    insert into public.profiles (id, seat, display_name) values ('${A}', 'a', 'One'), ('${B}', 'b', 'Two');
    insert into public.accounts (learner_id, kind, start_balance, balance) values ('${A}', 'career', 100, 100), ('${B}', 'career', 100, 100);
    insert into public.replays (id, learner_id, day, activity, symbol, source, chart, setup) values ('${A}', '${A}', 1, 'market', 'EURUSD', 'simulated', '[]', '{}');
    ${trade(A, A, "t1", 100)}; ${trade(A, A, "t2", 61)};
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

describe("the course login", () => {
  it("sees both profiles and saves progress for either", async () => {
    expect(await as(US, "select id from profiles")).toBe(2);
    expect(await as(US, "select day from sessions")).toBe(2);
    for (const who of [A, B]) {
      expect(await as(US, `update sessions set finished_at = now() where learner_id = '${who}'`)).toBe(1);
      expect(await as(US, `insert into sessions (learner_id, day) values ('${who}', 2)`)).toBe(1);
      expect(await as(US, `update profiles set display_name = 'New', trophy = 'Shoes' where id = '${who}'`)).toBe(1);
      expect(await as(US, `insert into quiz_answers (learner_id, day, question, choice, correct) values ('${who}', 1, 'q', 1, true)`)).toBe(1);
      expect(await as(US, `insert into journal_entries (learner_id, day, prompt, body) values ('${who}', 1, 'new', 'hello')`)).toBe(1);
    }
    expect(await as(US, `update journal_entries set body = 'edited'`)).toBe(1);
  });
  it("gets each profile's average score", async () => {
    const r = await db.query("select learner_id, average, trades from trade_scores");
    expect(r.rows).toEqual([{ learner_id: A, average: 81, trades: 2 }]);
    expect(await as(US, "select average from trade_scores")).toBe(1);
  });
  it("can't write scores, balances or replays, or change seats", async () => {
    await denied(US, "update trades set score = 100");
    await denied(US, trade(A, A, "x", 100));
    await denied(US, "update accounts set balance = 1000000");
    await denied(US, "update replays set decisions = '[]'");
    await denied(US, `update profiles set seat = 'a' where id = '${B}'`);
    await denied(US, "insert into profiles (seat, display_name) values ('a', 'Me')");
  });
  it("can't delete anything", async () => {
    for (const t of TABLES) await denied(US, `delete from ${t}`);
  });
});

describe("everyone else", () => {
  it("another login sees nothing and changes nothing", async () => {
    for (const t of [...TABLES, "trade_scores"]) expect(await as(X, `select * from ${t}`), t).toBe(0);
    expect(await as(X, "update sessions set finished_at = now()")).toBe(0);
    expect(await as(X, "update profiles set display_name = 'Ha'")).toBe(0);
    expect(await as(X, "update journal_entries set body = 'Ha'")).toBe(0);
    await denied(X, `insert into sessions (learner_id, day) values ('${A}', 3)`);
    await denied(X, `insert into quiz_answers (learner_id, day, question, choice, correct) values ('${A}', 1, 'q', 1, true)`);
    await denied(X, `insert into journal_entries (learner_id, day, prompt, body) values ('${A}', 1, 'p', 'x')`);
    await denied(X, `insert into course_login (user_id) values ('${X}')`);
  });
  it("someone not signed in is refused", async () => {
    for (const t of [...TABLES, "trade_scores"]) await denied(null, `select * from ${t}`);
  });
  it("nobody but the server sees the AI keys or which login is the course's", async () => {
    for (const who of [US, X, null]) for (const t of ["app_settings", "course_login"]) await denied(who, `select * from ${t}`);
  });
});

describe("saving a lesson", () => {
  const P1 = "00000000-0000-4000-8000-000000000001", P2 = "00000000-0000-4000-8000-000000000002";
  const save = (writer: string, seq: number, version: number, beat: number) =>
    `select * from save_lesson(1::smallint, false, ${beat}::smallint, 60000, true, '{}', ${version}, '${writer}', ${seq})`;
  it("keeps the newest save, whichever order they arrive in, and stops two pages overwriting each other", async () => {
    await db.transaction(async (tx) => {
      await tx.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub: US })]);
      await tx.exec("set local role authenticated");
      const v = async (sql: string) => (await tx.query<{ version: number }>(sql)).rows[0]?.version ?? null;
      expect(await v(save(P1, 1, 0, 1))).toBe(1);
      expect(await v(save(P1, 3, 1, 3))).toBe(2);
      expect(await v(save(P1, 2, 1, 2)), "an older save arriving late").toBeNull();
      expect(await v(save(P2, 1, 1, 9)), "another laptop with an old copy").toBeNull();
      expect((await tx.query("select beat from lesson_progress")).rows).toEqual([{ beat: 3 }]);
      expect(await v(save(P2, 1, 2, 4)), "another laptop that loaded the newest").toBe(3);
      expect(await v(save(P1, 4, 2, 5)), "the first laptop is now behind").toBeNull();
      await tx.rollback();
    });
  });
  it("keeps one learner's own lesson apart from the shared one", async () => {
    await db.transaction(async (tx) => {
      await tx.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify({ sub: US })]);
      await tx.exec("set local role authenticated");
      await tx.query(save(P1, 1, 0, 1));
      await tx.query(save(P2, 1, 0, 7).replace(/\)$/, ", 'c')"));
      expect((await tx.query("select room, beat, version from lesson_progress order by room")).rows).toEqual([{ room: "all", beat: 1, version: 1 }, { room: "c", beat: 7, version: 1 }]);
      await tx.rollback();
    });
  });
  it("is closed to other logins", async () => {
    await denied(X, save(P1, 1, 0, 1));
    await denied(null, save(P1, 1, 0, 1));
    expect(await as(X, "select * from lesson_progress")).toBe(0);
  });
});

describe("the database's own checks", () => {
  it("allows three profiles and one course login", async () => {
    await expect(db.exec("insert into profiles (seat, display_name) values ('d', 'Four')")).rejects.toThrow(/check/);
    await expect(db.exec("insert into profiles (seat, display_name) values ('a', 'Three')")).rejects.toThrow(/unique/);
    await expect(db.exec(`insert into course_login (user_id) values ('${X}')`)).rejects.toThrow(/unique/);
    await expect(db.exec(`insert into course_login (only_one, user_id) values (false, '${X}')`)).rejects.toThrow(/check/);
  });
  it("takes each replay once, whether played alone or together", async () => {
    const replay = (who: string) => `insert into replays (learner_id, day, activity, symbol, source, chart, setup) values (${who}, 2, 'x', 'EURUSD', 'simulated', '[]', '{}')`;
    await db.transaction(async (tx) => {
      await tx.exec(`${replay(`'${A}'`)}; ${replay(`'${B}'`)}; ${replay("null")}`);
      await expect(tx.exec(replay("null"))).rejects.toThrow(/unique/);
      await tx.rollback();
    });
  });
  it("keeps everyone's progress if the login is replaced", async () => {
    await db.transaction(async (tx) => {
      await tx.exec(`delete from auth.users where id = '${US}'`);
      expect((await tx.query("select 1 from course_login")).rows).toHaveLength(0);
      expect((await tx.query("select 1 from sessions")).rows).toHaveLength(2);
      await tx.rollback();
    });
  });
  it("every table has row rules switched on", async () => {
    const r = await db.query("select relname from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity");
    expect(r.rows).toEqual([]);
  });
});
