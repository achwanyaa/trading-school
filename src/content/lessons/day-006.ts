import { drill, lesson, lookBack, q, replay, results, write } from "./build";

export const day006 = lesson(6, {
  recall: [
    q("Which costs do you pay even on a trade you close the same day?", ["Spread and commission", "Swap only", "Spread, commission and swap"], 0, "Swap is only for trades held overnight."),
    q("0.05 lots of EUR/USD, 20-pip stop. What’s at risk?", ["$1", "$10", "$100"], 1, "0.05 lots is $0.50 a pip, and 20 of those is $10."),
    q("Your margin level is 60% and your broker’s stop-out is 50%. What happens now?", ["Trades are closed for you", "Nothing yet, but you’re close", "You get your margin back"], 1, "At 50% the broker starts closing trades. You should never be this near."),
  ],
  practice: [["Fill the gaps", drill("gaps", ["margin", "margin_level", "commission", "swap", "yen_pip", "gold_move"], "Six kinds of question from the week. Say which kind it is before you answer.", 12)]],
  challenge: ["Day 1’s chart, one week later", replay("again", "Same market as your first day, with everything you know now", ["This is the kind of market you met on day 1, but now you have stops, targets, a size limit and a rule.", "Take ten trades. Before each one, say out loud: my risk is this many dollars."], { seed: 1973, trades: 10, balance: 200, volPips: 2.6 }),
  ],
  reveal: ["You then, you now", lookBack("then", "What you wrote on day 1", "Read your own answers from the first day out loud.", "d1-guess"), results("results", "again", ["Compare this with day 1, when you tried 1.00 lot on $200. What’s different isn’t the market."]),
    write("now", "Answer the same three again", "Write what you’d say today.", ["What does a forex broker actually do? (today’s answer)", "Why do most beginners lose money? (today’s answer)", "Your trade is losing. What do you do? (today’s answer)"])],
  journal: ["What’s the most useful thing you learned this week?"],
  tutor: ["everything from week 1: pairs, pips, lots, spread, margin, leverage, stop-outs, commission, swap, yen and gold.", "What would you tell yourself on day 1?", "Which idea from this week is still fuzzy?", "Why did 1.00 lot kill a $200 account so quickly?"],
});
