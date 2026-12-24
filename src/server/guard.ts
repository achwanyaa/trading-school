const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i;

/**
 * There is no login yet, so these pages work only on this computer.
 * When login arrives, replace this with a check that the owner is signed in.
 */
export function isLocalHost(host: string | null): boolean {
  return !process.env.VERCEL && LOCAL.test(host ?? "");
}

export function blockReason(req: Request): string | null {
  const host = req.headers.get("host");
  if (!isLocalHost(host)) return "This works only on the owner's computer until login is built.";
  const origin = req.headers.get("origin");
  let originHost: string | null = null;
  try {
    originHost = origin ? new URL(origin).host : null;
  } catch {}
  if (originHost !== host) return "That request didn't come from this app.";
  if (!req.headers.get("content-type")?.startsWith("application/json")) return "That request wasn't in the right format.";
  return null;
}
