import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { decrypt, encrypt } from "./crypto";
import { PROVIDER_IDS, type ProviderId } from "./providers";

type Saved = { sealedKey: string; hint: string; model: string; models: string[]; testedAt: string };
export type SettingsData = { active: ProviderId | null; providers: Partial<Record<ProviderId, Saved>> };

/** Where settings live. A file for now; a Supabase version replaces it before going on Vercel. */
export interface SettingsBackend {
  read(): Promise<SettingsData>;
  write(data: SettingsData): Promise<void>;
}

export class FileBackend implements SettingsBackend {
  constructor(private file: string) {}
  async read(): Promise<SettingsData> {
    try {
      return JSON.parse(await readFile(this.file, "utf8"));
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === "ENOENT") return { active: null, providers: {} };
      throw e;
    }
  }
  async write(data: SettingsData) {
    await mkdir(dirname(this.file), { recursive: true });
    const temp = `${this.file}.tmp`;
    await writeFile(temp, JSON.stringify(data, null, 2), { mode: 0o600 });
    await rename(temp, this.file);
  }
}

/** What the browser may see. There is no key in here, only its last four characters. */
export type ProviderStatus = { id: ProviderId; hint: string; model: string; models: string[]; testedAt: string } | { id: ProviderId; hint: null };
export type PublicSettings = { active: ProviderId | null; providers: ProviderStatus[] };

export class AiSettings {
  private queue: Promise<unknown> = Promise.resolve();
  constructor(private backend: SettingsBackend, private secret: Buffer) {}

  /** One change at a time, so two quick clicks can't overwrite each other. */
  private change(fn: (d: SettingsData) => void): Promise<void> {
    const next = this.queue.then(async () => {
      const data = await this.backend.read();
      fn(data);
      await this.backend.write(data);
    });
    this.queue = next.catch(() => {});
    return next;
  }

  async view(): Promise<PublicSettings> {
    const d = await this.backend.read();
    return {
      active: d.active,
      providers: PROVIDER_IDS.map((id) => {
        const s = d.providers[id];
        return s ? { id, hint: s.hint, model: s.model, models: s.models, testedAt: s.testedAt } : { id, hint: null };
      }),
    };
  }

  /** Save a key that has just passed its test. The first one saved becomes the tutor. */
  save(id: ProviderId, key: string, model: string, models: string[]) {
    return this.change((d) => {
      d.providers[id] = { sealedKey: encrypt(key, this.secret, id), hint: key.slice(-4), model, models, testedAt: new Date().toISOString() };
      d.active ??= id;
    });
  }

  activate(id: ProviderId) {
    return this.change((d) => {
      if (!d.providers[id]) throw new Error("Test a key for this provider first.");
      d.active = id;
    });
  }

  remove(id: ProviderId) {
    return this.change((d) => {
      delete d.providers[id];
      if (d.active === id) d.active = null;
    });
  }

  async key(id: ProviderId): Promise<string | null> {
    const s = (await this.backend.read()).providers[id];
    return s ? decrypt(s.sealedKey, this.secret, id) : null;
  }

  async activeConnection() {
    const d = await this.backend.read();
    const s = d.active && d.providers[d.active];
    return d.active && s ? { id: d.active, model: s.model, key: decrypt(s.sealedKey, this.secret, d.active) } : null;
  }
}
