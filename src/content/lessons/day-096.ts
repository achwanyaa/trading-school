import { card, cards, drill, explain, lesson, q } from "./build";

export const day096 = lesson(96, {
  open: ["Find the lie", explain("rules", "Five impressive reports", ["Each report has one planted mistake. Vote in secret, then explain. A point for the right answer, and one more if your explanation convinces the others."])],
  recall: [
    q("What should you read first in a report?", ["Profit", "Number of trades"], 1, "Boring numbers first."),
    q("The AI’s code gives a 95% win rate. You suspect…", ["genius", "a bug"], 1, "Check trades by hand."),
    q("When may you look at the unseen years?", ["Once, at the end", "Whenever you’re curious"], 0, "After that they’re not unseen."),
  ],
  practice: [["Sharpen up", drill("warm", ["expectancy", "profit_factor", "cost_in_r"], "Reports hide things in sums.", 10)]],
  challenge: ["Kill the backtest", cards("five", "Five backtests", "What’s wrong with each?", ["It saw the future", "Costs are missing", "Overfitted", "Losers were left out"], [
    card("“If today closes higher than it opened, buy at today’s open.” 71% wins over 900 trades.", 0, "At the open you can’t know how the day will close."),
    card("“Scalper, 14,000 trades a year, average +0.3 pips.” It says “raw prices” in the small print.", 1, "No spread or commission. At 0.3 pips, any cost kills it."),
    card("“We tested 25 shares of the biggest companies today, back to 2005. +18% a year.”", 3, "They chose the companies that survived and grew. Those that failed aren’t in the list."),
    card("“EMA 17 and 143, not on Tuesdays, only when RSI is between 41 and 46. Perfect line.”", 2, "Ask why 17. The answer is always “it fitted”."),
    card("“Buys when price is at the lowest of the week.” 83% wins.", 0, "You only know it was the week’s low once the week is over."),
  ]), cards("code", "Now in code", "You don’t need to be a programmer. Read it slowly. Close[0] is the candle still forming, and Close[1] is the last finished one.", ["Looks fine", "Peeks at the future", "Forgets a cost or limit"], [
    card("What about this one?", 1, "It uses tomorrow’s close to decide today.", { code: `signal[i] = close[i + 1] > close[i]` }),
    card("And this?", 0, "It uses two finished candles.", { code: `if (Close[1] > Close[2]) Buy();` }),
    card("This one?", 1, "The highest high of the whole file includes the future.", { code: `top = max(high)\nif high[i] > top * 0.99: sell()` }),
    card("Last one.", 2, "Profit is worked out from the same price on both sides. No spread, no commission.", { code: `profit = (exit_mid - entry_mid) * size` }),
  ])],
  reveal: ["One of them peeked", explain("peek", "The mistake with a name", ["Using information you couldn’t have had yet is called look-ahead bias. It’s the easiest one to make by accident, especially when an AI writes the code.", "Check your own test from Wednesday for it, tonight."])],
  journal: ["Which mistake might be hiding in your own test?"],
  tutor: ["hidden mistakes in backtests: look-ahead (using the future), missing costs, overfitting and survivorship; reading simple code for them.", "What’s look-ahead bias?", "Why does the list of today’s biggest companies fool you?", "How would you check your own test for these?"],
});
