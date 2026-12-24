// Tests the live project from outside, then tries to break the learner rules inside a transaction that is always undone.
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { project, sql } from "./supabase-api.mjs";

const env = parseEnv(readFileSync(".env.local", "utf8"));
const url = env.SUPABASE_URL, pub = env.SUPABASE_PUBLISHABLE_KEY, secret = env.SUPABASE_SECRET_KEY;
let bad = 0;
const check = (name, ok, extra = "") => { if (!ok) bad++; console.log(ok ? "ok  " : "BAD ", name, ok ? "" : extra); };
const call = (path, key, init = {}) => fetch(url + path, { ...init, headers: { apikey: key, "content-type": "application/json" }, signal: AbortSignal.timeout(20_000) });

const tables = ["profiles", "sessions", "quiz_answers", "journal_entries", "accounts", "replays", "trades", "app_settings", "course_login", "trade_scores", "lesson_progress"];
await Promise.all(tables.map(async (t) => {
  const [out, inside] = await Promise.all([call(`/rest/v1/${t}?select=*`, pub), call(`/rest/v1/${t}?select=*`, secret)]);
  check(`${t}: closed to the public, open to the server`, out.status === 401 && inside.status === 200, `${out.status} ${inside.status}`);
}));
for (const fn of ["save_lesson", "finish_lesson"]) {
  const r = await call(`/rest/v1/rpc/${fn}`, pub, { method: "POST", body: "{}" });
  check(`${fn}: closed to the public`, r.status === 401 || r.status === 404, String(r.status));
}
const signup = await call("/auth/v1/signup", pub, { method: "POST", body: JSON.stringify({ email: "nobody@example.com", password: "not-a-real-person-1" }) });
check("strangers can't sign up", signup.status === 422 && /signup/i.test(await signup.text()), String(signup.status));

const bad_login = await call("/auth/v1/token?grant_type=password", pub, { method: "POST", body: JSON.stringify({ email: "nobody@example.com", password: "not-a-real-person-1" }) });
check("a wrong password is refused", bad_login.status === 400 && /invalid_credentials/.test(await bad_login.text()), String(bad_login.status));

const p = await project();
const US = crypto.randomUUID(), X = crypto.randomUUID(), A = crypto.randomUUID();
// Each line: who, statement, and what should happen (a row count, or "denied"). US is the course login, X is some other login.
const cases = [
  [US, `select 1 from public.sessions`, 2], [X, `select 1 from public.sessions`, 0],
  [US, `update public.sessions set finished_at = now()`, 2], [X, `update public.sessions set finished_at = now()`, 0],
  [X, `insert into public.sessions (learner_id, day) values ('${A}', 2)`, "denied"],
  [US, `select 1 from public.trade_scores`, 0],
  [US, `update public.trades set score = 100`, "denied"], [US, `update public.accounts set balance = 1`, "denied"],
  [US, `update public.profiles set seat = 'b'`, "denied"], [US, `delete from public.sessions`, "denied"],
  [US, `select 1 from public.save_lesson(1::smallint, true, 0::smallint, 1000, false, '{}', 0, gen_random_uuid(), 1)`, 1],
  [X, `select 1 from public.save_lesson(2::smallint, true, 0::smallint, 1000, false, '{}', 0, gen_random_uuid(), 1)`, "denied"],
  [US, `select public.finish_lesson(1::smallint, '{}', '[]', '[]', '[]', '[]')`, "denied"],
  [X, `select 1 from public.lesson_progress`, 0],
  [US, `select 1 from public.app_settings`, "denied"], [US, `select 1 from public.course_login`, "denied"],
];
const steps = cases.map(([who, stmt]) => `
  perform set_config('request.jwt.claims', '{"sub":"${who}"}', true);
  begin set local role authenticated; execute $q$${stmt}$q$; get diagnostics n = row_count; out := out || n::text;
  exception when insufficient_privilege then out := out || 'denied'::text; end; reset role;`).join("");
const probe = `do $do$ declare out text[] := '{}'; n int; begin
  insert into auth.users (id) values ('${US}'), ('${X}');
  insert into public.course_login (user_id) values ('${US}');
  insert into public.profiles (id, seat, display_name) values ('${A}', 'a', 'x'), (gen_random_uuid(), 'b', 'y');
  insert into public.sessions (learner_id, day) select id, 1 from public.profiles;${steps}
  raise exception 'RESULT[%]', array_to_string(out, ','); end $do$;`;
const used = await sql(p.id, "select (select count(*) from public.course_login)::int + (select count(*) from public.profiles)::int as n");
if (used[0].n > 0) console.log("skip Rule tests need an empty course, and yours is set up.");
else {
  const message = await sql(p.id, probe).then(() => "", (e) => e.message);
  const got = message.match(/RESULT\[([^\]]*)\]/)?.[1].split(",");
  cases.forEach(([, stmt, want], i) => check(stmt.replace(/'[0-9a-f-]{36}'/g, "…"), got?.[i] === String(want), got ? got[i] : message.slice(0, 200)));
  const left = await sql(p.id, "select (select count(*) from auth.users)::int u, (select count(*) from public.sessions)::int s");
  check("nothing left behind", left[0].u === 0 && left[0].s === 0, JSON.stringify(left[0]));
}
console.log(bad ? `${bad} problems` : "All good");
process.exit(bad ? 1 : 0);
