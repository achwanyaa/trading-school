// Tests the live project from outside, then tries to break the learner rules inside a transaction that is always undone.
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { project, sql } from "./supabase-api.mjs";

const env = parseEnv(readFileSync(".env.local", "utf8"));
const url = env.NEXT_PUBLIC_SUPABASE_URL, pub = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, secret = env.SUPABASE_SECRET_KEY;
let bad = 0;
const check = (name, ok, extra = "") => { if (!ok) bad++; console.log(ok ? "ok  " : "BAD ", name, ok ? "" : extra); };
const call = (path, key, init = {}) => fetch(url + path, { ...init, headers: { apikey: key, "content-type": "application/json" }, signal: AbortSignal.timeout(20_000) });

const tables = ["profiles", "sessions", "quiz_answers", "journal_entries", "accounts", "replays", "trades", "app_settings"];
await Promise.all(tables.map(async (t) => {
  const [out, inside] = await Promise.all([call(`/rest/v1/${t}?select=*`, pub), call(`/rest/v1/${t}?select=*`, secret)]);
  check(`${t}: closed to the public, open to the server`, out.status === 401 && inside.status === 200, `${out.status} ${inside.status}`);
}));
const signup = await call("/auth/v1/signup", pub, { method: "POST", body: JSON.stringify({ email: "nobody@example.com", password: "not-a-real-person-1" }) });
check("strangers can't sign up", signup.status === 422 && /signup/i.test(await signup.text()), String(signup.status));

const p = await project();
const A = crypto.randomUUID(), B = crypto.randomUUID(), X = crypto.randomUUID();
// Each line: who, statement, and what should happen (a row count, or "denied").
const cases = [
  [A, `select 1 from public.sessions`, 2], [X, `select 1 from public.sessions`, 0],
  [A, `update public.sessions set beat = 1 where learner_id = '${A}'`, 1],
  [A, `update public.sessions set beat = 1 where learner_id = '${B}'`, 0],
  [A, `insert into public.sessions (learner_id, day) values ('${B}', 2)`, "denied"],
  [A, `update public.trades set score = 100`, "denied"], [A, `update public.accounts set balance = 1`, "denied"],
  [B, `update public.profiles set is_owner = true where id = '${B}'`, "denied"],
  [A, `select 1 from public.app_settings`, "denied"], [A, `delete from public.sessions`, "denied"],
];
const steps = cases.map(([who, stmt]) => `
  perform set_config('request.jwt.claims', '{"sub":"${who}"}', true);
  begin set local role authenticated; execute $q$${stmt}$q$; get diagnostics n = row_count; out := out || n::text;
  exception when insufficient_privilege then out := out || 'denied'::text; end; reset role;`).join("");
const probe = `do $do$ declare out text[] := '{}'; n int; begin
  insert into auth.users (id) values ('${A}'), ('${B}'), ('${X}');
  insert into public.profiles (id, seat, display_name) values ('${A}', 'a', 'x'), ('${B}', 'b', 'y');
  insert into public.sessions (learner_id, day) values ('${A}', 1), ('${B}', 1);${steps}
  raise exception 'RESULT[%]', array_to_string(out, ','); end $do$;`;
const seats = await sql(p.id, "select count(*)::int n from public.profiles");
if (seats[0].n > 0) console.log("skip Rule tests need empty seats, and learners already exist.");
else {
  const message = await sql(p.id, probe).then(() => "", (e) => e.message);
  const got = message.match(/RESULT\[([^\]]*)\]/)?.[1].split(",");
  cases.forEach(([, stmt, want], i) => check(stmt.replace(/'[0-9a-f-]{36}'/g, "…"), got?.[i] === String(want), got ? got[i] : message.slice(0, 200)));
  const left = await sql(p.id, "select (select count(*) from auth.users)::int u, (select count(*) from public.sessions)::int s");
  check("nothing left behind", left[0].u === 0 && left[0].s === 0, JSON.stringify(left[0]));
}
console.log(bad ? `${bad} problems` : "All good");
process.exit(bad ? 1 : 0);
