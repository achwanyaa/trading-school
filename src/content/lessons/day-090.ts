import { lesson, lookBack, OWN_RULES, q, quiz, replay, results, todo, write } from "./build";

export const day090 = lesson(90, {
  recall: [
    q("The best of 200 systems made +40R in 400 trades. Impressed?", ["Yes", "Not much"], 1, "With 200 tries, luck can do that."),
    q("Win rate range 50% to 69%, break-even 45%. Verdict?", ["Edge", "Can’t tell yet", "No edge"], 0, "The whole range is above."),
    q("What restarts your count?", ["A losing week", "Changing a rule"], 1, "It’s a new system."),
    q("When you say you’re 75% sure, you should be right about…", ["3 times in 4", "always"], 0, "That’s what the number means."),
  ],
  practice: [["One more look", lookBack("verdict", "Your verdict from Thursday", "Read it out. Has anything changed your mind?", "d88-verdict"), lookBack("count", "The trades you said you’d need", "How far away are you?", "d86-count-mine")]],
  challenge: ["Plan how to collect them", todo("rate", "Work out your speed", ["How many clean trades did you make last week, in each pile: replay, demo?", "How many do you need? Divide.", "Too slow? Choose honest ways to speed up: more replay sessions, a second market with the same rules, or old data (next week).", "Not allowed: looser rules, or trades that nearly fit."]), write("plan", "Your collecting plan", "Make it small enough that you’ll really do it.", ["Clean trades I have, and how many I need", "How many a week, on which days", "What I promise not to change until then"]), replay("ten", "Start now", ["Ten clean ones for the pile."], { seed: 9090, trades: 10, rules: OWN_RULES, minutes: 15 })],
  reveal: ["Add them up", results("results", "ten", ["How many were clean? Only those go in the pile."]), quiz("wrap", "Week 13 in four questions", [
    q("Survivorship bias means…", ["you only see those who made it", "old traders are better"], 0, "The others went quiet."),
    q("To halve the uncertainty you need…", ["twice the trades", "four times the trades"], 1, "It goes with the square root."),
    q("The most honest answer to “does it work?” is often…", ["“yes”", "“I don’t know yet, ask me after 200 more”"], 1, "Along with a plan to find out."),
    q("A result that depends on one trade is…", ["weak evidence", "proof of patience"], 0, "Take it away and look again."),
  ])],
  journal: ["What will make it hard to keep the rules the same for that long?"],
  tutor: ["planning how to collect enough clean trades without loosening the rules; replay, demo and old data; what’s allowed and what isn’t.", "How many trades do you need, and by when?", "What’s an honest way to go faster?", "What will tempt you to change the rules early?"],
});
