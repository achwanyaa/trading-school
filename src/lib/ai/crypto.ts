import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

/** AES-256-GCM. The label ties a saved key to its provider, so entries can't be swapped around. */
export function encrypt(plain: string, secret: Buffer, label: string): string {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", secret, iv).setAAD(Buffer.from(label));
  const body = Buffer.concat([c.update(plain, "utf8"), c.final()]);
  return ["v1", iv, c.getAuthTag(), body].map((p) => (typeof p === "string" ? p : p.toString("base64"))).join(".");
}

export function decrypt(sealed: string, secret: Buffer, label: string): string {
  const [version, iv, tag, body] = sealed.split(".");
  if (version !== "v1" || !iv || !tag || !body) throw new Error("Unreadable saved key");
  const d = createDecipheriv("aes-256-gcm", secret, Buffer.from(iv, "base64"), { authTagLength: 16 })
    .setAAD(Buffer.from(label))
    .setAuthTag(Buffer.from(tag, "base64"));
  return Buffer.concat([d.update(Buffer.from(body, "base64")), d.final()]).toString("utf8");
}

export function readSecret(value: string | undefined): Buffer {
  const secret = Buffer.from(value ?? "", "base64");
  if (secret.length !== 32) throw new Error("APP_ENCRYPTION_KEY is missing or wrong. Run: npm run setup");
  return secret;
}
