import { card, cards, drill, explain, guess, lesson, q, quiz, todo } from "./build";

export const day065 = lesson(65, {
  open: ["Everybody already knew", guess("open", "A shop announces a sale. Everyone has known the date for a month. On the morning of the sale, is anyone surprised?", ["Yes", "No"], 1, "They planned for it weeks ago. Prices in markets work like that. What’s expected has already been traded.", "Only the surprise moves the price.")],
  recall: [
    q("What matters most for a pair?", ["One country’s rate", "The gap between the two rates", "The size of the country"], 1, "And which way it’s moving."),
    q("The dollar strengthens. USD/JPY tends to…", ["rise", "fall"], 0, "The dollar is first."),
    q("Why does a central bank cut rates?", ["To help a weak economy", "To slow inflation", "To punish traders"], 0, "Cheaper borrowing helps people spend."),
  ],
  learn: [
    ["Priced in", explain("priced", "The market trades the future", ["Weeks before a decision, traders buy and sell on what they think will happen. By the day itself, the expected result is already in the price. We say it’s priced in.", "So the question is never “did rates go up?” It’s “was that more or less than people thought?”"], { table: [["Expected", "What happened", "Usual first move in the currency"], ["+0.25", "+0.25", "Small"], ["+0.25", "+0.50", "Up"], ["+0.50", "+0.25", "Down, even though the rate rose"], ["No change", "No change, but tougher words", "Up"]], after: "That third row answers yesterday’s puzzle." })],
    ["Numbers, then words", explain("words", "Two moves in one hour", ["The decision comes out first. Then the head of the bank speaks and answers questions. The first move is about the number. The second is about what they hint for next time.", "They often go in opposite directions. Being right about the first and hurt by the second is very common."], { after: "“Hawkish” means tough: leaning towards higher rates. “Dovish” means soft: leaning towards lower ones." })],
  ],
  practice: [
    ["More, less, or as expected?", drill("surprise", ["surprise"], "Compare what came out with what was expected. Ignore whether the number itself sounds good.", 10)],
    ["Why did it fall?", quiz("why", "Quick check", [q("The bank raises by 0.25. The currency falls. What’s the most likely reason?", ["Traders expected more, or the words were softer", "The market is broken", "Rates don’t matter"], 0, "It was a disappointment compared with what was priced in."), q("Everyone’s sure of a cut, and the cut comes. What do you expect?", ["A crash", "Not much, until the words", "A rally that lasts a month"], 1, "It was priced in."), q("What does hawkish mean?", ["Leaning to higher rates", "Leaning to lower rates", "Undecided"], 0, "Tough on inflation.")]), todo("where", "Find what’s expected", ["Open an economic calendar site. Each release shows three numbers: previous, forecast and actual.", "Find the next US rate decision and the next CBK decision. Write down the dates.", "Search for “Fed rate probabilities”. The CME FedWatch page shows what traders think is likely. Look, don’t trade."])],
  ],
  challenge: ["Call the first move", cards("calls", "Six decisions", "Simulated, in the style of real ones. What does the currency tend to do in the first minute?", ["Up", "Down", "Not much"], [
    card("Expected: +0.25. Actual: +0.25. Statement unchanged.", 2, "Fully priced in."),
    card("Expected: +0.50. Actual: +0.25.", 1, "It rose by less than hoped."),
    card("Expected: no change. Actual: −0.25.", 1, "A surprise cut."),
    card("Expected: −0.50. Actual: −0.25.", 0, "They cut by less than feared. The rate fell and the currency can still rise."),
    card("Expected: +0.25. Actual: +0.25, and “further increases will likely be needed”.", 0, "The number was known. The words weren’t."),
    card("Expected: +0.25. Actual: +0.25, and “we’re now close to the end”.", 1, "Same number, softer future."),
  ]), todo("real", "Now a real one", ["Look up the last Fed decision on the Fed’s own website. What did it do?", "Find a news report from the day before. What was expected?", "Open EUR/USD on M5 in MT5 for that evening. What was the first move? And an hour later?"])],
  reveal: ["Was the first move the real one?", explain("fade", "Look an hour later", ["On your real example, did the first move last? Often it doesn’t.", "The next number on the calendar scares everyone. We’ll meet it tomorrow."])],
  journal: ["What does “priced in” mean, in your own words?"],
  tutor: ["expectations: what’s expected is already in the price, only surprises move it, and the words after a decision can move price more than the number; hawkish means tough and dovish means soft.", "How can a rate rise make a currency fall?", "Where do you find out what’s expected?", "What’s the difference between hawkish and dovish?"],
});
