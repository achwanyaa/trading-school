// Every number that can differ between brokers, accounts or challenges lives here.

export type SymbolSpec = {
  id: string;
  /** Profit is worked out in this currency first. */
  quote: string;
  /** Units in one standard lot. */
  contractSize: number;
  pipSize: number;
  minLot: number;
  lotStep: number;
};

export const SYMBOLS = {
  EURUSD: { id: "EURUSD", quote: "USD", contractSize: 100_000, pipSize: 0.0001, minLot: 0.01, lotStep: 0.01 },
  USDJPY: { id: "USDJPY", quote: "JPY", contractSize: 100_000, pipSize: 0.01, minLot: 0.01, lotStep: 0.01 },
  // Traders count gold moves in dollars. A "pip" of 0.1 is common, but brokers differ.
  XAUUSD: { id: "XAUUSD", quote: "USD", contractSize: 100, pipSize: 0.1, minLot: 0.01, lotStep: 0.01 },
} as const satisfies Record<string, SymbolSpec>;

export type AccountSpec = {
  currency: string;
  /** 100 means 1:100. */
  leverage: number;
  /** The broker closes trades when equity falls to this share of the margin held. */
  stopOutLevel: number;
  /** A cent lot is a hundredth of a standard lot. */
  lotFactor: number;
  /** For opening and closing one lot, in the account's currency. */
  commissionPerLot: number;
  /** Replaces the symbol's smallest size and step. */
  lotStep?: number;
};

const base: AccountSpec = { currency: "USD", leverage: 100, stopOutLevel: 0.5, lotFactor: 1, commissionPerLot: 0 };

export const ACCOUNTS = {
  standard: base,
  /** The pretend $100. With 0.01 lots, 0.5% risk would allow only a 5-pip stop. */
  career: { ...base, lotStep: 0.0001 },
  cent: { ...base, lotFactor: 0.01 },
} satisfies Record<string, AccountSpec>;

/** Percentages of the balance. A challenge can switch any of them off with null, or set its own floor. */
export type LossLimits = { dailyHaltPct: number | null; totalStopPct: number | null; floor: number | null };

export const DEFAULT_RISK_PCT = 0.5;
export const DEFAULT_LIMITS: LossLimits = { dailyHaltPct: 3.5, totalStopPct: 5, floor: null };

/** Nairobi is three hours ahead of UTC all year. A trading day here starts at midnight Nairobi time. */
export const DAY_OFFSET_HOURS = 3;

/** Paid or earned per lot for each night a trade stays open, in the account's currency. Minus means you pay. */
export type SwapRates = { buy: number; sell: number; /** 0 is Sunday. This night counts three times, to cover the weekend. */ tripleWeekday: number };
/** Example rates for lessons. Every broker sets its own, and they change. */
export const EXAMPLE_SWAP: SwapRates = { buy: -7, sell: 3, tripleWeekday: 3 };
/** 5pm in New York in winter, which is 01:00 in Nairobi. */
export const ROLLOVER_UTC_HOUR = 22;

export type ScoreWeights = { setup: number; risk: number; stopFirst: number; stopKept: number; exit: number };
export const SCORE_WEIGHTS: ScoreWeights = { setup: 20, risk: 30, stopFirst: 20, stopKept: 15, exit: 15 };
export const RISK_BREAK_CAP = 70;
