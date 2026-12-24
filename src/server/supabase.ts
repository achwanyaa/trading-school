import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { cookieOptions, supabaseEnv } from "./supabase-env";

/** Acts as whoever is signed in, so the database's access rules apply. */
export async function userClient() {
  const { url, key } = supabaseEnv();
  const jar = await cookies();
  return createServerClient(url, key, {
    cookieOptions,
    cookies: {
      getAll: () => jar.getAll(),
      setAll(all) {
        try {
          for (const { name, value, options } of all) jar.set(name, value, options);
        } catch {
          // Pages can't set cookies. src/proxy.ts has already refreshed them.
        }
      },
    },
  });
}

/** Skips every access rule. Check who is asking before using it. */
export function adminClient() {
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!secret) throw new Error("SUPABASE_SECRET_KEY is missing. Run `node scripts/supabase-keys.mjs`.");
  return createClient(supabaseEnv().url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
}
