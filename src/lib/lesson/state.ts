// Everything a lesson remembers. The browser saves it as you go; the server checks its shape, then works out the scores from it.
import { z } from "zod";
import { type Seat, SEATS } from "./types";

const seat = z.enum(SEATS);
const each = <T extends z.ZodType>(t: T) => z.object({ a: t.optional(), b: t.optional(), c: t.optional() });
const id = z.string().min(1).max(40);
const count = z.number().int().min(0).max(100_000);
const pick = z.number().int().min(0).max(23);
const price = z.number().positive().max(1e7).optional();
const at = count;

const action = z.discriminatedUnion("type", [
  z.object({ type: z.literal("open"), id, at, side: z.enum(["buy", "sell"]), lots: z.number().positive().max(1000), order: z.enum(["market", "limit", "stop"]).optional(), price, stop: price, target: price, fits: z.boolean().optional() }),
  z.object({ type: z.literal("modify"), id, at, stop: price, target: price }),
  z.object({ type: z.literal("close"), id, at }),
  z.object({ type: z.literal("cancel"), id, at }),
]);
const plan = z.object({ side: z.enum(["buy", "sell"]), lots: z.number().positive().max(1000), order: z.enum(["market", "limit", "stop"]).optional(), price, stop: price, target: price, fits: z.boolean().optional() });
const run = z.object({
  /** A fresh market after "Start over". Scored replays are always attempt 0. */
  attempt: count,
  /** The last candle seen. */
  at,
  actions: z.array(action).max(2000),
  vetoes: z.array(z.object({ at, trader: seat, side: z.enum(["buy", "sell"]), lots: z.number(), riskPct: z.number().nullable(), reason: z.string().max(300) })).max(200),
  /** Missions finished before a "Start over", which wipes the trades but not the ticks. */
  earned: z.array(count).max(10).optional(),
  /** Waiting for the risk manager's answer. */
  plan: plan.nullable().optional(),
});

export const lessonState = z.object({
  /** Who came today. */
  here: z.array(seat).max(SEATS.length),
  done: z.boolean().optional(),
  picks: z.record(id, each(pick)),
  quiz: z.record(id, each(z.record(id, z.object({ first: pick, last: pick })))),
  drills: z.record(id, z.object({ n: count, right: count, choice: pick.nullable(), /** Right answers for each learner. */ by: each(count).optional() })),
  runs: z.record(id, run),
  hunts: z.record(id, each(z.object({ peeks: z.array(pick).max(24), lock: pick.nullable() }))),
  chats: z.record(id, z.record(z.string().max(3), z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(4000) })).max(60))),
  journal: z.record(id, each(z.array(z.string().max(2000)).max(6))),
  // Added after the first lessons, so an older save may not have them.
  labs: z.record(id, z.record(id, z.number())).default({}),
  ticks: z.record(id, z.array(count).max(30)).default({}),
  levels: z.record(id, each(z.object({ marks: z.array(z.number()).max(6), locked: z.boolean() }))).default({}),
  exams: z.record(id, each(z.object({ seed: count, answers: z.record(id, pick), handed: z.boolean(), signed: z.array(count).max(8).default([]) }))).default({}),
});

export type LessonState = z.infer<typeof lessonState>;
export type SavedRun = z.infer<typeof run>;
export type Plan = z.infer<typeof plan>;
export type Each<T> = Partial<Record<Seat, T>>;

export const emptyState = (here: Seat[]): LessonState => ({ here, picks: {}, quiz: {}, drills: {}, runs: {}, hunts: {}, chats: {}, journal: {}, labs: {}, ticks: {}, levels: {}, exams: {} });

/** The learner a replay belongs to, or null when it is shared. Someone on their own trades alone. */
export const runSeats = (who: "each" | "team", here: Seat[]): (Seat | null)[] => (who === "team" && here.length > 1 ? [null] : here);
export const runKey = (step: string, s: Seat | null) => `${step}:${s ?? "both"}`;
