export function supabaseEnv() {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("The database address is missing. Run `node scripts/supabase-keys.mjs`.");
  return { url, key };
}

/** Page scripts can't read the login cookies. Everything goes through our server. */
export const cookieOptions = { httpOnly: true, sameSite: "lax", secure: Boolean(process.env.VERCEL), path: "/" } as const;
