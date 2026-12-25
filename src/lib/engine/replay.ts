// Plays a list of decisions against past candles. The browser and the server run this same code,
// so the server can work out every result itself from the decisions alone.
import { type AccountSpec, DAY_OFFSET_HOURS, type LossLimits, ROLLOVER_UTC_HOUR, type SwapRates, type SymbolSpec } from "./config";
import { convert, direction, lotRules, margin, profit, type Rates, riskOf, type Side, stopOutReached, unitsOf } from "./money";

export type Ohlc = { o: number; h: number; l: number; c: number };
/** `time` is in milliseconds. Bid and ask are both kept, because the spread is part of the lesson. */
export type Candle = { time: number; bid: Ohlc; ask: Ohlc };

/** `at` is the candle you had just seen close when you decided. Nothing that candle did can fill you. */
export type Action =
  | { type: "open"; id: string; at: number; side: Side; lots: number; order?: "market" | "limit" | "stop"; price?: number; stop?: number; target?: number; setup?: string; /** The learner’s own answer to "does this fit your rulebook?" */ fits?: boolean }
  /** Sets both. Leaving one out removes it. */
  | { type: "modify"; id: string; at: number; stop?: number; target?: number }
  | { type: "close"; id: string; at: number }
  | { type: "cancel"; id: string; at: number };
type OpenAction = Extract<Action, { type: "open" }>;

export type ReplaySetup = {
  symbol: SymbolSpec;
  account: AccountSpec;
  startBalance: number;
  candles: Candle[];
  rates: Rates;
  limits: LossLimits;
  /** Left out means trades cost nothing to hold overnight. */
  swap?: SwapRates;
};

export type ExitReason = "stop" | "target" | "manual" | "stop_out" | "end";
export type ClosedTrade = {
  id: string; side: Side; lots: number; setup: string | null;
  openedAt: number; closedAt: number; entry: number; exit: number; reason: ExitReason;
  initialStop: number | null; stop: number | null; target: number | null;
  /** True once the stop was removed or moved further away, even if it was moved back. */
  stopLoosened: boolean;
  /** Planned loss as a percent of the balance when the order was placed. Null with no stop. */
  riskPct: number | null;
  balanceBefore: number;
  /** net = movement − spreadCost − commission + swap */
  net: number; movement: number; spreadCost: number; commission: number; swap: number;
  /** Price jumped past the stop or target, so it filled at the next price. */
  gapped: boolean;
  /** Stop and target were both inside one candle, so we assumed the stop. */
  unclear: boolean;
};
export type ReplayResult = {
  trades: ClosedTrade[];
  rejected: { id: string; at: number; reason: string }[];
  /** Orders that never filled and weren't cancelled. */
  waiting: string[];
  balance: number;
  lowestBalance: number;
  wentBelowFloor: boolean;
  /** Balance plus open trades at the close of each candle. */
  equity: number[];
};

type Pending = { a: OpenAction; price: number; riskPct: number | null };
type Position = Omit<ClosedTrade, "closedAt" | "exit" | "reason" | "net" | "movement" | "spreadCost" | "commission" | "gapped" | "unclear"> & {
  entrySpread: number; margin: number;
};

const dayOf = (time: number) => Math.floor((time + DAY_OFFSET_HOURS * 3_600_000) / 86_400_000);
/** How many nights' swap fall after `from`, up to and including `to`. Weekends have none, because one weekday counts three times. */
export function swapNights(from: number, to: number, tripleWeekday: number): number {
  const DAY = 86_400_000, shift = ROLLOVER_UTC_HOUR * 3_600_000;
  let nights = 0;
  for (let d = Math.floor((from - shift) / DAY) + 1; d * DAY + shift <= to; d++) {
    const weekday = new Date(d * DAY + shift).getUTCDay();
    if (weekday !== 0 && weekday !== 6) nights += weekday === tripleWeekday ? 3 : 1;
  }
  return nights;
}
const isPrice = (n: number | undefined) => n === undefined || (Number.isFinite(n) && n > 0);
/** You close a buy at the bid and a sell at the ask. */
const exitSide = (side: Side, k: Candle) => (side === "buy" ? k.bid : k.ask);
const entrySide = (side: Side, k: Candle) => (side === "buy" ? k.ask : k.bid);

