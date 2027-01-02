// Turns a short description of a day into a lesson. Minutes come from the curriculum's recipe for that day.
// Every key given to a step becomes part of its id, and quiz questions are numbered in order. Saved answers point to
// those ids, so once a day has been taught: never rename a key, reorder its questions or remove one. Add new ones at the end.
import { ACCOUNTS } from "@/lib/engine/config";
import type { DrillKind } from "@/lib/lesson/drills";
import type { ContestSpec, LabId } from "@/lib/lesson/labs";
import type { Card, RoundKind } from "@/lib/lesson/rounds";
import type { Beat, BeatType, ChartArt, Figure, Lesson, Question, ReplaySpec, Step } from "@/lib/lesson/types";
import { DAYS, RECIPES } from "../curriculum";

type Block = [title: string, ...steps: Step[]];
type Spec = {
  open?: Block;
  /** Three or so questions on earlier days. Anything missed before is added by the player. */
  recall: Question[];
  learn?: Block[];
  practice?: Block[];
  challenge: Block;
  reveal: Block;
  /** Prompts for each learner's journal. A teach-back always comes first. */
  journal: string[];
  /** What the AI tutor may talk about, then the questions learners explain. */
  tutor: [covers: string, ...questions: string[]];
};

const list = (t: string | string[]) => (Array.isArray(t) ? t : [t]);

export const q = (text: string, options: string[], answer: number, why: string): Question => ({ id: "", q: text, options, answer, why });
export const card = (text: string, answer: number, why: string, more: Pick<Card, "options" | "code"> = {}): Card => ({ q: text, answer, why, ...more });

type Extra = { figure?: Figure; after?: string | string[]; code?: string; table?: string[][]; art?: ChartArt };
export const explain = (id: string, title: string, text: string | string[], { after, ...more }: Extra = {}): Step => ({ id, activity: "explain", title, text: list(text), ...more, ...(after ? { after: list(after) } : {}) });
export const todo = (id: string, title: string, items: string[]): Step => ({ id, activity: "explain", title, text: items, todo: true });
export const guess = (id: string, text: string, options: string[], right: number, ...then: string[]): Step => ({ id, activity: "guess", q: text, options, right, text: then });
export const quiz = (id: string, title: string, questions: Question[], intro?: string): Step => ({ id, activity: "quiz", title, questions, ...(intro ? { intro } : {}) });
export const drill = (id: string, kinds: DrillKind[], intro: string, goal = 8): Step => ({ id, activity: "drill", kinds, goal, intro });
/** Three answers: the big text, what the AI says, and why it's right or wrong. */
export const catchAi = (id: string, ask: string, right: number, answers: [big: string, say: string, why: string][]): Step => ({ id, activity: "catch_the_ai", ask, right, answers: answers.map(([big, say, why]) => ({ big, say, why })) });
export const cards = (id: string, title: string, intro: string | string[], options: string[], items: Card[], after?: string): Step => ({ id, activity: "rounds", title, intro: list(intro), set: { kind: "cards", options, cards: items }, ...(after ? { after: [after] } : {}) });
export const rounds = (id: string, title: string, intro: string | string[], kind: RoundKind, seed: number, count: number, after?: string): Step => ({ id, activity: "rounds", title, intro: list(intro), set: { kind, seed, count }, ...(after ? { after: [after] } : {}) });
export const lab = (id: string, title: string, intro: string | string[], which: LabId, start?: Record<string, number>, after?: string | string[]): Step => ({ id, activity: "lab", title, intro: list(intro), lab: which, ...(start ? { start } : {}), ...(after ? { after: list(after) } : {}) });
export const contest = (id: string, title: string, intro: string | string[], spec: ContestSpec, after: string | string[]): Step => ({ id, activity: "contest", title, intro: list(intro), contest: spec, after: list(after) });
export const levels = (id: string, title: string, intro: string | string[], seed: number, count = 3): Step => ({ id, activity: "levels", title, intro: list(intro), seed, count });
export const checklist = (id: string, title: string, intro: string | string[], items: string[]): Step => ({ id, activity: "checklist", title, intro: list(intro), items });
export const write = (id: string, title: string, intro: string, prompts: string[]): Step => ({ id, activity: "journal", title, intro, prompts });
/** `of` is the full id of the step it was written in, such as "d43-setup". */
export const lookBack = (id: string, title: string, intro: string, of: string): Step => ({ id, activity: "look_back", title, intro, of });
export const results = (id: string, of: string, text: string | string[], ghost?: true): Step => ({ id, activity: "results", of, text: list(text), ...(ghost ? { ghost } : {}) });
/** The questions come from the lessons between `from` and `to`. */
export const exam = (id: string, title: string, intro: string | string[], from: number, to: number, more: { count?: number; signs?: string[]; record?: { from: number; trades: number; kept: number } } = {}): Step => ({ id, activity: "exam", title, intro: list(intro), from, to, count: 20, pass: 80, bank: [], signs: [], ...more });

