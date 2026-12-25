import { drill, lab, lesson, q, todo } from "./build";

export const day041 = lesson(41, {
  recall: [
    q("A system wins 30% and pays 3R. The average trade is…", ["+0.2R", "−0.7R", "+0.9R"], 0, "0.9 − 0.7."),
    q("Costs are 0.1R. Which stop makes that smaller?", ["A tighter one", "A wider one", "It never changes"], 1, "Cost ÷ stop."),
    q("A losing month proves…", ["very little", "the system is broken", "the broker cheated"], 0, "Compare it with what’s normal."),
    q("Win rate alone tells you…", ["if a system makes money", "how often it wins, and nothing else", "how risky it is"], 1, "You need the size of the wins too."),
  ],
  practice: [["Mixed", drill("mix", ["expectancy", "r_multiple", "cost_in_r", "breakeven", "recover"], "Everything from two weeks of numbers.", 12)]],
  challenge: ["Your own numbers", todo("count", "Work out your expectancy by hand", ["Open your demo history in MT5. Take your last 20 closed trades, or all of them if there are fewer.", "For each one, write the result in R: profit or loss, divided by what you planned to lose.", "Count your winners. Work out the average win and the average loss, both in R.", "Win rate × average win, minus loss rate × average loss. That’s your number."]), lab("check", "Let the lab check you", "Put in your win rate and average win. Does the average trade match your sum? If not, find out who’s wrong.", "edge")],
  reveal: ["Compare with the AI", todo("ai", "Ask the tutor", ["Open the AI tutor. Type your numbers, not your opinion: wins, losses, average win, average loss.", "Ask it for the average trade. Then ask it to show the sum.", "If it’s different from yours, find the mistake together. It might be the AI’s.", "No key set up? Swap papers and check each other."]), lab("sure", "How sure can you be?", "Put in your win rate and the number of trades. Look how wide the range is.", "certainty", { n: 20, win: 45 }, "With 20 trades you know almost nothing yet. That’s not bad news. It just means keep counting.")],
  journal: ["My win rate, my average win and my average trade, in R"],
  tutor: ["working out your own expectancy: results in R, win rate, average win and loss, and why 20 trades isn’t enough to be sure.", "What’s your average trade, and how did you get it?", "What would improve it most: more wins, bigger wins or lower costs?", "Why shouldn’t you trust 20 trades?"],
});
