import { drill, explain, guess, lab, lesson, q, write } from "./build";

export const day081 = lesson(81, {
  open: ["Five small bets", guess("open", "Five trades, 1% each, all against the dollar, and nearly identical. The dollar jumps. What do you lose?", ["1%", "Close to 5%", "2.5%"], 1, "They all lose together. Your 1% rule was kept five times and broken once.", "Today you’ll cut a pile like that back to size.")],
  recall: [
    q("Correlation of −1 means…", ["no link", "always opposite", "always together"], 1, "One up, one down."),
    q("What does correlation compare?", ["Daily moves", "Final prices", "Spreads"], 0, "Step by step."),
    q("You buy EUR/USD and buy USD/CHF. Usually they…", ["double up", "mostly cancel out"], 1, "They’re strongly opposite."),
  ],
  learn: [
    ["Take trades apart", explain("legs", "Every trade is two bets", ["Buying EUR/USD means long euro and short dollar. “Long” is what you hold, and “short” is what you owe. Write both for every trade, then add up each currency."], { table: [["Trade, 1% each", "Dollar", "Euro", "Pound", "Yen"], ["Buy EUR/USD", "−1", "+1", "", ""], ["Buy GBP/USD", "−1", "", "+1", ""], ["Sell USD/JPY", "−1", "", "", "+1"], ["Buy EUR/JPY", "", "+1", "", "−1"], ["Total", "−3", "+2", "+1", "0"]], after: "Three units short of the dollar. That’s the trade you really have." })],
    ["Between 1 and 5", explain("real", "What five trades really risk", ["If they’re identical, five 1% trades risk 5%. If they have nothing to do with each other, bad luck on one is often balanced by another, and it’s closer to 2.2%.", "Most real piles are somewhere in between, and closer to the top than people think."], { after: "Three ways to cut it: drop the twins, make every trade smaller, or set a cap for each currency. A cap is easiest to follow when you’re busy." })],
  ],
  practice: [
    ["What’s the dollar bet?", drill("net", ["net_exposure"], "Three trades each time. Count the dollars.", 8)],
    ["Slide the link", lab("slide", "See it grow", "Five trades at 1% each. Slide the link from 0 to 1 and watch the total. Then find the size that brings it back to 1%.", "exposure", { n: 5, each: 1, link: 0 }), drill("joined", ["joined"], "The two extremes. Real life is in between.", 6)],
  ],
  challenge: ["Cut it back to 1%", explain("pile", "Your partner left you this", "Five open trades, each risking 1%. Work together: take them apart, then decide what stays.", { table: [["Trade", "Risk"], ["Buy EUR/USD", "1%"], ["Buy GBP/USD", "1%"], ["Buy AUD/USD", "1%"], ["Buy gold", "1%"], ["Sell USD/CHF", "1%"]] }), guess("pile-q", "How big is the dollar bet?", ["1% short", "3% short", "5% short"], 2, "Every one of them needs a weaker dollar. Gold is priced in dollars, and selling USD/CHF sells dollars too."), write("fix", "Your plan", "There are several good answers. Say why yours is one.", ["What we closed, what we made smaller, and why", "The true risk now, roughly", "Our cap for any one currency"])],
  reveal: ["Tomorrow, the desk", explain("next", "Everything together", ["Add the currency cap to your rulebook. Tomorrow you’ll build one outlook together and defend it."])],
  journal: ["Have you had several trades open that were really one? What would you do now?"],
  tutor: ["taking trades apart into currencies, adding up exposure, and cutting it: drop twins, shrink every trade, or cap each currency; five linked 1% trades can risk close to 5%.", "Take one of your trades apart. What are the two bets?", "Why is five trades of 1% not always 5%?", "What’s your cap for one currency?"],
});
