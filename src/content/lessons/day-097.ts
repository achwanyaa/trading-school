import { card, cards, lesson, lookBack, q, quiz, todo, write } from "./build";

export const day097 = lesson(97, {
  recall: [
    q("A rule that uses today’s close to buy at today’s open…", ["is fine", "sees the future"], 1, "You don’t know the close yet."),
    q("Which result do you trust more?", ["+0.08R in seven of nine years", "+0.3R, all from 2020"], 0, "Spread out beats one lucky year."),
    q("After looking at the unseen data you change a rule. Next you need…", ["to run it again on the same data", "fresh data it hasn’t seen"], 1, "That may mean waiting for new months to happen."),
    q("What does a backtest prove?", ["The future", "What would have happened, if the test is honest"], 1, "That’s useful, and it’s all."),
  ],
  practice: [["What can it show?", cards("can", "Can a test tell you this?", "Yes or no.", ["Yes", "No"], [
    card("Whether your rules would have lost money after costs.", 0, "It’s the best thing it does."),
    card("What you’ll earn next year.", 1, "Nothing can."),
    card("How long a losing run was normal.", 0, "Very useful to know in advance."),
    card("Whether you’ll keep the rules when it hurts.", 1, "Only you can show that."),
    card("Whether the code did what you meant.", 1, "Only checking by hand can."),
    card("Whether an idea is clearly bad.", 0, "It’s better at killing ideas than proving them."),
  ])]],
  challenge: ["One change, with a reason", lookBack("result", "What your test showed", "Read it again.", "d95-result"), write("change", "One change, or none", "“No change” is a good answer if you can defend it.", ["What my test showed", "What it can’t show", "The one change I’d make, or why I’d make none", "Why it isn’t overfitting: the reason I had before I saw the numbers"])],
  reveal: ["Defend it", todo("defend", "Two minutes each", ["The others ask one question: “Would you have wanted this change if the test had been good?”", "If the honest answer is no, you’re fitting the past."]), quiz("wrap", "Week 14 in four questions", [
    q("What does “every tick based on real ticks” mean?", ["It’s the most realistic mode in the tester", "It’s the fastest"], 0, "And the slowest."),
    q("You tried 40 versions. When you show the best one, you should say…", ["nothing", "“this is the best of 40”"], 1, "It changes what the result means."),
    q("A nearly straight line up in a backtest is…", ["perfect", "suspicious"], 1, "Real systems have ugly patches."),
    q("What’s the best use of a backtest?", ["Throwing out bad ideas cheaply", "Proving you’ll be rich"], 0, "It’s cheaper than losing real money."),
  ])],
  journal: ["What did testing teach you that trading didn’t?"],
  tutor: ["what a backtest can and can’t show, making one change with a reason that existed before the numbers, and avoiding overfitting.", "What can’t your test tell you?", "Defend your one change.", "Why is a backtest better at killing ideas than proving them?"],
});
