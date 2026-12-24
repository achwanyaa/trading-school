// Shared by the setup scripts. Talks to one named project only, and never prints the token.
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";

export const PROJECT_NAME = "Lessons";
const token = parseEnv(readFileSync(".env.setup", "utf8")).SUPABASE_ACCESS_TOKEN?.trim();
if (!token) throw new Error("No token yet. Paste it into .env.setup and save the file.");

export async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(`https://api.supabase.com/v1${path}`, {
    method,
    headers: { authorization: `Bearer ${token}`, ...(body ? { "content-type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    redirect: "error",
    signal: AbortSignal.timeout(60_000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status}: ${text.slice(0, 400)}`);
  return text ? JSON.parse(text) : null;
}

export async function project() {
  const found = (await api("/projects")).filter((p) => p.name === PROJECT_NAME);
  if (found.length !== 1) throw new Error(`Expected one project called ${PROJECT_NAME}, found ${found.length}.`);
  return found[0];
}
export const sql = (ref, query) => api(`/projects/${ref}/database/query`, { method: "POST", body: { query } });
