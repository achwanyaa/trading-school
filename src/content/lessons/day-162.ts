import { card, cards, explain, guess, lesson, q, quiz, todo, write } from "./build";

export const day162 = lesson(162, {
  open: ["“Science says”", guess("open", "A video says: “A scientific paper proves this strategy makes 12% a year.” What do you do first?", ["Trade it", "Find the paper and read what it really says"], 1, "It often says something smaller, older and with more ifs.", "You don’t need maths to read one. You need five questions.")],
  recall: [
    q("After a good first week in the rehearsal you…", ["keep the same risk", "go bigger"], 0, "Nothing has changed."),
    q("What’s the toll on a 6-pip scalp with a 1.2-pip cost?", ["20%", "2%"], 0, "1.2 ÷ 6."),
    q("Who should defend an idea best?", ["Its seller", "The evidence"], 1, "That’s this week."),
  ],
  learn: [
    ["Four parts and a catch", explain("parts", "How to read it in 20 minutes", ["Read in this order: the summary at the top, called the abstract. Then the end. Then the tables and pictures. Then, only if it’s still interesting, the middle."], { table: [["Ask", "Look for"], ["What’s the question?", "One sentence in the abstract"], ["Which data?", "Markets, years, how many"], ["What did they do?", "Could you explain it to a friend?"], ["What did they find?", "The size, not only “significant”"], ["What’s the catch?", "Costs, dates, things they couldn’t check"]], after: "“Significant” only means it’s hard to explain by luck. It doesn’t mean big, and it doesn’t mean you can earn from it." })],
    ["Today’s paper", explain("mom", "Time series momentum", ["In 2012 three researchers, Moskowitz, Ooi and Pedersen, published “Time Series Momentum”. They looked at 58 markets: shares, bonds, currencies and commodities, over about 25 years.", "The idea: if a market has risen over the last 12 months, hold it for the next month. If it has fallen, sell it. On average that made money, and it did well in many crises."], { after: "The catch: it’s an average over dozens of markets, using cheap futures. Any one market can go years without paying. It has also had long, dull stretches since." })],
  ],
  practice: [
    ["Find the part", cards("find", "Seven sentences", "Written in the style of a paper. What is it?", ["Question", "Data", "Method", "Finding", "Catch"], [
      card("“We use daily prices for 24 currencies from 1983 to 2011.”", 1, "What they looked at."),
      card("“We ask whether past returns predict future returns.”", 0, "What they want to know."),
      card("“Each month we buy the top fifth and sell the bottom fifth.”", 2, "What they did."),
      card("“The strategy earns 0.6% a month before costs.”", 3, "What came out. Note “before costs”."),
      card("“Results are weaker after 2000 and in the most-traded currencies.”", 4, "Exactly what a seller leaves out."),
      card("“Positions are scaled so each has the same volatility.”", 2, "You did that in week 16."),
      card("“Trading costs could remove much of the profit.”", 4, "Underline it."),
    ])],
    ["Get the real paper", todo("get", "Not a video about it", ["Search for “Time Series Momentum Moskowitz Ooi Pedersen” and find a free copy on a university, research or author’s page.", "Read the abstract out loud, one sentence each. Look up words together, or ask the tutor to explain a sentence in plain words.", "Then look at the first big chart. What does it show?"]), quiz("signif", "Quick check", [q("“Significant at the 1% level” means…", ["it makes 1%", "luck would rarely give a result like this"], 1, "Nothing about size."), q("A paper’s data ends in 2009. You want to know…", ["what has happened since", "who wrote it"], 0, "Everyone has been able to read it since then."), q("58 markets together made money. Will EUR/USD alone?", ["Yes", "Can’t say"], 1, "The average can hide a lot.")])],
  ],
  challenge: ["Five sentences", write("five", "Summarise it", "One sentence each. No copying from the paper. If your partner doesn’t understand, rewrite.", ["The question", "The data", "What they did", "What they found, with its size", "The catch, and what it means for someone with our account"]), todo("check", "Swap", ["Ask your partner: “Would you trade this now?” If your summary makes them say yes at once, you’ve left out the catch."])],
  reveal: ["Can you rebuild it?", explain("next", "Tomorrow", ["Understanding it is one thing. Tomorrow you’ll build a small version on your own data and see if the idea is still alive."])],
  journal: ["What did the paper say that no video about it does?"],
  tutor: ["reading a research paper: question, data, method, finding with its size, and catch; significance isn’t size; time series momentum by Moskowitz, Ooi and Pedersen (2012), with its limits.", "What’s the paper’s question?", "What’s the catch?", "What does “significant” really mean?"],
});
