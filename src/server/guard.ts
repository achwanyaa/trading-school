const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i;

/** True only on the computer running the app. First-time setup uses this, because nobody can sign in yet. */
export function isLocalHost(host: string | null): boolean {
  return !process.env.VERCEL && LOCAL.test(host ?? "");
}

/** Other websites can't make a signed-in learner's browser send us requests. */
export function blockReason(req: Request): string | null {
  const origin = req.headers.get("origin");
  let originHost: string | null = null;
  try {
    originHost = origin ? new URL(origin).host : null;
  } catch {}
  if (!originHost || originHost !== req.headers.get("host")) return "That request didn't come from this app.";
  if (!req.headers.get("content-type")?.startsWith("application/json")) return "That request wasn't in the right format.";
  return null;
}
