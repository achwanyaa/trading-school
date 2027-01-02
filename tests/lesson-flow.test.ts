// Plays lessons through the real routes, against the stand-in Supabase with the real tables and rules.
import { randomBytes, randomUUID } from "node:crypto";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { lessonFor } from "@/content/lessons";
import { ledElsewhere, pause, resume, start, timeLeft, wake } from "@/lib/lesson/clock";
import { cheapestHour, spreadDay } from "@/lib/lesson/hunt";
import { chartFor, recentMove } from "@/lib/lesson/run";
import { paperFor } from "@/lib/lesson/exam";
import { needsOthers, seatsIn, userFrom, usersFrom } from "@/lib/lesson/rooms";
import { questionsFor } from "@/lib/lesson/share";
import { emptyState, type LessonState, type SavedRun } from "@/lib/lesson/state";
import { type ReplaySpec, type Seat, type Step, stepsIn } from "@/lib/lesson/types";
import { twoAccounts } from "@/app/lesson/[day]/openers";
import { fakeSupabase } from "./support/fake-supabase.ts";

const jar = new Map<string, string>();
let signedOut = false;
vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({ cookies: async () => ({ getAll: () => (signedOut ? [] : [...jar].map(([name, value]) => ({ name, value }))), set: (n: string, v: string) => jar.set(n, v) }) }));

let fake: Awaited<ReturnType<typeof fakeSupabase>>;
const ROUTES = { setup: () => import("@/app/api/setup/route"), open: () => import("@/app/api/lesson/open/route"), save: () => import("@/app/api/lesson/save/route"), watch: () => import("@/app/api/lesson/watch/route"), finish: () => import("@/app/api/lesson/finish/route"), user: () => import("@/app/api/user/route") };
async function send(route: keyof typeof ROUTES, body: unknown) {
  const res = await (await ROUTES[route]()).POST(new Request("http://x/", { method: "POST", headers: { host: "127.0.0.1:3000", origin: "http://127.0.0.1:3000", "content-type": "application/json" }, body: JSON.stringify(body) }));
  return { status: res.status, ...(await res.json()) };
}
const rows = async (sql: string) => (await fake.db.query<any>(sql)).rows;
const writer = randomUUID();
let seq = 0;
const save = (day: number, state: LessonState, more: object = {}) =>
  send("save", { day, beat: lessonFor(day)!.beats.length - 1, leftMs: 60_000, running: false, state, version: 0, writer, seq: ++seq, ...more });
const on = (date: string) => vi.setSystemTime(new Date(`${date}T15:00:00Z`));

beforeAll(async () => {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date() });
  fake = await fakeSupabase();
  vi.stubEnv("SUPABASE_URL", fake.url);
  vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", fake.keys.publishable);
  vi.stubEnv("SUPABASE_SECRET_KEY", fake.keys.secret);
  on("2026-12-28");
  expect((await send("setup", { nameA: "One", trophyA: "", nameB: "Two", trophyB: "", email: "us@example.com", password: randomBytes(9).toString("hex") })).status).toBe(200);
}, 60_000);
afterAll(async () => { vi.useRealTimers(); vi.unstubAllEnvs(); await fake?.close(); });
beforeEach(() => { signedOut = false; });
/** The course runs into January, so the sign-in from December has to be renewed. */
const renew = async () => {
  const { userClient } = await import("@/server/supabase");
  await (await userClient()).auth.refreshSession();
};

const quizState = (day: number, here: Seat[], wrong: string[] = []): LessonState => {
  const s = emptyState(here);
  for (const step of stepsIn(lessonFor(day)!)) if (step.activity === "quiz") {
    s.quiz[step.id] = Object.fromEntries(here.map((seat) => [seat, Object.fromEntries(questionsFor(step, seat).today.map((q) => [q.id, { first: wrong.includes(q.id) ? (q.answer + 1) % q.options.length : q.answer, last: q.answer }]))]));
  }
  return s;
};
const runOf = (day: number, id: string) => { const s = stepsIn(lessonFor(day)!).find((x) => x.id === id); if (s?.activity !== "replay") throw new Error(id); return s.run; };
/** Follows the practice rule with a 9-pip stop. */
function trades(run: ReplaySpec, seat: Seat | null, when: number[], at: number): SavedRun {
  const candles = chartFor(run, seat, 0);
  return { attempt: 0, at, vetoes: [], actions: when.map((w, i) => {
    const buy = recentMove(run, candles, w)! > 0, k = candles[w]!, e = buy ? k.ask.c : k.bid.c, s = buy ? 1 : -1;
    return { type: "open", id: `t${i + 1}`, at: w, side: buy ? "buy" : "sell", lots: 0.01, stop: Number((e - s * 0.0009).toFixed(5)), target: Number((e + s * 0.0009).toFixed(5)) };
  }) };
}

