// Copies the app's four settings from .env.local to its Vercel project, and never prints them. Run it again after changing a key, then deploy again.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { parseEnv } from "node:util";

const NAMES = ["SUPABASE_URL", "SUPABASE_PUBLISHABLE_KEY", "SUPABASE_SECRET_KEY", "APP_ENCRYPTION_KEY"];
if (!existsSync(".vercel/project.json")) {
  console.error("This folder isn't connected to a Vercel project yet.");
  process.exit(1);
}
const env = parseEnv(readFileSync(".env.local", "utf8"));
const missing = NAMES.filter((n) => !env[n]);
if (missing.length) {
  console.error(`Missing from .env.local: ${missing.join(", ")}`);
  process.exit(1);
}
const { projectName } = JSON.parse(readFileSync(".vercel/project.json", "utf8"));
console.log(`Copying ${NAMES.length} settings to ${projectName} on Vercel. This takes about 20 seconds.`);
for (const name of NAMES) {
  // The value goes in through the pipe, so it never shows up in the command itself.
  const r = spawnSync(`vercel env add ${name} production --sensitive --force --yes`, { input: env[name], shell: true, encoding: "utf8" });
  const out = `${r.stdout}${r.stderr}`.replaceAll(env[name], "(hidden)");
  console.log(r.status === 0 ? `ok   ${name}` : `BAD  ${name}\n${out}`);
  if (r.status !== 0) process.exit(1);
}
console.log("Done. All four are saved as secrets.");
