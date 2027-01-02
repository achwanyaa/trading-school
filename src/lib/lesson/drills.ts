// Practice questions, made up as needed. The app works out every answer; the learner has to spot the sensible one.
import { formatMoney } from "../engine/money";
import { rng } from "../market/simulate";
import { LATER } from "./drills-later";

export type DrillQuestion = { q: string; options: string[]; answer: number; why: string };
export type Pick = <T>(list: readonly T[]) => T;
export type Made = { q: string; right: string; wrong: string[]; why: string; keepOrder?: boolean };

const usd = (n: number) => formatMoney(n, "USD");
const lotsText = (n: number) => n.toFixed(2);
const LOTS = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1] as const;

const FIRST = {
  direction: (pick) => {
    const side = pick(["buy", "sell"] as const), pair = pick(["EUR/USD", "GBP/USD", "USD/JPY", "USD/KES"]), up = pick([true, false]);
    const win = (side === "buy") === up, first = pair.slice(0, 3);
    return {
      q: `You ${side} ${pair} and the price ${up ? "rises" : "falls"} a long way. Do you make money?`,
      right: win ? "Yes, a profit" : "No, a loss", wrong: [win ? "No, a loss" : "Yes, a profit"], keepOrder: true,
      why: side === "buy" ? `You own ${first}, so you want it to be worth more. The price ${up ? "rose" : "fell"}.` : `You sold ${first} first, so you want to buy it back for less. The price ${up ? "rose" : "fell"}.`,
    };
  },
  pip_count: (pick) => {
    const yen = pick([false, false, true]), pips = pick([5, 8, 12, 15, 25, 40, 60, 75]), up = pick([true, false]);
    const from = yen ? pick([148.2, 150.05, 151.4]) : pick([1.085, 1.092, 1.1015, 1.12]), size = yen ? 0.01 : 0.0001, show = (n: number) => n.toFixed(yen ? 2 : 4);
    return {
      q: `${yen ? "USD/JPY" : "EUR/USD"} goes from ${show(from)} to ${show(from + (up ? 1 : -1) * pips * size)}. How far is that?`,
      right: `${pips} pips`, wrong: [`${pips / 10} pips`, `${pips * 10} pips`],
      why: `A pip is ${size} here, so count in the ${yen ? "second" : "fourth"} decimal place.`,
    };
  },
  pip_money: (pick) => {
    const lots = pick(LOTS), pips = pick([5, 10, 15, 20, 30, 50]), money = lots * 10 * pips;
    return {
      q: `You have ${lotsText(lots)} lots of EUR/USD and price moves ${pips} pips. How much money is that?`,
      right: usd(money), wrong: [usd(money / 10), usd(money * 10)],
      why: `${lotsText(lots)} lots is ${usd(lots * 10)} a pip. Times ${pips} is ${usd(money)}.`,
    };
  },
  margin: (pick) => {
    const lots = pick(LOTS), leverage = pick([30, 50, 100, 200, 400, 500]), value = lots * 110_000, hold = value / leverage;
    return {
      q: `EUR/USD is 1.1000. You buy ${lotsText(lots)} lots at 1:${leverage}. What deposit is held?`,
      right: usd(hold), wrong: [usd(hold * 10), usd(hold / 10)],
      why: `The trade is worth ${usd(value)}. Divide by ${leverage}.`,
    };
  },
  same_pip: (pick) => {
    const lots = pick([0.01, 0.1, 1] as const), [low, high] = pick([[50, 100], [100, 400], [100, 500], [50, 500]] as const), pip = lots * 10;
    return {
      q: `At 1:${low}, a pip on ${lotsText(lots)} lots of EUR/USD is ${usd(pip)}. What is it at 1:${high}?`,
      right: `Still ${usd(pip)}`, wrong: [usd((pip * high) / low), usd((pip * low) / high)],
      why: "Leverage changes the deposit. Only the size changes what a pip is worth.",
    };
  },
  margin_level: (pick) => {
    const margin = pick([20, 50, 100, 200]), pct = pick([40, 45, 60, 80, 150, 300, 500]), equity = (margin * pct) / 100, out = pct <= 50;
    return {
      q: `Your margin is ${usd(margin)} and your equity is ${usd(equity)}. Your broker closes trades at 50%. What happens?`,
      right: out ? `Level ${pct}%: closed for you` : `Level ${pct}%: still open`,
      wrong: [out ? `Level ${pct}%: still open` : `Level ${pct}%: closed for you`, `Level ${Math.round(10_000 / pct)}%: ${out ? "still open" : "closed for you"}`],
      why: `${usd(equity)} ÷ ${usd(margin)} is ${pct}%, which is ${out ? "50% or less" : "above 50%"}.`,
    };
  },
  spread_cost: (pick) => {
    const lots = pick(LOTS), spread = pick([0.5, 0.8, 1, 1.2, 2, 3]), cost = lots * 10 * spread;
    return {
      q: `The spread on EUR/USD is ${spread} pips. What does it cost to open and close ${lotsText(lots)} lots?`,
      right: usd(cost), wrong: [usd(cost * 2), usd(cost / 10)],
      why: `${usd(lots * 10)} a pip times ${spread}. You pay the gap once for the whole trade, not at each end.`,
    };
  },
  commission: (pick) => {
    const lots = pick([0.1, 0.2, 0.5, 1, 2] as const), per = pick([5, 6, 7] as const), pay = lots * per;
    return {
      q: `A broker charges $${per} a lot for a full trade. You trade ${lotsText(lots)} lots. What do you pay?`,
      right: usd(pay), wrong: [usd(pay * 10), usd(pay / 10)],
      why: `${lotsText(lots)} times $${per}. On EUR/USD that's ${per / 10} pips, whatever the size.`,
    };
  },
  total_cost: (pick) => {
    const lots = pick([0.1, 0.2, 0.5, 1] as const), spread = pick([0.2, 0.5, 0.8, 1] as const), a = lots * 10 * spread, b = lots * 7;
    return {
      q: `Spread ${spread} pips, plus $7 a lot commission. What does ${lotsText(lots)} lots of EUR/USD cost in all?`,
      right: usd(a + b), wrong: [usd(a), usd(b)],
      why: `Spread ${usd(a)} plus commission ${usd(b)}. Quoting only one of them is the usual mistake.`,
    };
  },
  swap: (pick) => {
    const lots = pick([0.1, 0.2, 0.5, 1] as const), side = pick(["buy", "sell"] as const), rate = side === "buy" ? -7 : 3;
    const [when, nights] = pick([["Monday night only", 1], ["Monday and Tuesday nights", 2], ["Wednesday night only", 3], ["Tuesday and Wednesday nights", 4]] as const), sum = rate * lots * nights;
    const plain = nights === 1 ? rate * lots * 3 : rate * lots * (nights === 2 ? 1 : nights - 2);
    return {
      q: `Swap is −$7 a lot for a buy and +$3 for a sell, tripled on Wednesday. You hold a ${side} of ${lotsText(lots)} lots over ${when}. What's the swap?`,
      right: usd(sum), wrong: [usd(plain), usd(-sum)],
      why: `That counts as ${nights} ${nights === 1 ? "night" : "nights"}: ${lotsText(lots)} × ${nights} × ${usd(rate)}.`,
    };
  },
} satisfies Record<string, (pick: Pick) => Made>;

