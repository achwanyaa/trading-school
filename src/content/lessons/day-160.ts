import { lab, lesson, lookBack, q, quiz, todo, write } from "./build";

export const day160 = lesson(160, {
  recall: [
    q("Your scalper passes on candles but dies on ticks. Believe…", ["the candles", "the ticks"], 1, "They know what came first."),
    q("Why do spreads exist?", ["To pay whoever takes the risk of always trading", "As a tax"], 0, "The market maker’s wage."),
    q("Delta is…", ["market buys minus market sells", "the size of the spread"], 0, "Add it up and you’ve got CVD."),
    q("What’s your own daily limit in the rehearsal?", ["The firm’s", "Tighter than the firm’s"], 1, "So a bad fill can’t end it."),
  ],
  practice: [["Bring the rules", lookBack("rules", "Your rehearsal rules", "Read the limits out loud.", "d155-rehearsal"), todo("collect", "Collect the week", ["From the demo account: balance, highest and lowest equity for each day, and every trade.", "Work out the worst moment of each day, including open trades."])]],
  challenge: ["Week 1 against every limit", write("week", "The numbers", "Copy them. Don’t round them in your favour.", ["Profit or loss so far, in %, and how far to the target", "Worst day on equity, against the daily limit", "Deepest fall, against the total limit", "Trades taken, and rules broken", "What I’d change if the money were real"]), lab("chance", "What are your chances?", "Put in your real risk, win rate and average win. Has week 1 changed how you’d bet? It shouldn’t.", "prop")],
  reveal: ["If the money were real", todo("real", "Say it honestly", ["Read your last line out. If you’d change something with real money, why aren’t you doing it now?", "The person who checks your numbers signs the week, or sends it back."]), quiz("wrap", "Week 23 in four questions", [
    q("You’re up 5% after a week. The target is 8%. You…", ["double up to finish it", "keep the same risk"], 1, "There’s no prize for being early."),
    q("Your floor is 12 pips. A great-looking 5-pip trade appears.", ["Take it", "Leave it"], 1, "That’s what a floor is for."),
    q("A rehearsal without the real rules is…", ["still useful", "only trading on demo"], 1, "The limits are the point."),
    q("Order flow without testing is…", ["a story", "an edge"], 0, "Like anything else."),
  ])],
  journal: ["What did the limits change about how you traded this week?"],
  tutor: ["the first week of the prop rehearsal: checking equity against daily and total limits, keeping risk the same, and saying honestly what they’d change.", "How close did you come to a limit?", "What would you change if it were real?", "Why isn’t it good to hurry?"],
});