describe("the clock", () => {
  it("runs, pauses and stops at zero", () => {
    const c = start({ leftMs: 10_000, since: null }, 1000);
    expect(timeLeft(c, 5000)).toBe(6000);
    expect(pause(c, 5000)).toEqual({ leftMs: 6000, since: null });
    expect(timeLeft(c, 99_000)).toBe(0);
  });
  it("knows when another laptop is leading", () => {
    const saved = { left_ms: 60_000, running_since: "2027-01-04T15:00:00Z", writer: "other" }, t = Date.parse(saved.running_since);
    expect(ledElsewhere(saved, [], t + 5000)).toBe(true);
    expect(ledElsewhere(saved, ["other"], t + 5000)).toBe(false); // The same tab, refreshed.
    expect(ledElsewhere(saved, [], t + 45_000)).toBe(false); // Closed a while ago.
    expect(ledElsewhere({ ...saved, running_since: null }, [], t + 5000)).toBe(false);
  });
  it("carries on after a refresh, and comes back paused after a closed laptop", () => {
    const saved = { left_ms: 60_000, running_since: "2027-01-04T15:00:00Z" }, t = Date.parse(saved.running_since);
    expect(resume(saved, t + 4000)).toEqual({ leftMs: 56_000, since: t + 4000 });
    expect(resume(saved, t + 3_600_000)).toEqual({ leftMs: 60_000, since: null });
    expect(resume({ left_ms: 5, running_since: null }, t)).toEqual({ leftMs: 5, since: null });
  });
  it("doesn't count the time a laptop slept", () => {
    const c = { leftMs: 600_000, since: 0 };
    expect(wake(c, 10_000, 70_000)).toBe(c);
    expect(wake(c, 10_000, 4_000_000)).toEqual({ leftMs: 590_000, since: null });
  });
});

describe("numbers the screens promise", () => {
  it("Tuesday's opening: Amani makes $30 and Baraka is closed during the dip", () => {
    const [amani, baraka] = twoAccounts().runs;
    expect(amani!.balance).toBeCloseTo(230, 6);
    expect(baraka!.trades[0]).toMatchObject({ reason: "stop_out" });
    expect(baraka!.balance).toBeCloseTo(68.75, 6);
    expect(baraka!.trades[0]!.closedAt).toBeLessThan(30);
  });
  it("Wednesday's hidden day has one cheapest hour, in the evening in Nairobi", () => {
    const hunt = stepsIn(lessonFor(3)!).find((s) => s.activity === "hour_hunt")!;
    const day = spreadDay((hunt as { seed: number }).seed), best = cheapestHour(day);
    expect(day.filter((x) => x === day[best])).toHaveLength(1);
    expect(best).toBeGreaterThanOrEqual(14);
    expect(best).toBeLessThanOrEqual(18);
    expect(day.indexOf(Math.max(...day))).toBe(1);
  });
});

describe("before the course", () => {
  it("a trial run saves its place but records nothing", async () => {
    const s = quizState(1, ["a", "b"]);
    expect(await save(1, s, { beat: 2 })).toMatchObject({ status: 200, version: 1 });
    expect((await send("finish", { day: 1 })).status, "not at the end yet").toBe(400);
    const o = await send("open", { day: 1 });
    expect(o.saved).toMatchObject({ beat: 2, left_ms: 60_000, running_since: null, state: s });
    await save(1, s);
    expect(await send("finish", { day: 1 })).toEqual({ status: 200, recorded: false, retake: [] });
    expect(await rows("select * from sessions")).toEqual([]);
    expect(await rows("select * from quiz_answers")).toEqual([]);
  });
  it("refuses signed-out visitors, unwritten days and a broken state", async () => {
    expect((await send("open", { day: 7 })).status, "a rest day").toBe(404);
    expect((await save(1, { ...emptyState(["a"]), here: ["z"] } as never)).status).toBe(400);
    expect((await save(1, emptyState(["a"]), { beat: 25 })).status).toBe(400);
    signedOut = true;
    for (const r of ["open", "finish"] as const) expect((await send(r, { day: 1 })).status).toBe(401);
    expect((await save(1, emptyState(["a"]))).status).toBe(401);
  });
});

