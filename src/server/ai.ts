import "server-only";
import { readSecret } from "@/lib/ai/crypto";
import { AiSettings, type SettingsBackend, type SettingsData } from "@/lib/ai/store";
import { adminClient } from "./supabase";

/** One row that only the server can read. The keys inside it are encrypted before they get here. */
const database: SettingsBackend = {
  async read() {
    const { data, error } = await adminClient().from("app_settings").select("data").eq("name", "ai");
    if (error) throw new Error(`Couldn't read AI settings: ${error.message}`);
    return (data[0]?.data as SettingsData | undefined) ?? { active: null, providers: {} };
  },
  async write(data) {
    const { error } = await adminClient().from("app_settings").upsert({ name: "ai", data, updated_at: new Date().toISOString() });
    if (error) throw new Error(`Couldn't save AI settings: ${error.message}`);
  },
};

let settings: AiSettings | undefined;
export function aiSettings(): AiSettings {
  return (settings ??= new AiSettings(database, readSecret(process.env.APP_ENCRYPTION_KEY)));
}
