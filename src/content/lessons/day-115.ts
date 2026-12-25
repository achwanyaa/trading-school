import { card, cards, explain, guess, lab, lesson, q, quiz, todo, write } from "./build";

export const day115 = lesson(115, {
  open: ["Try to break it", guess("open", "A bridge has held 100 cars. How do you find out if it’s safe?", ["Send another car like the others", "Put far more weight on it than it should ever carry"], 1, "You learn the most by trying to break things. Better you, today, than the market, later.")],
  recall: [
    q("The order of a full test starts with…", ["the shuffle", "unseen data with costs"], 1, "If it fails that, stop."),
    q("You found a bug in the test code. You…", ["leave it, the result was good", "fix it, note it and run again"], 1, "The rules haven’t changed. The mistake has."),
    q("Break-even is inside your range. That means…", ["not proven yet", "it loses"], 0, "You need more trades."),
  ],
  learn: [
    ["Three attacks", explain("three", "What to throw at it", "A strong system gets worse under attack. A weak one falls over.", { table: [["Attack", "What to do", "A bad sign"], ["Different years", "Look at each year alone", "All the profit is in one year"], ["Worse costs", "Raise the cost by half, then double it", "A small rise turns it negative"], ["Missing best trade", "Take out the best one, then the best three", "Without them there’s nothing left"]] })],
    ["Fair attacks only", explain("fair", "What doesn’t count", ["Changing the rules isn’t an attack. Neither is a cost nobody would ever pay. The question is always: could this really happen to me?", "And don’t defend by adding a filter that removes the bad year. That’s painting the target again."])],
  ],
  practice: [
    ["Costs go up", lab("costs", "How much can an edge take?", "Set an edge like yours, in pips. Raise the cost until the line turns down. How far is that from what you pay now?", "backtest_costs", { cost: 1, trades: 400, edge: 2 }), quiz("edges", "Quick check", [q("Your edge is 1.5 pips after costs. Costs double from 1.2 to 2.4. What’s left?", ["0.3 pips", "1.5 pips", "Nothing"], 0, "It loses another 1.2."), q("120 trades made +18R. The best three made +15R. Without them?", ["+3R from 117 trades", "Still +18R"], 0, "It’s living off three trades."), q("One year made +25R, and the other four −2R each. Your verdict?", ["Good on average", "It depends on one kind of year"], 1, "What was different about it? Can you count on it again?")])],
    ["Does it survive?", cards("survive", "Six attack reports", "What’s your verdict?", ["Strong", "Fragile", "Dead"], [
      card("Costs up by half: +0.11R becomes +0.07R.", 0, "Worse, but standing."),
      card("Costs up by half: +0.03R becomes −0.01R.", 1, "One bad broker month and it’s gone."),
      card("Without the best trade: +0.09R becomes +0.08R.", 0, "It doesn’t need luck."),
      card("Without the best three: +0.05R becomes −0.06R.", 1, "Those three were the whole system."),
      card("Four years out of five were losing.", 2, "There’s one lucky year, and that’s all."),
      card("Each year between +0.02R and +0.12R.", 0, "Uneven, but always the right side."),
    ])],
  ],
  challenge: ["Attack each other", todo("swap", "Swap strategies", ["Give your trade table to the person on your left. They attack for ten minutes.", "They must try all three: one year at a time, costs up by half and then doubled, and without the best one and best three.", "You may answer questions. You may not change anything."]), write("damage", "The damage report", "Fill in your own, from what your attacker found.", ["Year by year", "With costs up by half, and doubled", "Without the best one, and the best three", "What’s left, in one sentence"])],
  reveal: ["What survives is what you have", explain("left", "Not what you hoped for", ["Write the smaller number at the top of your rulebook. From now on, that’s your edge. If reality beats it, wonderful.", "If nothing survived, you know where to look: the weakest of the three attacks."])],
  journal: ["Which attack hurt your strategy most?"],
  tutor: ["stress testing: look at each year, raise costs by half and double, remove the best one and best three trades; attacks must be realistic; don’t answer an attack with a new filter.", "Which attack did your strategy handle worst?", "Why take out the best trade?", "What isn’t a fair attack?"],
});