describe("the first three days", () => {
  it("Day 1: starts clean, records first answers and journals once, and opens day 2 the moment it's done", async () => {
    on("2027-01-01");
    await renew();
    expect((await send("open", { day: 1 })).saved, "the trial isn't carried over").toBeNull();
    expect((await send("open", { day: 2 })).owed).toEqual({ a: [1], b: [1] });
    expect(await save(2, emptyState(["a"]))).toMatchObject({ status: 403, error: "One has Day 1 to do first." });
    const s = quizState(1, ["a", "b"], ["d1-q3"]);
    s.quiz["d1-quiz"]!.b!["d1-q3"]!.first = 1;
    s.journal["d1-journal"] = { a: ["Spread surprised me"], b: ["  "] };
    s.runs["d1-market:a"] = { attempt: 2, at: 200, vetoes: [], earned: [0], actions: [{ type: "open", id: "t1", at: 130, side: "buy", lots: 0.1 }, { type: "close", id: "t1", at: 150 }] };
    await save(1, s);
    expect(await send("finish", { day: 1 })).toEqual({ status: 200, recorded: true, retake: [] });
    expect(await rows("select count(*)::int n, count(*) filter (where correct)::int ok from quiz_answers")).toEqual([{ n: 8, ok: 7 }]);
    expect(await rows("select body from journal_entries")).toEqual([{ body: "Spread surprised me" }]);
    const [r] = await rows("select activity, source, jsonb_array_length(chart->'candles') as n, decisions from replays");
    expect(r).toMatchObject({ activity: "d1-market", source: "simulated", n: 201, decisions: { at: 200 } });
    expect(await rows("select * from trades"), "Monday isn't scored").toEqual([]);
    expect(await send("finish", { day: 1 }), "the first answer may have been lost on the way, so asking again is fine").toEqual({ status: 200, recorded: true, retake: [] });
    expect(await rows("select count(*)::int n from quiz_answers")).toEqual([{ n: 8 }]);
    expect((await send("open", { day: 1 })).finished).toEqual(["a", "b"]);

    // Still 1 January. The date of day 2 is only a plan, but day 3 has to wait for day 2.
    expect((await send("open", { day: 2 })).owed).toEqual({ a: [], b: [] });
    expect((await save(2, emptyState(["a", "b"]))).status).toBe(200);
    expect((await save(3, emptyState(["a", "b"]))).status).toBe(403);
    await fake.db.exec("delete from lesson_progress where day = 2");
  });

  it("Day 2: brings back missed questions, and scores each trade for whoever made it", async () => {
    on("2027-01-02");
    const o = await send("open", { day: 2 });
    expect(o.missed.a.map((q: { id: string }) => q.id)).toEqual(["d1-q3"]);
    expect(o.missed.b).toEqual([]);
    const s = quizState(2, ["a", "b"]), run = runOf(2, "d2-replay");
    s.quiz["d2-recall"]!.a!["d1-q3"] = { first: 1, last: 1 };
    s.runs["d2-replay:both"] = trades(run, null, Array.from({ length: 12 }, (_, i) => 45 + i * 60), 860);
    await save(2, s);
    expect(await send("finish", { day: 2 })).toMatchObject({ status: 200, recorded: true });
    expect(await rows("select p.seat, count(*)::int n, avg(score)::int score from trades t join profiles p on p.id = t.learner_id group by 1 order by 1")).toEqual([{ seat: "a", n: 10, score: 100 }, { seat: "b", n: 2, score: 100 }]);
    expect(await rows("select learner_id from replays where day = 2")).toEqual([{ learner_id: null }]);
    expect(await rows("select average, trades from trade_scores order by trades")).toEqual([{ average: 100, trades: 2 }, { average: 100, trades: 10 }]);
    on("2027-01-04");
    await renew();
    expect((await send("open", { day: 3 })).missed.a, "answered right on Tuesday").toEqual([]);

    // Over 1,000 wrong rounds since then don't push an old mistake out. The real database stops at 1,000 rows.
    await fake.db.exec("insert into quiz_answers (learner_id, day, question, choice, correct) select id, 4, 'd4-x:' || n, 0, false from profiles, generate_series(1, 1100) n where seat = 'b'; insert into quiz_answers (learner_id, day, question, choice, correct) select id, 3, 'd2-recall-b1', 1, false from profiles where seat = 'b'");
    expect((await send("open", { day: 5 })).missed.b.map((q: { id: string }) => q.id)).toEqual(["d2-recall-b1"]);
    await fake.db.exec("delete from quiz_answers where day = 4 or (day = 3 and question = 'd2-recall-b1')");
  });

  it("Day 3 alone: works, then the other can catch up later", async () => {
    const run = runOf(3, "d3-replay"), one = quizState(3, ["a"]);
    one.runs["d3-replay:a"] = trades(run, "a", [45, 120, 200], 400);
    await save(3, one);
    expect(await send("finish", { day: 3 })).toMatchObject({ recorded: true });
    const o = await send("open", { day: 3 });
    expect(o.finished).toEqual(["a"]);
    const two = quizState(3, ["b"]);
    two.runs["d3-replay:b"] = trades(run, "b", [45], 200);
    on("2027-01-10");
    await renew();
    await save(3, two);
    expect(await send("finish", { day: 3 })).toMatchObject({ recorded: true });
    expect(await rows("select count(*)::int n from replays where day = 3")).toEqual([{ n: 2 }]);
  });

  it("won't record impossible trades, and leaves nothing half done", async () => {
    await fake.db.exec("delete from sessions where day = 2; delete from replays where day = 2; delete from quiz_answers where day = 2");
    const run = runOf(2, "d2-replay"), s = quizState(2, ["a", "b"]);
    s.runs["d2-replay:both"] = trades(run, null, Array.from({ length: 24 }, (_, i) => 45 + i * 35), 890);
    await save(2, s);
    expect((await send("finish", { day: 2 })).status, "24 trades when 20 are allowed").toBe(400);
    s.runs["d2-replay:both"] = { ...trades(run, null, [45], 60), at: 99_999 };
    await save(2, s);
    expect((await send("finish", { day: 2 })).status).toBe(400);
    expect(await rows("select count(*)::int n from sessions where day = 2")).toEqual([{ n: 0 }]);
    // A clash partway through undoes everything before it.
    const [a] = await rows("select id from profiles where seat = 'a'");
    await fake.db.exec(`insert into quiz_answers (learner_id, day, question, choice, correct) values ('${a.id}', 2, 'd2-r1', 0, false)`);
    await save(2, quizState(2, ["a", "b"]));
    expect((await send("finish", { day: 2 })).status).toBe(500);
    expect(await rows("select count(*)::int n from sessions where day = 2")).toEqual([{ n: 0 }]);
  });

  it("the browser can't record a finish or a score by itself", async () => {
    const { userClient } = await import("@/server/supabase");
    const db = await userClient();
    expect((await db.rpc("finish_lesson", { p_day: 5, p_learners: [], p_answers: [], p_journal: [], p_replays: [], p_trades: [] })).error?.code).toBe("42501");
  });
});

