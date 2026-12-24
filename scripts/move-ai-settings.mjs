// Copies AI settings from the old file on this computer into the database. The keys stay encrypted the whole way.
import { existsSync, readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { createClient } from "@supabase/supabase-js";

const FILE = ".data/ai-settings.json";
if (!existsSync(FILE)) { console.log("Nothing to move."); process.exit(0); }
const env = parseEnv(readFileSync(".env.local", "utf8"));
const db = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
// Adds the row only if there isn't one, so newer settings are never replaced.
const { data, error } = await db.from("app_settings")
  .upsert({ name: "ai", data: JSON.parse(readFileSync(FILE, "utf8")) }, { onConflict: "name", ignoreDuplicates: true }).select("name");
if (error) throw new Error(`Couldn't move them: ${error.message}`);
console.log(data.length ? "Moved into the database." : "The database already has AI settings. Left them alone.");
