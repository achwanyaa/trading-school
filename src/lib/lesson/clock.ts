/** Time left in this part. `since` is when the clock was last started, or null while it's paused. */
export type Clock = { leftMs: number; since: number | null };
export type SavedClock = { left_ms: number; running_since: string | null };

/** Longer than this between two saves means the laptop was closed or asleep, not refreshed. */
const AWAY_MS = 60_000;
/** Browsers slow a hidden tab to about one tick a minute, so only a much longer gap counts as sleep. */
const ASLEEP_MS = 5 * 60_000;

export const timeLeft = (c: Clock, now: number) => Math.max(0, c.leftMs - (c.since === null ? 0 : Math.max(0, now - c.since)));
export const start = (c: Clock, now: number): Clock => ({ leftMs: timeLeft(c, now), since: now });
export const pause = (c: Clock, now: number): Clock => ({ leftMs: timeLeft(c, now), since: null });

/** After a refresh the clock carries on. After a longer gap it comes back paused, with the time you had when you left. */
export function resume(saved: SavedClock, now: number): Clock {
  if (saved.running_since === null) return { leftMs: saved.left_ms, since: null };
  const gap = Math.max(0, now - Date.parse(saved.running_since));
  return gap > AWAY_MS ? { leftMs: saved.left_ms, since: null } : { leftMs: Math.max(0, saved.left_ms - gap), since: now };
}

/** Call on every tick. If the laptop slept, the time asleep isn't counted. */
export function wake(c: Clock, lastTick: number, now: number): Clock {
  return c.since !== null && now - lastTick > ASLEEP_MS ? { leftMs: timeLeft(c, lastTick), since: null } : c;
}

export function clockText(ms: number) {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
