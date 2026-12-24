// Forgotten password? Prints a link that works once, for one hour. Anyone who has it can set the password, so keep it private.
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { createClient } from "@supabase/supabase-js";

const env = parseEnv(readFileSync(".env.local", "utf8"));
const db = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
async function makeLink() {
  const login = await db.from("course_login").select("user_id");
  if (login.error) throw login.error;
  if (!login.data[0]) throw new Error("There's no sign-in yet. Open the app to set one up.");
  const user = await db.auth.admin.getUserById(login.data[0].user_id);
  if (user.error) throw user.error;
  const link = await db.auth.admin.generateLink({ type: "recovery", email: user.data.user.email });
  if (link.error) throw link.error;
  return `http://127.0.0.1:3000/new-password#${link.data.properties.hashed_token}`;
}
try {
  console.log(`Start the app, then open: ${await makeLink()}`);
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
