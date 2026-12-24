// Creates .env.local with a random encryption key. Never replaces an existing one.
import { randomBytes } from "node:crypto";
import { appendFileSync, existsSync, readFileSync } from "node:fs";

const file = ".env.local";
const current = existsSync(file) ? readFileSync(file, "utf8") : "";
if (/^APP_ENCRYPTION_KEY=.+/m.test(current)) {
  console.log("Already set up.");
} else {
  const gap = current && !current.endsWith("\n") ? "\n" : "";
  appendFileSync(file, `${gap}APP_ENCRYPTION_KEY=${randomBytes(32).toString("base64")}\n`);
  console.log("Created an encryption key in .env.local.");
}
