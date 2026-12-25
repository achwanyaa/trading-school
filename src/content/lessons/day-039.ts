import { card, cards, drill, explain, guess, lesson, q, rounds } from "./build";

export const day039 = lesson(39, {
  open: ["Five sellers", explain("open", "Somebody is lying", ["On social media, everyone has a great record. Most leave something out. Some make it up.", "Today you learn the five numbers that matter, and what it looks like when they don’t fit together."])],
  recall: [
    q("A system averages +0.2R. After 20 trades it’s down. What does that prove?", ["It’s broken", "Not much. That happens fairly often", "You did it wrong"], 1, "Twenty trades is a small number."),
    q("What does variance mean here?", ["How much luck spreads out the results", "The broker’s fee", "The average trade"], 0, "Same system, different outcomes."),
    q("Which makes luck matter less?", ["More trades", "Bigger trades", "Fewer trades"], 0, "The average slowly settles."),
  ],
  learn: [
    ["Five numbers", explain("five", "Read them together", "One number on its own can always be made to look good.", { table: [["Number", "What it says", "Be suspicious when"], ["Number of trades", "How much evidence there is", "Under 100"], ["Average R", "How good the typical trade is", "It’s missing"], ["Profit factor", "Money won ÷ money lost", "It’s above 3 over many trades"], ["Largest drawdown", "The worst fall from a high", "It’s tiny next to the profit"], ["Win rate", "How often it wins", "It’s the only number shown"]] })],
    ["Numbers have to agree", explain("agree", "The easy way to catch a fake", ["Win rate and average win give you the average trade. If someone wins 60% and wins pay 1R, the average is +0.2R. If they claim +0.8R, something’s wrong.", "The same for drawdown. If someone risks 2% a trade over 500 trades and has never been down more than 1%, they’ve never lost a single trade. Really?"], { after: "Losses kept open don’t show up in closed results. A perfect win rate often means a big losing trade is still sitting there." })],
  ],
  practice: [
    ["Profit factor", drill("pf", ["profit_factor"], "Divide what was won by what was lost.", 8), drill("exp", ["expectancy", "breakeven"], "You’ll need these to catch a fake.", 6)],
    ["What’s missing?", cards("missing", "Six adverts", "What’s the biggest hole?", ["Too few trades", "Losses are hidden", "The numbers don’t agree", "Nothing obvious"], [
      card("“12 trades, 11 winners!”", 0, "Twelve trades prove nothing."),
      card("“Never closed a losing trade in two years.”", 1, "They never close them. Ask what’s still open."),
      card("“50% wins, wins pay 1R, average +0.6R.”", 2, "50% at 1R averages zero."),
      card("“640 trades, 41% wins, average win 1.9R, worst fall 14%, after costs.”", 3, "It fits together, and it admits a bad stretch. Now check that it’s real."),
      card("“Risk 5% a trade, 300 trades, worst fall 2%.”", 2, "One loss would be 5%."),
      card("“Up 80% this month!”", 0, "One month, and no word on the number of trades or the risk."),
    ])],
  ],
  challenge: ["Spot the fake", explain("records", "Five track records", "All of these risk 1% a trade. Four are honest. One can’t be true.", { table: [["Record", "Trades", "Win rate", "Average win", "Average trade", "Worst fall"], ["A", "420", "38%", "2.0R", "+0.14R", "16%"], ["B", "310", "55%", "1.1R", "+0.16R", "9%"], ["C", "500", "52%", "1.0R", "+0.31R", "3%"], ["D", "150", "61%", "0.8R", "+0.10R", "8%"], ["E", "900", "33%", "2.2R", "+0.06R", "24%"]] }), guess("fake", "Work out the average trade for each one: win rate × average win − loss rate. Which one is the fake?", ["A", "B", "C", "D", "E"], 2, "C wins 52% at 1.0R. That’s 0.52 − 0.48, or +0.04R. It claims +0.31R. A worst fall of only 3% over 500 trades doesn’t fit either.", "The rest check out. A is 0.76 − 0.62. B is 0.605 − 0.45. D is 0.488 − 0.39. E is 0.726 − 0.67."), guess("choose", "Out of the four honest ones, which has the best evidence behind it?", ["A", "B", "D", "E"], 1, "B has a good average and enough trades. D has only 150, and E is so close to zero that costs or a little bad luck could flip it.", "A is fine too. It’ll just hurt more on the way."), rounds("luck", "Skill or luck?", "A quick taste of week 13. Use this rule: luck alone rarely gets further than twice the square root of the number of trades.", "luck", 3939, 6)],
  reveal: ["Tomorrow you bet", explain("next", "Points, not money", ["Tomorrow you’ll see five systems and back one with your points. What will you look at first?"])],
  journal: ["What will you ask next time someone shows you their results?"],
  tutor: ["reading a track record: number of trades, average R, profit factor, largest drawdown and win rate together; checking the numbers agree; losses kept open are hidden.", "Which five numbers do you want to see?", "How did you catch the fake?", "Why is a perfect win rate a bad sign?"],
});
