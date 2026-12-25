import { card, cards, explain, guess, lab, lesson, q, quiz, todo } from "./build";

export const day074 = lesson(74, {
  open: ["The crowded matatu", guess("open", "Thirty people are standing in a matatu made for fourteen. The driver brakes. What happens?", ["Nothing", "Everyone falls the same way at once", "People get off calmly"], 1, "When everybody holds the same trade, everybody has to get out of the same door.", "That’s how months of carry can vanish in two days.")],
  recall: [
    q("USD pays 5% and JPY pays 0.5%. Which side earns?", ["Buying USD/JPY", "Selling USD/JPY"], 0, "You hold the dollars."),
    q("Leverage of 5 turns a 6% fall into…", ["6%", "11%", "30%"], 2, "6 × 5."),
    q("Where do you find your real swap?", ["In a textbook", "In the symbol’s Specification in MT5"], 1, "Each broker is different."),
  ],
  learn: [
    ["Up the stairs, down the lift", explain("stairs", "How a carry crash looks", ["Carry pairs tend to climb slowly for months while people collect interest. Then something scares everyone. They all sell the high payer and buy back what they borrowed, together.", "In the summer of 2024, USD/JPY fell from about 162 to about 142 in roughly a month. The worst days came just after Japan raised its rate. Months of interest were gone."], { art: { points: [0, 8, 5, 15, 11, 22, 19, 30, 2, -14], seed: 741, perLeg: 8, noise: 1.2, caption: "A long, slow climb and a very short fall." } })],
    ["Who’s standing where?", explain("cot", "The positioning report", ["In America, big futures traders must report their positions. Every week, usually on Friday, a regulator called the CFTC publishes the Commitments of Traders report. People call it the COT.", "It shows how many contracts large speculators hold each way. When almost all of them are on one side, the trade is crowded."], { after: ["It’s several days old when it comes out, and crowded can stay crowded for months. It tells you how bad a crash could be, not when.", "“Risk-off” is what traders call a day when fear wins. The yen, the Swiss franc and the dollar often rise, and high payers often fall."] })],
  ],
  practice: [
    ["Risk-on or risk-off?", cards("mood", "Seven headlines", "What kind of day is it likely to be?", ["Fear (risk-off)", "Appetite (risk-on)"], [
      card("“Large bank in trouble, shares tumble worldwide”", 0, "People run to what feels safe."),
      card("“Stocks at record highs, volatility at a two-year low”", 1, "Calm days are when carry trades grow."),
      card("“Yen jumps 3% in a day”", 0, "Borrowed yen is being bought back."),
      card("“Investors pour into emerging markets”", 1, "They’re looking for higher returns."),
      card("“War fears push gold and the franc higher”", 0, "Both are common places to hide."),
      card("“Shares fall 5%, high-paying currencies drop”", 0, "The crowded trades are being closed."),
      card("“Central banks signal a long calm period”", 1, "It encourages people to borrow and hold."),
    ])],
    ["Crowded or not?", quiz("crowd", "Read the positions", [q("Speculators hold 180,000 contracts short yen and 20,000 long. It’s been like that for months. What is it?", ["Balanced", "Crowded short", "Crowded long"], 1, "Nine out of ten are on the same side."), q("What does a crowded trade tell you?", ["It will crash tomorrow", "If it turns, it could turn fast", "It’s safe because everyone agrees"], 1, "The timing isn’t in the report."), q("How fresh is the COT report when you read it?", ["Live", "A few days old"], 1, "It shows Tuesday’s positions, published on Friday.")]), todo("report", "Look at the real report", ["Search for “CFTC Commitments of Traders”, or a site that charts it.", "Find the Japanese yen. Which way are the large speculators leaning, and by how much?", "Compare it with a year ago. Is it more crowded or less?"])],
  ],
  challenge: ["Spot the crowded one", lab("crash", "Bring back your carry trade", "Use yesterday’s gap and leverage. Now raise the crash until it wipes out everything you earned. How small a crash does it take?", "carry", { gap: 5, lever: 5, crash: 3 }), cards("spot", "Which one could snap?", "Five simulated markets. Is it crowded?", ["Crowded", "Not crowded"], [
    card("Up 14% in eight months in tiny steps. 88% of speculators are long. High interest gap.", 0, "Everything a carry crash needs."),
    card("Sideways for a year. 52% long, 48% short.", 1, "Nobody has to run."),
    card("Fell 20% last month. Speculators cut their positions by two thirds.", 1, "The crowd has already left."),
    card("Everyone on social media calls it “free money”.", 0, "That’s a crowd you can hear."),
    card("Trending up, 60% long, and most of them joined this year.", 1, "Leaning, but not extreme."),
  ])],
  reveal: ["News at full speed", explain("next", "Friday", ["Tomorrow the same release hits everyone at the same moment. You can trade it, trade against it, or stay out."])],
  journal: ["Have you ever joined something because everyone else was doing it? How did it end?"],
  tutor: ["carry crashes: slow climbs and fast falls when crowded trades close together, risk-on and risk-off, and the weekly COT report that shows positions but not timing.", "Why do carry trades crash so fast?", "What does the COT report tell you, and what doesn’t it?", "What does risk-off mean?"],
});