export function runReplay(setup: ReplaySetup, actions: Action[]): ReplayResult {
  const { symbol, account, candles, rates, limits, startBalance } = setup;
  const trades: ClosedTrade[] = [];
  const rejected: ReplayResult["rejected"] = [];
  const equityLine: number[] = [];
  let positions: Position[] = [];
  let waiting: Pending[] = [];
  let balance = startBalance;
  let lowestBalance = startBalance;
  let day = NaN, dayStart = startBalance, dayHalted = false, stopped = false;
  const used = new Set<string>();

  const value = (p: Position, price: number) =>
    profit({ symbol, side: p.side, lots: p.lots, entry: p.entry, exit: price, account, rates }) - p.lots * account.commissionPerLot + p.swap;
  const heldMargin = () => positions.reduce((sum, p) => sum + p.margin, 0);
  const equityAt = (priceOf: (p: Position) => number) => positions.reduce((sum, p) => sum + value(p, priceOf(p)), balance);

  function close(p: Position, at: number, price: number, spread: number, reason: ExitReason, note: { gapped?: boolean; unclear?: boolean } = {}) {
    const perPrice = convert(unitsOf(symbol, p.lots, account), symbol.quote, account.currency, { ...rates, [symbol.id]: price });
    const spreadCost = ((p.entrySpread + spread) / 2) * perPrice;
    const commission = p.lots * account.commissionPerLot;
    const net = value(p, price);
    const { entrySpread: _, margin: __, ...shown } = p;
    trades.push({ ...shown, closedAt: at, exit: price, reason, net, movement: net + spreadCost + commission - p.swap, spreadCost, commission, gapped: false, unclear: false, ...note });
    positions = positions.filter((x) => x !== p);
    balance += net;
    lowestBalance = Math.min(lowestBalance, balance);
  }

  /** Opens a position, or explains why the account can't hold it. */
  function open(o: Pending, at: number, price: number, k: Candle, spread: number): Position | null {
    const need = margin(symbol, o.a.lots, price, account, rates);
    const free = equityAt((p) => exitSide(p.side, k).c) - heldMargin();
    if (need > free) {
      rejected.push({ id: o.a.id, at, reason: "There isn't enough free margin to hold a trade this big." });
      return null;
    }
    const p: Position = {
      id: o.a.id, side: o.a.side, lots: o.a.lots, setup: o.a.setup ?? null, openedAt: at, entry: price,
      initialStop: o.a.stop ?? null, stop: o.a.stop ?? null, target: o.a.target ?? null,
      stopLoosened: false, riskPct: o.riskPct, balanceBefore: balance, swap: 0, entrySpread: spread, margin: need,
    };
    positions.push(p);
    return p;
  }

  function checkLimits(equity: number) {
    if (limits.dailyHaltPct !== null && equity <= dayStart * (1 - limits.dailyHaltPct / 100)) dayHalted = true;
    if (limits.totalStopPct !== null && equity <= startBalance * (1 - limits.totalStopPct / 100)) stopped = true;
    const why = haltReason();
    if (!why) return;
    for (const w of waiting) rejected.push({ id: w.a.id, at: equityLine.length, reason: why });
    waiting = [];
  }
  const haltReason = () =>
    stopped ? "You reached the total loss limit. Stop and review before trading again."
    : dayHalted ? "You reached your loss limit for today. Come back tomorrow."
    : null;

  function processCandle(k: Candle, at: number) {
    const openSpread = k.ask.o - k.bid.o;

    // 1. Waiting orders. When one fills partway through a candle we can't see what came before or after,
    //    so we assume the worst: its stop can be hit in that candle, but its target isn't credited until the next.
    const filledInside = new Set<Position>();
    for (const w of [...waiting]) {
      const s = direction(w.a.side), q = entrySide(w.a.side, k);
      // A buy limit or a sell stop fills when price falls to it; the other two when price rises to it.
      const falls = (w.a.order === "limit") === (s > 0);
      const atOpen = falls ? q.o <= w.price : q.o >= w.price;
      const reached = atOpen || (falls ? q.l <= w.price : q.h >= w.price);
      if (!reached) continue;
      waiting = waiting.filter((x) => x !== w);
      const p = open(w, at, atOpen ? q.o : w.price, k, openSpread);
      if (p && !atOpen) filledInside.add(p);
    }

    // 2. A candle that opens past a target pays out at once, before anything else can happen.
    for (const p of [...positions]) {
      if (p.target === null || filledInside.has(p)) continue;
      const q = exitSide(p.side, k);
      if (direction(p.side) * (q.o - p.target) >= 0) close(p, at, q.o, openSpread, "target", { gapped: q.o !== p.target });
    }

    // 3. The bad direction first. Walk every trade from its first price to its worst one,
    //    closing stops and margin stop-outs in the order they'd happen.
    const path = new Map(positions.map((p) => {
      const s = direction(p.side), q = exitSide(p.side, k);
      const start = filledInside.has(p) ? p.entry - s * openSpread : q.o;
      const worst = s > 0 ? Math.min(start, q.l) : Math.max(start, q.h);
      return [p, { start, worst }] as const;
    }));
    const priceAt = (p: Position, t: number) => {
      const { start, worst } = path.get(p)!;
      return start + (worst - start) * t;
    };
    const broke = (t: number) => stopOutReached(equityAt((p) => priceAt(p, t)), heldMargin(), account.stopOutLevel);

    for (let now = 0; positions.length; ) {
      let nextStop: { p: Position; t: number } | null = null;
      for (const p of positions) {
        if (p.stop === null) continue;
        const { start, worst } = path.get(p)!, s = direction(p.side);
        if (s * (worst - p.stop) > 0) continue; // never got there
        const t = s * (start - p.stop) <= 0 ? 0 : (start - p.stop) / (start - worst);
        if (!nextStop || t < nextStop.t) nextStop = { p, t };
      }
      const until = Math.max(now, nextStop?.t ?? 1);
      if (broke(until)) {
        // Find the moment the money ran out, then close the biggest loser first, as brokers do.
        let lo = now, hi = until;
        if (broke(lo)) hi = lo;
        else for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (broke(mid)) hi = mid; else lo = mid; }
        if (!nextStop || hi < nextStop.t) {
          const loser = positions.reduce((a, b) => (value(b, priceAt(b, hi)) < value(a, priceAt(a, hi)) ? b : a));
          close(loser, at, priceAt(loser, hi), openSpread, "stop_out", { gapped: hi === 0 });
          now = hi;
          continue;
        }
      }
      if (!nextStop) break;
      const { p, t } = nextStop, s = direction(p.side), q = exitSide(p.side, k), { start } = path.get(p)!;
      const jumped = s * (start - p.stop!) < 0;
      const targetToo = p.target !== null && !jumped && !filledInside.has(p) && (s > 0 ? q.h >= p.target : q.l <= p.target);
      close(p, at, jumped ? start : p.stop!, openSpread, "stop", { gapped: jumped, unclear: targetToo });
      now = Math.max(now, t);
    }

    // 4. Then targets, for whatever is still open.
    for (const p of [...positions]) {
      if (p.target === null || filledInside.has(p)) continue;
      const s = direction(p.side), q = exitSide(p.side, k);
      if (s > 0 ? q.h >= p.target : q.l <= p.target) close(p, at, p.target, openSpread, "target");
    }
  }

  /** Returns a reason when the action can't be done. */
  function apply(a: Action, k: Candle): string | null {
    const now = { bid: k.bid.c, ask: k.ask.c }, spread = now.ask - now.bid;

    if (a.type === "open") {
      if (used.has(a.id)) return "That trade already exists.";
      const halted = haltReason();
      if (halted) return halted;
      const { min, step } = lotRules(symbol, account);
      if (!Number.isFinite(a.lots) || a.lots < min - 1e-9) return `The smallest size here is ${min} lots.`;
      if (Math.abs(a.lots / step - Math.round(a.lots / step)) > 1e-6) return `Sizes go up in steps of ${step} lots.`;
      const order = a.order ?? "market", s = direction(a.side);
      const market = a.side === "buy" ? now.ask : now.bid;
      const price = order === "market" ? market : a.price;
      if (price === undefined || ![price, a.stop, a.target].every(isPrice)) return "One of those prices doesn't make sense.";
      if (order !== "market") {
        const below = (order === "limit") === (s > 0);
        if (below ? price >= market : price <= market) return `A ${a.side} ${order} goes ${below ? "below" : "above"} the price now.`;
      }
      const problem = levels(a.side, a.stop, a.target, order === "market" ? now : s > 0 ? { ask: price, bid: price - spread } : { bid: price, ask: price + spread });
      if (problem) return problem;
      const risk = a.stop === undefined ? null
        : riskOf({ symbol, lots: a.lots, stopDistance: Math.abs(price - a.stop), account, rates: { ...rates, [symbol.id]: price } });
      const plan: Pending = { a, price, riskPct: risk === null ? null : (risk / balance) * 100 };
      if (order === "market") {
        if (!open(plan, a.at, price, k, spread)) return null; // already explained
      } else waiting.push(plan);
      used.add(a.id);
      return null;
    }

    if (a.type === "cancel") {
      const had = waiting.length;
      waiting = waiting.filter((w) => w.a.id !== a.id);
      return had === waiting.length ? missing(a.id, "There's no waiting order to cancel.") : null;
    }

    const p = positions.find((x) => x.id === a.id);
    if (!p) return waiting.some((w) => w.a.id === a.id) ? "This order hasn't filled yet. Cancel it and place a new one." : missing(a.id, "That trade isn't open.");
    if (a.type === "close") {
      close(p, a.at, exitSide(p.side, k).c, spread, "manual");
      return null;
    }
    if (![a.stop, a.target].every(isPrice)) return "One of those prices doesn't make sense.";
    const problem = levels(p.side, a.stop, a.target, now);
    if (problem) return problem;
    if (p.stop !== null && (a.stop === undefined || direction(p.side) * (a.stop - p.stop) < 0)) p.stopLoosened = true;
    p.stop = a.stop ?? null;
    p.target = a.target ?? null;
    return null;
  }

  /** Acting on a trade that was refused earlier needs no second message. */
  const missing = (id: string, reason: string) => (rejected.some((r) => r.id === id) ? null : reason);

  function levels(side: Side, stop: number | undefined, target: number | undefined, now: { bid: number; ask: number }): string | null {
    const s = direction(side);
    const [under, over] = s > 0 ? ["below", "above"] : ["above", "below"];
    // Compared with the price you'd close at, so neither can trigger the moment it's set.
    const here = s > 0 ? now.bid : now.ask;
    if (stop !== undefined && s * (here - stop) <= 0) return `The stop on a ${side} goes ${under} the price.`;
    if (target !== undefined && s * (target - here) <= 0) return `The target on a ${side} goes ${over} the price.`;
    return null;
  }

  actions.forEach((a, i) => {
    if (!Number.isInteger(a.at) || a.at < 0 || a.at >= candles.length) throw new Error("A decision points outside the chart");
    if (i && a.at < actions[i - 1]!.at) throw new Error("Decisions are out of order");
  });

  let next = 0;
  candles.forEach((k, at) => {
    const today = dayOf(k.time);
    if (today !== day) {
      day = today;
      dayStart = equityLine.at(-1) ?? startBalance;
      dayHalted = false;
    }
    if (setup.swap && at) {
      const nights = swapNights(candles[at - 1]!.time, k.time, setup.swap.tripleWeekday);
      for (const p of positions) p.swap += setup.swap[p.side] * p.lots * nights;
    }
    processCandle(k, at);
    const atClose = () => equityAt((p) => exitSide(p.side, k).c);
    checkLimits(atClose());
    while (next < actions.length && actions[next]!.at === at) {
      const a = actions[next++]!;
      const reason = apply(a, k);
      if (reason) rejected.push({ id: a.id, at, reason });
      checkLimits(atClose());
    }
    equityLine.push(atClose());
  });

  const left = waiting.map((w) => w.a.id);
  const last = candles.at(-1);
  if (last) for (const p of [...positions]) close(p, candles.length - 1, exitSide(p.side, last).c, last.ask.c - last.bid.c, "end");

  return { trades, rejected, waiting: left, balance, lowestBalance, wentBelowFloor: limits.floor !== null && lowestBalance < limits.floor, equity: equityLine };
}
