import { card, cards, explain, lab, lesson, q, todo, write } from "./build";

export const day088 = lesson(88, {
  open: ["The hardest client", explain("open", "You", ["If a friend showed you your own trading history with no name on it, what would you say?", "Today you’re the judge, and you’re also the one on trial."])],
  recall: [
    q("Your range is 41% to 58%. Break-even is 45%. The verdict?", ["Edge", "No edge", "Can’t tell yet"], 2, "It’s inside."),
    q("Which range is narrower?", ["From 30 trades", "From 300 trades"], 1, "More evidence, less fog."),
    q("A win rate range above break-even means…", ["you’ll win next week", "you probably have an edge"], 1, "It’s about the long run."),
  ],
  learn: [
    ["Clean evidence", explain("clean", "Which trades are allowed in court", ["Only trades from one version of your rules. Only trades that kept every rule. Demo, live and replay go in separate piles, because they aren’t the same thing.", "If you leave out trades “because they don’t count”, write down why. If the reason only applies to losers, put them back."])],
    ["Three verdicts", explain("three", "Say one of these, and only these", "Each one leads to something you can do on Monday.", { table: [["Verdict", "What it means", "What you do"], ["Edge", "Break-even is below the whole range, after costs", "Keep going. Same rules, same small risk"], ["No edge", "Break-even is above the whole range", "Stop trading it. Find out why, then change one thing"], ["Not enough trades", "Break-even is inside the range", "Keep the rules and collect more"]], after: "The last one will be true for most of you. It’s not a failure. It’s where you are." })],
  ],
  practice: [
    ["In or out?", cards("in", "Which trades belong in the pile?", "You’re judging version 1.1 of your rules, on replay.", ["Count it", "Leave it out"], [
      card("A replay trade from March, version 1.1, every rule kept, lost 1R.", 0, "Clean, and a loss. In it goes."),
      card("A replay trade from version 1.0.", 1, "Different rules."),
      card("A version 1.1 trade where you moved the stop, and won.", 1, "It broke the rules, so it isn’t evidence about them."),
      card("A version 1.1 trade that lost because of a surprise headline.", 0, "Bad luck counts. Good luck does too."),
      card("A trade you closed by hand because dinner was ready.", 1, "Not your exit rule."),
      card("A losing trade you “didn’t really mean”.", 0, "If it kept the rules, it counts."),
    ])],
    ["Do the sums", todo("sums", "Your own pile", ["Count the clean trades. Count the winners.", "Average win and average loss, in R, after costs.", "Your break-even win rate: average loss ÷ (average win + average loss)."]), lab("range", "Then the range", "Put your numbers in.", "certainty")],
  ],
  challenge: ["Write the verdict", write("verdict", "In the case of me against luck", "Write it as if it were for someone else.", ["The evidence: how many clean trades, win rate, average win and loss", "The range, and my break-even point", "The verdict: edge, no edge, or not enough trades yet", "What I’ll do next, because of it"])],
  reveal: ["Swap verdicts", todo("swap", "A second opinion", ["Give your page to someone else. They look for one trade that shouldn’t have been counted and one that was left out.", "Change the verdict if you have to."])],
  journal: ["Was the verdict what you hoped? What will you do about it on Monday?"],
  tutor: ["judging your own record: only clean trades from one version of the rules, a range for the win rate, break-even after costs, and one of three verdicts: edge, no edge, not enough trades.", "What’s your verdict, and what’s it based on?", "Which trades did you leave out, and why?", "What will you do differently because of it?"],
});
