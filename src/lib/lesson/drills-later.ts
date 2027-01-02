// Practice questions for day 4 onwards. Same rules as drills.ts: the app works out the answer, the learner spots the sensible one.
import { formatMoney } from "../engine/money";
import { gainToRecover, joinedRisk, kellyPct } from "./labs";
import type { Made, Pick } from "./drills";

const usd = (n: number) => formatMoney(n, "USD"), pct = (n: number, d = 0) => `${Number(n.toFixed(d))}%`, lot = (n: number) => `${n.toFixed(2)} lots`, r = (n: number) => `${n < 0 ? "−" : "+"}${Math.abs(n).toFixed(2)}R`;

export const LATER = {
  yen_pip: (pick) => {
    const lots = pick([0.01, 0.05, 0.1, 0.2, 0.5, 1]), rate = pick([125, 140, 150, 160]), yen = lots * 1000, money = yen / rate;
    return { q: `USD/JPY is ${rate}.00. What is one pip worth on ${lot(lots)}?`, right: usd(money), wrong: [usd(lots * 10), usd(money / 100)], why: `${lot(lots)} is ${(lots * 100_000).toLocaleString("en-US")} units. Times 0.01 is ${yen.toLocaleString("en-US")} yen. Divide by ${rate}.` };
  },
  gold_move: (pick) => {
    const lots = pick([0.01, 0.02, 0.05, 0.1, 0.5]), move = pick([0.5, 2, 3, 5, 8, 12]), money = lots * 100 * move;
    return { q: `You have ${lot(lots)} of gold and it moves $${move.toFixed(2)}. How much money is that?`, right: usd(money), wrong: [usd(money * 10), usd(money / 10)], why: `One lot is usually 100 ounces, so ${lot(lots)} is ${lots * 100} oz. Times $${move.toFixed(2)}.` };
  },
  to_dollars: (pick) => {
    const [cur, rate] = pick([["yen", 150], ["yen", 125], ["shillings", 130]] as const), amount = pick([1500, 3000, 6000, 7500, 19_500]), money = amount / rate;
    return { q: `A trade made ${amount.toLocaleString("en-US")} ${cur}. A dollar costs ${rate} ${cur}. What’s that in dollars?`, right: usd(money), wrong: [usd(amount * rate), usd(money * 10)], why: `Divide by ${rate}, because each dollar costs that many ${cur}.` };
  },
  order_type: (pick) => {
    const side = pick(["buy", "sell"] as const), above = pick([true, false]), now = pick([1.085, 1.092, 1.1, 1.2]), away = pick([20, 30, 50]) * 0.0001, kind = (side === "buy") === above ? "stop" : "limit", name = (k: string) => `${side === "buy" ? "Buy" : "Sell"} ${k}`;
    return { q: `Price is ${now.toFixed(4)}. You want to ${side} if it reaches ${(above ? now + away : now - away).toFixed(4)}. Which order?`, right: name(kind), wrong: [name(kind === "stop" ? "limit" : "stop"), `${side === "buy" ? "Buy" : "Sell"} at market`], why: kind === "limit" ? `${side === "buy" ? "Buying lower" : "Selling higher"} than now is a better price, so it’s a limit.` : `${side === "buy" ? "Buying higher" : "Selling lower"} than now means you want proof that it’s moving, so it’s a stop order.` };
  },
  stop_side: (pick) => {
    const side = pick(["buy", "sell"] as const), pips = pick([15, 20, 25, 40]), want = pick(["stop loss", "take profit"] as const), sign = (side === "buy" ? 1 : -1) * (want === "stop loss" ? -1 : 1), at = (s: number) => (1.1 + s * pips * 0.0001).toFixed(4);
    return { q: `You ${side === "buy" ? "bought" : "sold"} EUR/USD at 1.1000. Where does a ${pips}-pip ${want} go?`, right: at(sign), wrong: [at(-sign), (1.1 + (sign * pips) / 1000).toFixed(4)], why: `On a ${side}, a ${want} goes ${sign > 0 ? "above" : "below"} your entry. ${pips} pips is ${(pips * 0.0001).toFixed(4)}.` };
  },
  session_time: (pick) => {
    const [t, a, why] = pick([
      ["4 am", "Asia only", "Tokyo has opened. London is still hours away."], ["5 am", "Asia only", "Tokyo is open. London and New York are asleep."], ["8 am", "Asia only", "London opens around 11 am here in January."], ["10 am", "Asia only", "London is nearly there, but not yet."], ["2 pm", "London", "New York opens around 4 pm here in January."], ["7 am", "Asia only", "London opens around 11 am in Nairobi in winter, and 10 am in summer."], ["12 noon", "London", "London has opened. New York hasn’t."], ["1 pm", "London", "London is open and New York is still asleep."],
      ["5 pm", "London and New York", "Both are open. This is the busiest part of the day."], ["6 pm", "London and New York", "The overlap is usually the busiest time for EUR/USD."], ["7 pm", "London and New York", "London closes around 8 pm here in January."], ["9 pm", "New York only", "London closed around 8 pm."], ["10 pm", "New York only", "London has gone home. New York is still open."],
    ] as const);
    return { q: `It’s ${t} in Nairobi, in January. Which big centres are open?`, right: a, wrong: ["Asia only", "London", "London and New York", "New York only"].filter((x) => x !== a).slice(0, 2), why };
  },
  candle_read: (pick) => {
    const o = 1.1, body = pick([12, 20, 2, -12, -20, -2]), up = pick([2, 18]), down = pick([2, 18]), c = o + body * 0.0001, h = Math.max(o, c) + up * 0.0001, l = Math.min(o, c) - down * 0.0001, f = (n: number) => n.toFixed(4);
    const small = Math.abs(body) <= 2, right = small ? (up === down ? "Neither side won" : up > down ? "Buyers tried and were pushed back" : "Sellers tried and were pushed back") : body > 0 ? "Buyers won it" : "Sellers won it";
    return { q: `Open ${f(o)}, high ${f(h)}, low ${f(l)}, close ${f(c)}. What does the candle say?`, right, wrong: ["Buyers won it", "Sellers won it", "Neither side won"].filter((x) => x !== right).slice(0, 2), why: small ? `It closed almost where it opened. ${up === down ? "The wicks are about even." : `The long ${up > down ? "upper" : "lower"} wick shows a push that failed.`}` : `It closed ${Math.abs(body)} pips ${body > 0 ? "above" : "below"} its open.` };
  },
  lot_size: (pick) => {
    const balance = pick([1000, 2000, 5000, 10_000]), risk = pick([0.5, 1]), stop = pick([10, 20, 25, 40, 50]), allowed = (balance * risk) / 100, lots = Math.floor((allowed / (stop * 10)) * 100 + 1e-9) / 100;
    return { q: `$${balance.toLocaleString("en-US")} account, ${risk}% risk, ${stop}-pip stop on EUR/USD. What size?`, right: lot(lots), wrong: [lot(lots * 10), lot(lots >= 0.1 ? lots / 10 : lots * 2)], why: `You may lose ${usd(allowed)}. One lot over ${stop} pips is ${usd(stop * 10)}. Divide, then round down.` };
  },
  recover: (pick) => {
    const loss = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 90]), need = gainToRecover(loss);
    return { q: `The account falls ${loss}%. What gain gets you back to where you were?`, right: pct(need, 1), wrong: [pct(loss), pct(need * 2, 1)], why: `You have ${100 - loss} left out of 100 and need ${loss} more. ${loss} ÷ ${100 - loss} is ${pct(need, 1)}.` };
  },
  r_multiple: (pick) => {
    const risk = pick([5, 10, 20, 25, 50]), m = pick([-1, -0.5, 1, 1.5, 2, 3]), money = risk * m;
    return { q: `You planned to lose at most ${usd(risk)}. The trade ended at ${usd(money)}. What’s that in R?`, right: r(m), wrong: [r(-m), r(m * 2)], why: `R is what you risked. ${usd(money)} ÷ ${usd(risk)}.` };
  },
  expectancy: (pick) => {
    const win = pick([30, 40, 50, 60]), reward = pick([1, 1.5, 2, 3]), e = Number(((win / 100) * reward - (1 - win / 100)).toFixed(2)); // Rounded, or a break-even system comes out as a hair above zero.
    return { q: `A system wins ${win}% of the time. Wins pay ${reward}R and losses cost 1R. What’s the average trade?`, right: r(e), wrong: [r(e + 0.45), r(-e || 0.25)], why: `${win / 100} × ${reward} is ${((win / 100) * reward).toFixed(2)}. Take away ${(1 - win / 100).toFixed(2)} for the losses.` };
  },
  breakeven: (pick) => {
    const reward = pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), need = 100 / (1 + reward);
    return { q: `Wins pay ${reward}R and losses cost 1R. What win rate breaks even, before costs?`, right: pct(need, 1), wrong: [pct(100 - need === need ? 60 : 100 - need, 1), pct(need > 60 ? need + 15 : need / 2, 1)], why: `1 ÷ (1 + ${reward}).` };
  },
  cost_in_r: (pick) => {
    const stop = pick([5, 8, 10, 20, 40]), cost = pick([1, 1.5, 2]), c = cost / stop;
    return { q: `Spread and commission come to ${cost} pips. Your stop is ${stop} pips. What does each trade cost in R?`, right: `${c.toFixed(3)}R`, wrong: [`${(stop / cost / 10).toFixed(3)}R`, `${(c * 3).toFixed(3)}R`], why: `Cost ÷ stop: ${cost} ÷ ${stop}. A smaller stop makes the same cost bite harder.` };
  },
  profit_factor: (pick) => {
    const lost = pick([200, 400, 500, 800]), pf = pick([0.8, 1.2, 1.5, 2]), won = lost * pf;
    return { q: `Winning trades made ${usd(won)}. Losing trades lost ${usd(lost)}. What’s the profit factor?`, right: pf.toFixed(2), wrong: [(1 / pf).toFixed(2), (pf + 1).toFixed(2)], why: `Money won ÷ money lost. ${pf > 1 ? "Above 1 means it made money." : "Below 1 means it lost money."}` };
  },
  prop_room: (pick) => {
    const size = pick([5000, 10_000, 25_000, 50_000]), lost = pick([1, 2, 3, 4]), room = (size * (5 - lost)) / 100;
    return { q: `A $${size.toLocaleString("en-US")} challenge has a 5% daily limit, measured from the day’s starting balance of $${size.toLocaleString("en-US")}. You’re down ${lost}% today. How much more can you lose?`, right: usd(room), wrong: [usd((size * 5) / 100), usd((size * lost) / 100 === room ? room * 2 : (size * lost) / 100)], why: `5% is ${usd(size * 0.05)}. ${usd((size * lost) / 100)} is gone already. Open trades usually count too.` };
  },
  surprise: (pick) => {
    const [name, unit] = pick([["US inflation", "%"], ["New US jobs", "k"], ["US average pay growth", "%"]] as const), base = unit === "k" ? pick([150, 180, 220]) : pick([2, 3, 4]), step = unit === "k" ? 70 : pick([0.3, 0.4]), way = pick([1, -1, 0]), got = base + way * step, right = way > 0 ? "Usually up" : way < 0 ? "Usually down" : "Little reaction";
    return { q: `${name}: traders expected ${base}${unit} and got ${Number(got.toFixed(1))}${unit}. What does the dollar tend to do first?`, right, wrong: ["Usually up", "Usually down", "Little reaction"].filter((x) => x !== right), keepOrder: true, why: way ? `${way > 0 ? "Higher" : "Lower"} than expected makes ${way > 0 ? "high interest rates more" : "rate cuts more"} likely. It’s a tendency, and other news can beat it.` : "It matched. Most of it was already in the price." };
  },
  carry_side: (pick) => {
    const [a, x, b, y] = pick([["USD", 5, "JPY", 0.5], ["AUD", 4, "CHF", 1], ["EUR", 2, "USD", 4.5], ["GBP", 4.5, "JPY", 0.5], ["EUR", 2, "NZD", 5], ["USD", 5, "CHF", 1], ["NZD", 5, "JPY", 0.5], ["EUR", 2, "GBP", 4.5], ["CAD", 3, "JPY", 0.5], ["AUD", 4, "USD", 4.5], ["AUD", 4, "NZD", 5]] as const), buy = x > y;
    return { q: `Say ${a} pays ${x}% and ${b} pays ${y}%. Which side of ${a}/${b} earns the interest gap?`, right: buy ? "Buying it" : "Selling it", wrong: [buy ? "Selling it" : "Buying it", "Both sides"], why: `You want to hold the one that pays more, ${buy ? a : b}. The broker keeps a slice, so the swap you get is smaller than the gap. (Made-up rates.)` };
  },
  dollar_moves: (pick) => {
    const pair = pick(["EUR/USD", "GBP/USD", "USD/JPY", "USD/CHF", "AUD/USD", "USD/KES"]), up = pick([true, false]), first = pair.startsWith("USD"), rises = first === up;
    return { q: `The dollar gets ${up ? "stronger" : "weaker"} against everything. What does ${pair} do?`, right: rises ? "Goes up" : "Goes down", wrong: [rises ? "Goes down" : "Goes up"], keepOrder: true, why: `The dollar is ${first ? "first" : "second"} in ${pair}, so the price moves ${first ? "with" : "against"} it.` };
  },
  net_exposure: (pick) => {
    const all = [["Buy EUR/USD", -1], ["Buy GBP/USD", -1], ["Sell USD/JPY", -1], ["Sell EUR/USD", 1], ["Buy USD/JPY", 1], ["Sell AUD/USD", 1]] as const, a = pick(all), b = pick(all.filter((x) => x !== a)), c = pick(all.filter((x) => x !== a && x !== b)), net = a[1] + b[1] + c[1], word = (n: number) => `${Math.abs(n)}% ${n > 0 ? "on the dollar rising" : "on the dollar falling"}`;
    return { q: `Three trades, 1% risk on each: ${a[0]}, ${b[0]}, ${c[0]}. What’s your dollar bet, taken together?`, right: word(net), wrong: [word(-net), Math.abs(net) === 3 ? word(net / 3) : word(3 * Math.sign(net))], why: "Go through them one at a time and ask: do I want the dollar up or down?" };
  },
  luck_line: (pick) => {
    const n = pick([25, 64, 100, 144, 225, 400, 900]), line = 2 * Math.sqrt(n), beyond = pick([true, false]), total = Math.round(line * (beyond ? 1.4 : 0.6));
    return { q: `${n} trades of 1R each way have made +${total}R. Is that hard to explain by luck?`, right: beyond ? "Yes, it’s past the luck line" : "No, luck could do that", wrong: [beyond ? "No, luck could do that" : "Yes, it’s past the luck line"], keepOrder: true, why: `Luck alone rarely passes twice the square root of the trades. √${n} is ${Math.sqrt(n)}, so the line is ${line}R.` };
  },
  kelly_sum: (pick) => {
    const [w, b] = pick([[0.5, 1.5], [0.5, 2], [0.6, 1], [0.4, 2], [0.55, 1], [0.4, 3], [0.6, 1.5], [0.45, 2], [0.3, 4], [0.65, 1], [0.35, 3]] as const), k = kellyPct(w, b);
    return { q: `Wins ${pct(w * 100)} of the time, and wins pay ${b}R. What’s full Kelly?`, right: pct(k, 1), wrong: [pct(k * 2.5, 1), pct(k / 4, 1)], why: `Win rate minus (loss rate ÷ payoff): ${w} − ${(1 - w).toFixed(2)} ÷ ${b}. Traders use a small fraction of it.` };
  },
  vol_lots: (pick) => {
    const base = pick([0.1, 0.2, 0.4, 0.6, 0.8, 1]), k = pick([2, 0.5]), lots = base / k;
    return { q: `You trade ${lot(base)} when the usual daily range is 60 pips. Now it’s ${60 * k}. What size keeps the risk the same?`, right: lot(lots), wrong: [lot(base * k), lot(base)], why: `Moves are ${k === 2 ? "twice" : "half"} as big, so size is ${k === 2 ? "half" : "twice"} as big. The stop distance changes with the range too.` };
  },
  joined: (pick) => {
    const n = pick([4, 9, 16, 25]), link = pick([0, 1]), t = joinedRisk(n, 1, link);
    return { q: `${n} trades risk 1% each. They ${link ? "always move together" : "have no link at all"}. What’s the real risk, roughly?`, right: pct(t), wrong: [pct(link ? Math.sqrt(n) : n), pct(link ? n * 2 : 1)], why: link ? "Identical trades simply add up." : `With no link, it grows with the square root: √${n} is ${Math.sqrt(n)}.` };
  },
  need_win: (pick) => {
    const target = pick([5, 8, 10, 15, 20, 25]), cost = pick([1, 2]), need = ((target + cost) / (target * 2)) * 100;
    return { q: `Stop and target are both ${target} pips. Costs are ${cost} ${cost === 1 ? "pip" : "pips"} a trade. What win rate breaks even?`, right: pct(need, 1), wrong: ["50%", pct(need + 15, 1)], why: `(Stop + cost) ÷ (stop + target): ${target + cost} ÷ ${target * 2}.` };
  },
} satisfies Record<string, (pick: Pick) => Made>;