describe("two laptops on one lesson", () => {
  it("lets one lead, the other follow, and either take over", async () => {
    on("2026-12-29");
    await renew();
    await fake.db.query("delete from public.lesson_progress");
    const [one, two] = [randomUUID(), randomUUID()], s = emptyState(["a", "b"]);
    const first = await save(2, s, { writer: one, running: true, beat: 1 });
    expect((await send("open", { day: 2 })).saved).toMatchObject({ writer: one, beat: 1 });

    // Laptop two is up to date, so it hears nothing until laptop one moves on.
    expect((await send("watch", { day: 2, version: first.version })).saved).toBeNull();
    const moved = await save(2, s, { writer: one, running: true, beat: 2, version: first.version });
    expect((await send("watch", { day: 2, version: first.version })).saved).toMatchObject({ version: moved.version, beat: 2 });

    // An out-of-date laptop can't overwrite. One that has the newest can take over, and then the first is refused.
    expect((await save(2, s, { writer: two, beat: 0, version: first.version })).version).toBeNull();
    const taken = await save(2, s, { writer: two, running: true, beat: 3, version: moved.version });
    expect(taken.version).toBe(moved.version + 1);
    expect((await save(2, s, { writer: one, beat: 2, version: moved.version })).version).toBeNull();
    expect((await send("watch", { day: 2, version: 0 })).saved).toMatchObject({ writer: two, beat: 3 });
  });
  it("shows nothing to someone signed out", async () => {
    signedOut = true;
    expect((await send("watch", { day: 2, version: 0 })).status).toBe(401);
  });
});

