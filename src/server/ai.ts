import "server-only";
import path from "node:path";
import { readSecret } from "@/lib/ai/crypto";
import { AiSettings, FileBackend } from "@/lib/ai/store";

let settings: AiSettings | undefined;
export function aiSettings(): AiSettings {
  return (settings ??= new AiSettings(
    new FileBackend(path.join(process.cwd(), ".data", "ai-settings.json")),
    readSecret(process.env.APP_ENCRYPTION_KEY),
  ));
}
