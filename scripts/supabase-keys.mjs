// Turns off public sign-up, then saves the project's address and keys in .env.local without printing them.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { api, project } from "./supabase-api.mjs";

const p = await project();
await api(`/projects/${p.id}/config/auth`, { method: "PATCH", body: { disable_signup: true } });
if ((await api(`/projects/${p.id}/config/auth`)).disable_signup !== true) throw new Error("Sign-up is still open.");
console.log("Public sign-up is off.");

const keys = await api(`/projects/${p.id}/api-keys?reveal=true`);
const pick = (type) => {
  const k = keys.find((x) => x.type === type)?.api_key;
  if (!k?.startsWith(`sb_${type}_`) || /[*·•]/.test(k)) throw new Error(`Couldn't get the ${type} key.`);
  return k;
};
const values = {
  NEXT_PUBLIC_SUPABASE_URL: `https://${p.id}.supabase.co`,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: pick("publishable"),
  SUPABASE_SECRET_KEY: pick("secret"),
};
let env = existsSync(".env.local") ? readFileSync(".env.local", "utf8") : "";
for (const [name, value] of Object.entries(values)) {
  const line = `${name}=${value}`, old = new RegExp(`^${name}=.*$`, "m");
  env = old.test(env) ? env.replace(old, () => line) : `${env}${env && !env.endsWith("\n") ? "\n" : ""}${line}\n`;
}
writeFileSync(".env.local", env);
console.log("Saved in .env.local:", Object.keys(values).join(", "));
