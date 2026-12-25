import { card, cards, lesson, q, quiz, replay, results } from "./build";

export const day013 = lesson(13, {
  recall: [
    q("You bought. Price is moving your way. Which one never moves back?", ["The target", "A trailing stop", "The spread"], 1, "It follows the best price and stays there."),
    q("What does the Asian range mean?", ["The high and low of the quiet hours", "The biggest move of the day", "The yen’s pip size"], 0, "People watch what happens when London pushes out of it."),
    q("You close a trade by hand because it feels bad. What does that do to your decision score?", ["Nothing", "It costs the 15 points for exits", "It costs all 100"], 1, "Unless your rules allow closing by hand, it breaks the plan."),
    q("Which order can fill at a worse price than you asked for?", ["A buy limit", "A stop loss", "A sell limit"], 1, "A stop takes the next price available. A limit gives your price or better."),
  ],
  practice: [["What went wrong?", cards("wrong", "Six badly placed trades", "Each one has one main mistake. Find it.", ["Stop on the wrong side", "Too big", "Wrong order type", "Bad time"], [
    card("$1,000 account. Buy 0.50 lots of EUR/USD with a 20-pip stop.", 1, "That risks $100, which is 10% of the account."),
    card("Sell USD/JPY at 150.00, stop at 149.70, target 149.00.", 0, "On a sell, the stop goes above."),
    card("Price is 1.1000. Buy limit at 1.1040 to catch the breakout.", 2, "Buying above the price now is a buy stop."),
    card("Buy EUR/USD at 1 am in Nairobi with a 6-pip stop. The spread is 4 pips.", 3, "Most of the stop is used up by the spread at that hour."),
    card("Buy gold at $2,600 with a stop at $2,612.", 0, "On a buy, the stop goes below."),
    card("$200 account. Sell 0.10 lots of gold with a $10 stop.", 1, "0.10 lots is 10 ounces, so a $10 stop risks $100."),
  ])]],
  challenge: ["Fix it, then prove it", replay("fix", "Eight trades with nothing wrong", ["Look back at your own trades from this week and name the mistake you make most.", "Now take eight trades. One of you trades, and the next one along checks four things before saying yes: right side, right size, right order, right time."], { seed: 1313, trades: 8, who: "team", waiting: true })],
  reveal: ["Every order this week, and why", results("results", "fix", ["Look at the vetoes. Which check caught the most?"]), quiz("wrap", "Week 2 in five questions", [
    q("A buy stop goes…", ["below the price now", "above the price now", "at the price now"], 1, "It waits for price to rise first."),
    q("You bought at 1.1000 with a stop at 1.0980 on 0.05 lots. What’s at risk?", ["$1", "$10", "$20"], 1, "20 pips at $0.50 a pip."),
    q("What does an MT5 trailing stop need?", ["The program running and connected", "A bigger deposit", "A limit order"], 0, "The normal stop loss doesn’t need it, but the trailing one does."),
    q("London opens at about what time in Nairobi in January?", ["8 am", "11 am", "4 pm"], 1, "And 10 am once Europe changes its clocks."),
    q("A friend’s broker wants a fee before it pays a withdrawal. What do you tell them?", ["Pay it quickly", "Stop, it’s a scam", "Ask for a discount"], 1, "Real brokers don’t ask for money to release your money."),
  ])],
  journal: ["What was your most common mistake this week, and what will stop it next week?"],
  tutor: ["everything from week 2: order types, stop loss, take profit, trailing stops, slippage, sessions in Nairobi time, MT5, brokers and scams.", "What four checks do you make before every order?", "Which mistake from this week costs the most money?", "Explain slippage to someone who has never traded."],
});
