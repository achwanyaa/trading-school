import { drill, explain, lesson, q, replay, results, rounds } from "./build";

export const day005 = lesson(5, {
  open: ["Rules of the duel", explain("rules", "Ten charts, one call each time", ["Each chart is frozen at the moment of the decision. Make the call, then it plays on. With more than one of you, take turns: every chart is for one person, so nobody can copy.", "You’re scored on following the rule, not on whether the trade won. A right call can lose money and a wrong one can win. You’ll see both today."])],
  recall: [
    q("USD/JPY goes from 150.00 to 150.40. How many pips is that?", ["4 pips", "40 pips", "400 pips"], 1, "A yen pip is 0.01, and 0.40 is 40 of them."),
    q("You hold 0.02 lots of gold and it falls $5. You bought. What happened?", ["You lost $10", "You lost $1", "You lost $100"], 0, "0.02 lots is 2 ounces, and 2 × $5 is $10."),
    q("Why does every trade start slightly in the red?", ["The market moves against new trades", "You pay the spread as you get in", "Commission is charged twice"], 1, "You buy at the higher price and could only sell at the lower one."),
    q("You keep the same size but switch to higher leverage. What changes?", ["The value of a pip", "The deposit held", "The risk at your stop"], 1, "Leverage only changes the margin."),
  ],
  practice: [["Warm up", drill("warm", ["pip_money", "yen_pip", "gold_move", "spread_cost"], "One of everything from this week. Quick answers.", 10)]],
  challenge: ["First duel", rounds("duel", "Ten calls on hidden charts", ["The rule for today: if price moved 12 pips or more over the last 20 candles, trade the same way. If it moved less, stay out. If the spread is over 2 pips, stay out whatever price did.", "The arrow marks 20 candles ago. Read the distance off the price scale on the right."], "rule_call", 505, 10, "Count how many of your right calls lost money. That’s normal, and it’s why we score the decision."),
    replay("extra", "Then five trades each", ["Same rule, real buttons. Each of you gets your own market, so compare the scores and not the money.", "Risk 0.5% or less. That’s $5 on this $1,000 account."], { seed: 506, trades: 5 })],
  reveal: ["Compare your decisions", results("results", "extra", ["Different markets, same rule. Each of you, find the trade you’re least sure about, and explain it to the other.", "Whoever is newest should beat their own week, not the person with five years of trading."])],
  journal: ["Which call were you most sure of and got wrong?", "What will you do differently next week?"],
  tutor: ["the week’s basics: pips, lots, spread, margin, costs, yen and gold sizing, and why a decision is scored on the rule rather than on the result.", "How can a right decision lose money?", "Why do we stay out when the spread is wide?", "What did somebody else see today that you missed?"],
});
