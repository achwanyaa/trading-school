import type { AccountSpec, SymbolSpec } from "./config";

export type Side = "buy" | "sell";
/** Prices such as { USDJPY: 150, USDKES: 130 }. */
export type Rates = Record<string, number>;

export const direction = (side: Side) => (side === "buy" ? 1 : -1);

export function formatMoney(amount: number, currency: string): string {
  const n = Math.abs(amount).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return `${amount < 0 ? "−" : ""}${currency === "USD" ? "$" : `${currency} `}${n}`;
}

export function convert(amount: number, from: string, to: string, rates: Rates): number {
  const rate = (a: string, b: string): number | undefined => {
    if (a === b) return 1;
    const straight = rates[a + b], flipped = rates[b + a];
    return straight ? straight : flipped ? 1 / flipped : undefined;
  };
  const direct = rate(from, to);
  if (direct !== undefined) return amount * direct;
  const first = rate(from, "USD"), second = rate("USD", to);
  if (first === undefined || second === undefined) throw new Error(`No price to turn ${from} into ${to}`);
  return amount * first * second;
}

export const unitsOf = (symbol: SymbolSpec, lots: number, account: AccountSpec) => lots * symbol.contractSize * account.lotFactor;

export const lotRules = (symbol: SymbolSpec, account: AccountSpec) => ({
  min: account.lotStep ?? symbol.minLot,
  step: account.lotStep ?? symbol.lotStep,
});

type TradeMoney = { symbol: SymbolSpec; side: Side; lots: number; entry: number; exit: number; account: AccountSpec; rates?: Rates };

/** Before commission. The spread is already inside, because entry and exit are the real bid and ask prices. */
export function profit({ symbol, side, lots, entry, exit, account, rates = {} }: TradeMoney): number {
  const inQuote = direction(side) * (exit - entry) * unitsOf(symbol, lots, account);
  return convert(inQuote, symbol.quote, account.currency, { ...rates, [symbol.id]: exit });
}

export function pipValue(symbol: SymbolSpec, lots: number, account: AccountSpec, rates: Rates = {}): number {
  return convert(symbol.pipSize * unitsOf(symbol, lots, account), symbol.quote, account.currency, rates);
}

/** The deposit held while a trade is open. */
export function margin(symbol: SymbolSpec, lots: number, price: number, account: AccountSpec, rates: Rates = {}): number {
  const value = unitsOf(symbol, lots, account) * price;
  return convert(value, symbol.quote, account.currency, { ...rates, [symbol.id]: price }) / account.leverage;
}

export const stopOutReached = (equity: number, held: number, level: number) => held > 0 && equity <= held * level;

type RiskInput = { symbol: SymbolSpec; lots: number; stopDistance: number; account: AccountSpec; rates?: Rates };

/** What you lose if the stop fills exactly where you put it, commission included. */
export function riskOf({ symbol, lots, stopDistance, account, rates = {} }: RiskInput): number {
  return convert(stopDistance * unitsOf(symbol, lots, account), symbol.quote, account.currency, rates) + lots * account.commissionPerLot;
}

export type Size =
  | { ok: true; lots: number; risk: number }
  | { ok: false; reason: string; smallestRisk: number };

type SizeInput = { symbol: SymbolSpec; account: AccountSpec; balance: number; riskPct: number; stopDistance: number; rates?: Rates };

/** The biggest size that keeps the loss inside the limit. Always rounds down. `stopDistance` runs from entry to stop, in price. */
export function sizeFor({ symbol, account, balance, riskPct, stopDistance, rates }: SizeInput): Size {
  const usable = [balance, riskPct, stopDistance].every((n) => Number.isFinite(n) && n > 0);
  if (!usable) return { ok: false, reason: "We need a balance, a risk percent and a stop distance above zero.", smallestRisk: Infinity };

  const { min, step } = lotRules(symbol, account);
  const risk = (lots: number) => riskOf({ symbol, lots, stopDistance, account, rates });
  const allowed = (balance * riskPct) / 100;
  // The tiny extra stops 19.9999999 steps, which is really 20, from being cut to 19.
  const steps = Math.floor(allowed / risk(step) + 1e-6);
  const lots = Number((steps * step).toFixed(8));
  if (lots < min) {
    const smallestRisk = risk(min);
    const say = (n: number) => formatMoney(n, account.currency);
    return {
      ok: false,
      smallestRisk,
      reason: `The smallest trade here is ${min} lots, and it would risk ${say(smallestRisk)}. Your limit is ${say(allowed)}.`,
    };
  }
  return { ok: true, lots, risk: risk(lots) };
}
