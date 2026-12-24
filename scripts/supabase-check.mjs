// Shows which Supabase account the token in .env.setup belongs to. Never prints the token. Changes nothing.
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";

const token = parseEnv(readFileSync(".env.setup", "utf8")).SUPABASE_ACCESS_TOKEN?.trim();
if (!token) {
  console.error("No token yet. Paste it into .env.setup and save the file.");
  process.exit(1);
}
const get = async (path) => {
  const res = await fetch(`https://api.supabase.com/v1${path}`, {
    headers: { authorization: `Bearer ${token}` },
    redirect: "error",
    signal: AbortSignal.timeout(20_000),
  });
  if (res.status === 401) throw new Error("Supabase didn't accept the token. Check that you copied all of it.");
  if (!res.ok) throw new Error(`Supabase answered with code ${res.status}.`);
  return res.json();
};
try {
  const [orgs, projects] = await Promise.all([get("/organizations"), get("/projects")]);
  console.log("Organizations:", orgs.map((o) => `${o.name} (${o.id})`).join(", ") || "none");
  console.log("Projects:", projects.map((p) => `${p.name} [${p.status}]`).join(", ") || "none");
} catch (e) {
  console.error(e instanceof Error ? e.message : "Couldn't reach Supabase.");
  process.exit(1);
}
