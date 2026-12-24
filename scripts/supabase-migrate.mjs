// Runs any migration the project hasn't had yet, in order. Each one is recorded in the same
// transaction, so it either happens completely or not at all. Uses the Supabase CLI's own history table.
import { readdirSync, readFileSync } from "node:fs";
import { project, sql } from "./supabase-api.mjs";

const p = await project();
await sql(p.id, `create schema if not exists supabase_migrations;
  create table if not exists supabase_migrations.schema_migrations (version text primary key, statements text[], name text);`);
const done = new Set((await sql(p.id, "select version from supabase_migrations.schema_migrations")).map((r) => r.version));

for (const file of readdirSync("supabase/migrations").filter((f) => f.endsWith(".sql")).sort()) {
  const [, version, name] = file.match(/^(\d+)_(.+)\.sql$/) ?? [];
  if (!version) throw new Error(`Badly named migration: ${file}`);
  if (done.has(version)) { console.log(`Already there: ${file}`); continue; }
  const body = readFileSync(`supabase/migrations/${file}`, "utf8");
  await sql(p.id, `begin;\n${body}\ninsert into supabase_migrations.schema_migrations (version, name) values ('${version}', '${name}');\ncommit;`);
  console.log(`Added: ${file}`);
}
