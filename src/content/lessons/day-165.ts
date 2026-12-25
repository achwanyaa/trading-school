import { card, cards, explain, guess, lab, lesson, lookBack, q, todo, write } from "./build";

export const day165 = lesson(165, {
  open: ["45 tries", guess("open", "You have five years of data and no skill at all. How many random strategies do you need to try until one looks good?", ["Thousands", "About 45", "It never happens"], 1, "A 2014 paper worked it out. With five years of data, after about 45 tries you’d expect one to look like a good strategy, by luck alone.", "How many versions have you tried since April?")],
  recall: [
    q("88% winners and one loss of 9R. What’s the shape?", ["Small gains, rare big loss", "Balanced"], 0, "The steamroller."),
    q("Carry crashes tend to come with…", ["calm in other markets", "fear everywhere"], 1, "So it doesn’t spread your risk."),
    q("One of twelve ideas passed. You report…", ["the one", "one of twelve"], 1, "That’s today’s whole lesson."),
  ],
  learn: [
    ["The paper", explain("paper", "Pseudo-mathematics and financial charlatanism", ["Bailey, Borwein, López de Prado and Zhu, 2014. The title is as angry as it sounds. They show how easy it is to make a beautiful backtest without any edge, and say that a test which hides how many versions were tried is worth nothing.", "The more you try, the higher the bar must be. And the more settings a strategy has, the more versions you’ve tried without noticing."])],
    ["Raise the bar", explain("bar", "A simple version for us", "How good should the best of many look, if there’s nothing in any of them? With 100 trades of 1R each:", { table: [["Versions tried", "The luckiest will show about"], ["1", "0R"], ["10", "+15R"], ["50", "+22R"], ["200", "+27R"], ["1,000", "+32R"]], after: "So after 200 versions, +27R in 100 trades is what nothing looks like. The best protection is still the same: few tries, all counted, and unseen data at the end." })],
  ],
  practice: [
    ["Make a fake winner", lab("fake", "The best of nothing", "Everyone here has no skill. Slide up the number of tries and watch the best one shine. Compare it with the table.", "best_of", { people: 200, trades: 100 }), cards("how-many", "How many tries was that?", "Count the versions, including the hidden ones.", ["1", "12", "Hundreds"], [
      card("One rule, taken from a paper, tested once.", 0, "Clean. Though the paper’s authors may have tried several."),
      card("Three stops and four targets, all tested.", 1, "3 × 4."),
      card("MT5’s optimiser, with two settings from 10 to 50.", 2, "41 × 41 is 1,681."),
      card("A bot you bought, with 14 settings “already tuned”.", 2, "Somebody tried them. They just didn’t say."),
      card("Six pairs, two timeframes.", 1, "6 × 2. Choosing the pair counts too."),
    ])],
    ["Read the original", todo("read", "Ten minutes is enough", ["Search for “Pseudo-Mathematics and Financial Charlatanism”. It was published by the American Mathematical Society and is free to read.", "Read the abstract and the conclusion. What do they ask people to report?", "Find the part about five years and 45 tries."])],
  ],
  challenge: ["Your own count", lookBack("ideas", "The last count you wrote", "From the scalping week.", "d158-verdict"), write("count", "Every version this year", "Go through your journal, reports and folders. Round up, not down.", ["Ideas tested", "Versions of each, roughly, including settings I tried by hand", "Total number of tries", "My best result, and its number of trades", "What the luckiest of that many would have shown", "Am I above that? What do I do now?"])],
  reveal: ["Say your number out loud", explain("honest", "Nobody’s is small", ["If your best strategy is above the bar, wonderful. Its result on unseen data matters more than ever. If it isn’t, you still have the most honest number most traders never work out.", "Tomorrow: two minutes each. Sell me a paper."])],
  journal: ["How does your count change your trust in your strategy?"],
  tutor: ["false backtests from many tries (Bailey, Borwein, López de Prado and Zhu, 2014): the best of many looks good by luck, settings count as tries, so report how many and keep unseen data.", "How many versions did you try?", "Why does trying more raise the bar?", "What would you ask someone selling a tuned bot?"],
});
