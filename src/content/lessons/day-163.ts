import { card, cards, explain, guess, lesson, q, quiz, todo, write } from "./build";

export const day163 = lesson(163, {
  open: ["Same recipe, small kitchen", guess("open", "You cook a restaurant’s recipe at home, with other ingredients and a small oven. Should it taste the same?", ["Yes, or the recipe is a lie", "Similar at best. The differences teach you something"], 1, "Rebuilding a paper is like that. You learn most from what doesn’t match.")],
  recall: [
    q("Which part of a paper do sellers leave out?", ["The question", "The catch"], 1, "Costs, dates and limits."),
    q("In the momentum paper, the signal is…", ["the last 12 months", "yesterday’s candle"], 0, "Up over the year: hold. Down: sell."),
    q("The paper used 58 markets. You have four. Expect…", ["a bumpier result", "the same line"], 0, "Fewer markets, more luck."),
  ],
  learn: [
    ["The small version", explain("small", "What to keep, what to drop", ["Keep the idea and drop the size. Keep: the sign of the last 12 months, hold for one month, same risk for each market. Drop: 58 markets and complicated weighting."], { table: [["", "The paper", "Yours"], ["Markets", "58", "4 to 8 that your broker has"], ["Signal", "Last 12 months up or down", "The same"], ["Hold", "1 month", "The same"], ["Size", "Smaller when volatile", "The same, from ATR"], ["Costs", "Small, futures", "Your spread and swap"]], after: "Swap matters here. You hold for months, and it can eat the whole edge." })],
    ["Write the marks first", explain("first", "You know the drill", ["What would count as “the idea is still there”? Perhaps: positive before costs in most of the markets, and better than always buying.", "Decide too what counts as “useful for us”: positive after spread and swap, with a fall you can live with. Those are two different questions."])],
  ],
  practice: [
    ["The brief", write("brief", "Your brief to the AI", "Short, exact and with no room for guessing.", ["Markets and years", "Signal and holding time, exactly", "Size and costs, swap included", "Marks: is the idea alive? Is it useful for us?", "What the AI may not change"]), quiz("order", "Quick check", [q("The signal uses prices up to the end of March. When may you buy?", ["At March’s last price", "At the first price in April"], 1, "Otherwise you’re looking ahead."), q("Why compare it with always buying?", ["If everything rose, buying would have worked as well", "It’s tradition"], 0, "You want to know what momentum adds."), q("You try 6, 9, 12 and 15 months, and keep the best. That’s…", ["thorough", "overfitting"], 1, "The paper said 12. Test 12.")])],
    ["Get the data", todo("data", "Daily prices", ["In MT5, export daily candles for four to eight markets, as far back as you can. Mix them: a dollar pair, a yen pair, gold, an index if you have one.", "Check them: gaps, mad prices and a start date for each.", "Write down each symbol’s swap, long and short."])],
  ],
  challenge: ["Rebuild it", todo("build", "Direct, don’t watch", ["Send the brief. Have the AI repeat it and list its assumptions.", "Ask for a table of months: signal, entry, exit, result. Check three by hand.", "Then ask for four lines on one chart: before costs, after spread, after swap, and always buying."]), write("result", "What came out", "Next to what you expected.", ["Before costs, for each market", "After spread and swap", "Against always buying", "Is the idea alive? Is it useful for us?"])],
  reveal: ["Yours is worse than theirs. Why?", cards("why", "Real reason or excuse?", "Five explanations.", ["Good reason", "Excuse"], [
    card("“We’ve four markets. They had 58.”", 0, "It makes a very big difference."),
    card("“Our swap costs are higher than futures costs.”", 0, "You can check it."),
    card("“If we use 11 months it works.”", 1, "Painting the target."),
    card("“Our years are different, and momentum has been weaker since.”", 0, "Possible. The paper’s own authors discuss such stretches."),
    card("“The market was unfair in 2018.”", 1, "The market’s always like that to someone."),
  ])],
  journal: ["What did you learn from the part that didn’t match?"],
  tutor: ["rebuilding a small version of a paper: keep the idea, drop the size, write marks first, avoid looking ahead, include swap, compare with always buying, and explain differences honestly.", "Why is yours worse?", "What did you keep, and what did you drop?", "Is the idea alive, and is it useful for you? Why are those two questions?"],
});
