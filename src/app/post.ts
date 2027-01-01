/** A dropped connection doesn't always say so. Without a limit, the page would wait for an answer that never comes. */
type Patience = { /** Give up on each try after this long. */ limitMs?: number; /** More than one only where sending it twice does no harm. */ tries?: number };

/** Sends JSON to our own server. Throws an Error whose message can go straight on screen. */
export async function postJson<T>(url: string, body: unknown, { limitMs = 60_000, tries = 1 }: Patience = {}): Promise<T> {
  for (let n = 1; ; n++) {
    let ok: boolean, data: any;
    try {
      const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(limitMs) });
      const text = await res.text();
      ok = res.ok;
      try { data = JSON.parse(text); } catch { data = null; }
    } catch (e) {
      if (n < tries) {
        await new Promise((r) => setTimeout(r, 500));
        continue;
      }
      throw new Error(e instanceof Error && e.name === "TimeoutError" ? "No answer yet. Your internet may have dropped, so try again." : "Couldn't reach the app. Check your internet and try again.");
    }
    if (!ok || !data) throw new Error(data?.error ?? "That didn't go through. Try again.");
    return data as T;
  }
}