describe("a third learner", () => {
  it("joins one other for day 2, and whoever missed it does it before day 3", async () => {
    signedOut = false;
    await fake.db.exec("delete from lesson_progress; delete from sessions; delete from replays; delete from quiz_answers; delete from journal_entries; insert into profiles (seat, display_name) values ('c', 'Three'); insert into sessions (learner_id, day, finished_at) select id, 1, now() from profiles");
    on("2027-01-06");
    await renew();
    const pair = quizState(2, ["a", "c"]), team = runOf(2, "d2-replay");
    pair.runs["d2-replay:both"] = trades(team, null, Array.from({ length: 12 }, (_, i) => 45 + i * 60), 860);
    await save(2, pair, { writer: randomUUID() });
    expect(await send("finish", { day: 2 })).toMatchObject({ status: 200, recorded: true });
    expect(await rows("select p.seat, count(*)::int n from trades t join profiles p on p.id = t.learner_id group by 1 order by 1")).toEqual([{ seat: "a", n: 10 }, { seat: "c", n: 2 }]);
    expect((await send("open", { day: 2 })).finished).toEqual(["a", "c"]);

    const run = runOf(3, "d3-replay"), all = quizState(3, ["a", "b", "c"]);
    for (const seat of ["a", "b", "c"] as const) all.runs[`d3-replay:${seat}`] = trades(run, seat, [45, 120], 300);
    const refused = await save(3, all, { writer: randomUUID() });
    expect(refused).toMatchObject({ status: 403, error: "Two has Day 2 to do first." });
    expect((await send("open", { day: 3 })).owed).toEqual({ a: [], b: [2], c: [] });
    expect((await send("open", { day: 2 })).owed).toEqual({ a: [], b: [], c: [] });

    const alone = quizState(2, ["b"]);
    alone.runs["d2-replay:b"] = trades(team, "b", [45, 105], 200);
    await save(2, alone, { writer: randomUUID(), version: (await send("watch", { day: 2, version: 0 })).saved.version });
    expect(await send("finish", { day: 2 })).toMatchObject({ status: 200, recorded: true });
    expect((await save(3, all, { writer: randomUUID() })).version).toBe(1);
    expect(await send("finish", { day: 3 })).toMatchObject({ status: 200, recorded: true });
    expect(await rows("select count(distinct learner_id)::int people, count(distinct chart)::int charts from replays where day = 3")).toEqual([{ people: 3, charts: 3 }]);
  });
});