/** The rule everyone practises until they've written their own. */
export const PRACTICE_RULE = { riskPct: 0.5, lookback: 20, manualExit: false };
export const OWN_RULES = { ...PRACTICE_RULE, own: true as const };
type Market = Partial<Omit<ReplaySpec, "chart" | "rules">> & { /** Null means nothing is scored. */ rules?: ReplaySpec["rules"] | null; seed: number; trades: number; symbol?: ReplaySpec["chart"]["symbol"]; volPips?: number; spreadPips?: ReplaySpec["chart"]["spreadPips"]; minutes?: number; count?: number };
export const replay = (id: string, title: string, intro: string | string[], { seed, trades, symbol = "EURUSD", volPips, spreadPips, minutes = 5, count, rules = PRACTICE_RULE, ...more }: Market): Step => {
  const usual = { EURUSD: { price: 1.1, vol: 3, spread: 1 }, USDJPY: { price: 150, vol: 3.5, spread: 1.2 }, XAUUSD: { price: 2600, vol: 9, spread: 2.5 } }[symbol];
  return {
    id, activity: "replay", title, intro: list(intro),
    run: {
      chart: { symbol, seed, count: count ?? 60 + Math.max(4, trades) * 42, minutes, start: "2026-11-02T06:00:00Z", price: usual.price, volPips: volPips ?? usual.vol, spreadPips: spreadPips ?? usual.spread },
      account: ACCOUNTS.standard, balance: 1000, view: "candles", warmup: 40, who: "each", maxTrades: trades, stops: true, ...(rules ? { rules } : {}), ...more,
    },
  };
};

const beats = (type: BeatType, blocks: Block[], minutes: number): Beat[] => blocks.map(([title, ...steps]) => ({ type, title, minutes: minutes / blocks.length, steps }));

export function lesson(day: number, s: Spec): Lesson {
  const recipe = DAYS[day - 1]!.recipe, m = recipe ? RECIPES[recipe as keyof typeof RECIPES] : { cold_open: 5, recall: 0, learn: 0, ai_practice: 0, challenge: 30, reveal: 15, journal: 10 };
  const learn = beats("learn", s.learn ?? [], m.learn), practice = beats("ai_practice", s.practice ?? [], m.ai_practice);
  // Each short lesson is followed by its own practice.
  const middle = Array.from({ length: Math.max(learn.length, practice.length) }, (_, i) => [learn[i], practice[i]]).flat().filter((b) => b !== undefined);
  const id = (key: string) => `d${day}-${key}`, number = (key: string, qs: Question[]) => qs.map((x, i) => ({ ...x, id: id(`${key}${i + 1}`) }));
  const all: Beat[] = [
    ...beats("cold_open", s.open ? [s.open] : [], m.cold_open),
    ...beats("recall", s.recall.length ? [["Without notes", { id: "recall", activity: "quiz", missed: true, intro: "One tab each, with different questions in it. Questions you missed on earlier days are in here too.", questions: number("r", s.recall) }]] : [], m.recall),
    ...middle,
    ...beats("challenge", [s.challenge], m.challenge),
    ...beats("reveal", [s.reveal], m.reveal),
    ...beats("journal", [["Teach it back", { id: "teach", activity: "teach_back", intro: "Whoever is newest to this explains. Everyone else may only ask questions." }, write("journal", "One line each", "Saved to your own profile.", s.journal)]], m.journal),
  ];
  const [covers, ...questions] = s.tutor;
  return {
    day, tutor: { covers, questions },
    beats: all.map((b) => ({ ...b, steps: b.steps.map((x): Step => ({
      ...x, id: id(x.id),
      ...(x.activity === "quiz" && x.id !== "recall" ? { questions: number(`${x.id}-`, x.questions) } : {}),
      ...(x.activity === "results" ? { of: id(x.of) } : {}),
    }) as Step) })),
  };
}
