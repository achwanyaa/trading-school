import { exam, lesson, OWN_RULES, q, replay, results, todo } from "./build";

export const day062 = lesson(62, {
  recall: [
    q("Your result depends on one big winner. What does that tell you?", ["You’re skilled", "There isn’t enough evidence yet"], 1, "Take it away and look again."),
    q("Phase one 50%, phase two 60%. Both?", ["30%", "55%", "110%"], 0, "Multiply them."),
  ],
  challenge: ["Test 2", exam("test", "Stage 2 test", ["The questions cover weeks 5 to 9. On your own, no notes.", "The app also looks at your latest 50 replay trades with your own rulebook. At least 45 must have kept every rule."], 29, 62, { signs: ["I’ve defended my three worst trades to someone else, with no excuses."], record: { from: 46, trades: 50, kept: 90 } }), todo("defend", "Defend your three worst", ["Choose the three trades with the worst decisions, not the worst results.", "For each one: what did the rule say, what did you do, and what will stop it next time?", "The others may ask one question each. “I was unlucky” isn’t an answer."]), replay("last", "Finish strong", ["Your rulebook, your risk. If your latest 50 are already clean, five or ten trades are plenty.", "If they aren’t, this is how you fix it. You can make up to 50 here, and each new one replaces an old one. It can take more than one evening. Everything is saved."], { seed: 6262, trades: 50, rules: OWN_RULES, minutes: 15 })],
  reveal: ["Where you stand", results("results", "last", ["You can read a chart, size a trade and keep a promise to yourself. Next you’ll find out who really moves the price."])],
  journal: ["What did Test 2 tell you about yourself?"],
  tutor: ["everything in stage 2, for anyone who wants to go over a question they missed.", "Which of your three worst trades would you make again?", "What percentage of your trades kept every rule?", "What will you do differently in stage 3?"],
});