describe("someone who learns alone", () => {
  it("can take the same day at the same time without either lesson touching the other", async () => {
    await fake.db.exec("delete from lesson_progress; delete from trades; delete from replays; delete from quiz_answers; delete from journal_entries; delete from sessions; insert into sessions (learner_id, day, finished_at) select id, 1, now() from profiles");
    on("2027-01-06");
    await renew();
    const pair = quizState(2, ["a", "b"]), own = quizState(2, ["c"]), P = randomUUID(), C = randomUUID(), run = runOf(2, "d2-replay");
    expect((await save(2, pair, { writer: P, beat: 1, running: true })).version).toBe(1);
    expect((await send("open", { day: 2, room: "c" })).saved).toBeNull();
    own.runs["d2-replay:c"] = trades(run, "c", [45, 105], 200);
    expect((await save(2, own, { writer: C, room: "c" })).version).toBe(1);
    expect(await send("finish", { day: 2, room: "c" })).toMatchObject({ status: 200, recorded: true });
    expect(await rows("select p.seat from sessions s join profiles p on p.id = s.learner_id where day = 2")).toEqual([{ seat: "c" }]);

    const shared = await send("open", { day: 2 });
    expect(shared.saved).toMatchObject({ beat: 1, version: 1, writer: P });
    expect(shared.saved.state.here).toEqual(["a", "b"]);
    expect((await send("watch", { day: 2, version: 1 })).saved).toBeNull();
    pair.runs["d2-replay:both"] = trades(run, null, [45, 105], 200);
    expect((await save(2, pair, { writer: P })).version).toBe(2);
    expect(await send("finish", { day: 2 })).toMatchObject({ status: 200, recorded: true });
    expect(await rows("select count(*)::int n from sessions where day = 2")).toEqual([{ n: 3 }]);
  });

  it("does missed days first, holds nobody else up, and can't have others added", async () => {
    await fake.db.exec("delete from sessions where day = 2 and learner_id = (select id from profiles where seat = 'c')");
    expect(await save(3, quizState(3, ["c"]), { writer: randomUUID(), room: "c" })).toMatchObject({ status: 403, error: "Three has Day 2 to do first." });
    expect((await save(3, quizState(3, ["a", "b"]), { writer: randomUUID() })).version).toBe(1);
    expect((await save(2, quizState(2, ["a"]), { writer: randomUUID(), room: "c" })).status).toBe(403);
    expect((await send("open", { day: 2, room: "z" })).status).toBe(400);
  });

  it("gets a hint wherever a part needs a second person", () => {
    expect(seatsIn("all")).toEqual(["a", "b"]);
    expect(seatsIn("c")).toEqual(["c"]);
    expect(lessonFor(1)!.beats.filter(needsOthers).map((b) => b.title)).toEqual(["Before you start", "Which way do you win?", "Four words you’ll use every day", "Teach it back"]);
  });

  it("is a user of their own under the one login, next to the pair who learn together", async () => {
    const two = [{ seat: "a", name: "One" }, { seat: "b", name: "Two" }] as const, users = usersFrom([...two, { seat: "c", name: "Three" }]);
    expect(users).toEqual([{ room: "all", name: "One and Two", seats: ["a", "b"] }, { room: "c", name: "Three", seats: ["c"] }]);
    expect([userFrom(users, "c")?.name, userFrom(users, undefined), userFrom(users, "b")], "nobody is assumed").toEqual(["Three", null, null]);
    expect(userFrom(usersFrom([...two]), undefined)?.name, "one user needs no choosing").toBe("One and Two");

    expect((await send("user", { room: "c" })).status).toBe(200);
    expect(jar.get("learning-as")).toBe("c");
    expect((await send("user", { room: "b" })).status, "the pair share one user").toBe(400);
    signedOut = true;
    expect((await send("user", { room: "all" })).status).toBe(401);
    signedOut = false;
  });
});