const KINDS = { ...FIRST, ...LATER };
export type DrillKind = keyof typeof KINDS;
export const DRILL_KINDS = Object.keys(KINDS) as DrillKind[];

/** Question `n` of a drill. The same seed and number always give the same question, so a refresh doesn't change it. */
export function drillQuestion(kinds: readonly DrillKind[], seed: number, n: number): DrillQuestion {
  const random = rng(seed * 7919 + n);
  random();
  const pick: Pick = (list) => list[Math.floor(random() * list.length)]!;
  const made: Made = KINDS[kinds[n % kinds.length]!](pick);
  // Two wrong answers can come out the same, so repeats are dropped.
  const options = [...new Set([made.right, ...made.wrong])];
  if (made.keepOrder) options.sort().reverse();
  else for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [options[i], options[j]] = [options[j]!, options[i]!];
  }
  return { q: made.q, options, answer: options.indexOf(made.right), why: made.why };
}

/** All the questions of one drill, with none asked twice. The same seed always gives the same list. */
export function drillSet(kinds: readonly DrillKind[], seed: number, count: number): DrillQuestion[] {
  const asked = new Set<string>();
  return Array.from({ length: count }, (_, n) => {
    let question = drillQuestion(kinds, seed, n);
    // Steps that are a multiple of the number of kinds keep the kinds in turn. It gives up if a kind really has run out.
    for (let again = 1; asked.has(question.q) && again <= 200; again++) question = drillQuestion(kinds, seed, n + again * 1000 * kinds.length);
    asked.add(question.q);
    return question;
  });
}
