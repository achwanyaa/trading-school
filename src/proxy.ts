import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";
import { cookieOptions, supabaseEnv } from "@/server/supabase-env";

const OPEN = ["/login", "/new-password", "/setup"];

/** Keeps the login fresh and sends signed-out visitors to the login page. Pages and routes check again for themselves. */
export async function proxy(req: NextRequest) {
  const { url, key } = supabaseEnv();
  let res = NextResponse.next({ request: req });
  const db = createServerClient(url, key, {
    cookieOptions,
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll(all, headers) {
        for (const { name, value } of all) req.cookies.set(name, value);
        res = NextResponse.next({ request: req });
        for (const { name, value, options } of all) res.cookies.set(name, value, options);
        for (const [name, value] of Object.entries(headers)) res.headers.set(name, value);
      },
    },
  });
  const { data } = await db.auth.getClaims();
  const path = req.nextUrl.pathname;
  if (data?.claims || path.startsWith("/api/") || OPEN.includes(path)) return res;
  // req.url turns 127.0.0.1 into localhost, and the login cookie belongs to only one of them.
  const login = NextResponse.redirect(new URL("/login", `${req.nextUrl.protocol}//${req.headers.get("host")}`));
  for (const c of res.cookies.getAll()) login.cookies.set(c);
  return login;
}

export const config = { matcher: ["/((?!_next/|icon.svg|favicon.ico).*)"] };
