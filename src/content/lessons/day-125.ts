import { lesson, lookBack, OWN_RULES, q, quiz, replay, results, todo, write } from "./build";

export const day125 = lesson(125, {
  recall: [
    q("Which two checks stop a bot from buying again and again?", ["Once per candle, and nothing of its own open", "A smaller lot and a wider stop"], 0, "You need both."),
    q("“balance * 0.5” when you meant half a percent risks…", ["0.5%", "50%"], 1, "Divide by 100."),
    q("What does compiling do?", ["Turns the text into something MT5 can run", "Tests the strategy"], 0, "It checks grammar, not sense."),
    q("Where do you test a change first?", ["The Strategy Tester", "A live chart"], 0, "Always."),
  ],
  practice: [["Lay them side by side", lookBack("first", "Your first one", "From Monday.", "d120-record"), todo("collect", "Collect this week’s trades", ["Real or demo, write down each trade you took outside the app: setup, risk, result in R, rules kept.", "Pick the same number from your replays last month.", "Compare entries, exits and slippage. Were real fills worse?"])]],
  challenge: ["How did each one feel?", write("compare", "Real or demo, against practice", "If you’re still on demo, compare demo with replay. The gap is smaller, but it’s there.", ["Rules kept on this week’s trades, out of how many", "Rules kept on the practice ones", "A moment when I wanted to break one", "Average slippage in pips", "What I’ll change about me, not about the rules"]), replay("steady", "Five calm ones", ["Finish the week as you’d like to start the next one."], { seed: 12525, trades: 5, rules: OWN_RULES, minutes: 15 })],
  reveal: ["Share the wobble", results("results", "steady", ["Which number was worse this week: the money, or the rules kept? Only one of them is yours to fix."]), quiz("wrap", "Week 18 in four questions", [
    q("You lost on every real trade this week, with every rule kept. How did you do?", ["Badly", "Well"], 1, "Four or five trades say nothing about the system."),
    q("Someone offers to manage your new account for a fee. You…", ["say no", "ask for their record"], 0, "Nobody else trades your money. You sorted messages like that in week 2."),
    q("When does your live size go up?", ["When your growth plan says", "After a good month"], 0, "You wrote it down in week 15."),
    q("What does a bot need that you don’t?", ["Everything spelled out in numbers", "Confidence"], 0, "That’s next week."),
  ])],
  journal: ["What did real money, or the thought of it, change in you?"],
  tutor: ["comparing real or demo trades with practice ones: rules kept, slippage and feelings; a losing week with every rule kept is a good week.", "What was different about the real ones?", "Why is a losing week with all rules kept a good week?", "What will you change about yourself?"],
});