describe("a stage test", () => {
  const PAST = "delete from lesson_progress; delete from trades; delete from replays; delete from quiz_answers; delete from journal_entries; delete from sessions";
  const upTo = (day: number) => fake.db.exec(`${PAST}; insert into sessions (learner_id, day, finished_at) select p.id, d, now() from profiles p, generate_series(1, ${day - 1}) d`);
  type ExamStep = Extract<Step, { activity: "exam" }>;
  const examOf = (day: number) => stepsIn(lessonFor(day)!).find((s): s is ExamStep => s.activity === "exam")!;
  /** Hands in a paper with this many right answers. */
  const sit = (day: number, s: LessonState, seat: Seat, right: number, signed = true, seed = 5) => {
    const step = examOf(day), questions = paperFor(step, seat, seed);
    (s.exams[step.id] ??= {})[seat] = { seed, handed: true, signed: signed ? step.signs.map((_, i) => i) : [], answers: Object.fromEntries(questions.map((q, i) => [q.id, i < right ? q.answer : (q.answer + 1) % q.options.length])) };
    return questions;
  };
  const latest = async (day: number) => (await send("watch", { day, version: 0 })).saved?.version ?? 0;

  it("records whoever passed, and keeps the day open for whoever didn't until they do", async () => {
    signedOut = false;
    await upTo(27);
    on("2027-01-30");
    await renew();
    const s = quizState(27, ["a", "b", "c"]);
    sit(27, s, "a", 16);
    sit(27, s, "b", 15);
    sit(27, s, "c", 20, false);
    await save(27, s, { writer: randomUUID() });
    const done = await send("finish", { day: 27 });
    expect(done).toMatchObject({ status: 200, recorded: true });
    expect(done.retake.map((r: { seat: Seat }) => r.seat)).toEqual(["b", "c"]);
    expect(done.retake[0].why).toEqual(["75% on the paper, and the pass mark is 80%."]);
    expect(done.retake[1].why[0]).toMatch(/^Not signed yet/);
    expect(await rows("select p.seat from sessions s join profiles p on p.id = s.learner_id where day = 27")).toEqual([{ seat: "a" }]);
    expect(await rows("select distinct p.seat from quiz_answers q join profiles p on p.id = q.learner_id"), "a failed paper isn't kept").toEqual([{ seat: "a" }]);

    on("2027-02-01");
    await renew();
    expect((await save(29, emptyState(["a", "b"]), { writer: randomUUID() })).status, "the test comes first").toBe(403);
    expect((await save(29, emptyState(["a"]), { writer: randomUUID() })).status).toBe(200);
    const again = quizState(27, ["b", "c"]);
    sit(27, again, "b", 18, true, 9);
    sit(27, again, "c", 20, true, 9);
    await save(27, again, { writer: randomUUID(), version: await latest(27) });
    expect(await send("finish", { day: 27 })).toMatchObject({ status: 200, recorded: true, retake: [] });
    expect((await send("open", { day: 29 })).owed).toEqual({ a: [], b: [], c: [] });
  });

  it("copes when the warm-up and the test ask the same question", async () => {
    await upTo(83);
    on("2027-03-27");
    await renew();
    const s = quizState(83, ["a"]), [same] = sit(83, s, "a", 20);
    s.quiz["d83-recall"]!.a![same!.id] = { first: (same!.answer + 1) % same!.options.length, last: same!.answer };
    await save(83, s, { writer: randomUUID() });
    expect(await send("finish", { day: 83 })).toMatchObject({ status: 200, recorded: true, retake: [] });
    expect(await rows(`select correct from quiz_answers where question = '${same!.id}'`)).toEqual([{ correct: false }]);
  });

  it("Test 2 looks at the latest 50 trades, so a bad start can be put right", async () => {
    await upTo(62);
    on("2027-03-06");
    await renew();
    const [{ id }] = await rows("select id from profiles where seat = 'a'"), replay = randomUUID();
    await fake.db.exec(`insert into replays (id, learner_id, day, activity, symbol, source, chart, setup, decisions) values ('${replay}', '${id}', 46, 'd46-twenty', 'EURUSD', 'simulated', '{}', '{}', '{}')`);
    const add = (from: number, n: number, ok: boolean, when: string) => fake.db.exec(`insert into trades (learner_id, replay_id, trade_key, side, lots, net, score, checks, detail, created_at) select '${id}', '${replay}', 't' || g, 'buy', 0.01, 1, 50, '{"rules": ${ok}}', '{}', '${when}' from generate_series(${from}, ${from + n - 1}) g`);
    const sitting = async () => { const s = quizState(62, ["a"]); sit(62, s, "a", 20); await save(62, s, { writer: randomUUID(), version: await latest(62) }); return send("finish", { day: 62 }); };
    await add(1, 20, false, "2027-02-20");
    expect((await sitting()).retake[0].why[0]).toMatch(/^20 scored replay trades/);
    await add(21, 44, true, "2027-02-25");
    expect((await sitting()).retake[0].why[0]).toMatch(/^88% of the latest 50/);
    await add(65, 1, true, "2027-02-26");
    expect(await sitting()).toMatchObject({ recorded: true, retake: [] });
  });

  it("Tests 4 and 6 don't lock out anyone who stays on demo or decides no-go", () => {
    for (const day of [118, 181]) expect(examOf(day).signs, `day ${day}`).toEqual([]);
  });

  it("brings back what each learner wrote", async () => {
    await upTo(46);
    on("2027-02-18");
    await renew();
    const step = stepsIn(lessonFor(44)!).find((s) => s.id === "d44-entry"), prompt = step?.activity === "journal" ? step.prompts[0]! : "";
    await fake.db.query("insert into journal_entries (learner_id, day, prompt, body) select id, 44, $1, 'Entry for ' || seat from profiles where seat <> 'c'", [prompt]);
    const { written } = await send("open", { day: 46 });
    expect(written["d44-entry"]).toEqual({ a: [{ prompt, body: "Entry for a" }], b: [{ prompt, body: "Entry for b" }], c: [] });
  });
});
