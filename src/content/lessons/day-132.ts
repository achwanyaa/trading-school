import { card, cards, checklist, lesson, lookBack, q, quiz, todo, write } from "./build";

export const day132 = lesson(132, {
  recall: [
    q("What closes trades: turning off Algo Trading, or the kill switch?", ["Algo Trading off", "The kill switch"], 1, "The first one only stops new actions."),
    q("Which difference is a gap in the spec?", ["Nobody wrote what to do with two signals at once", "The bot rounded the lots up"], 0, "The second is a bug, if the spec says round down."),
    q("When a bot repeats a mistake it does so…", ["once", "every single time"], 1, "That’s why logs matter."),
    q("Where do a bot’s odd cases belong?", ["In your head", "In the spec"], 1, "Restart, wide spread, Friday night."),
  ],
  practice: [["Read the log", todo("log", "Line by line", ["Open the bot’s log for the week. In MT5: the Experts and Journal tabs.", "Read it out loud, one line each. Stop at any line you can’t explain.", "Count: signals seen, trades taken, trades refused, and the reasons."]), cards("lines", "Healthy or worrying?", "Six lines from a log.", ["Healthy", "Look into it"], [
    card("“No trade: spread 2.8, limit 1.5.”", 0, "Doing its job."),
    card("“Order sent. Order sent. Order sent.” Three in one second.", 1, "It may be repeating itself."),
    card("“Order rejected: invalid stops.” Every time, all week.", 1, "It hasn’t traded at all, and nobody noticed."),
    card("“Daily loss 1.5% reached. Closed 1. Stopped until 00:00.”", 0, "Exactly right."),
    card("Nothing between Tuesday 14:00 and Wednesday 09:00.", 1, "Was it running?"),
    card("“Size 0.03, risk 0.48%, limit 0.50%.”", 0, "Clear, and inside the limit."),
  ])]],
  challenge: ["Fix one difference", lookBack("diff", "Thursday’s list", "Choose the one that matters most.", "d130-diff"), checklist("fix", "One change, properly", "Only one.", ["I updated the spec first, then the code", "I saved a new numbered copy", "I ran the same week again, and that difference is gone", "Nothing else changed", "All the limits still work"]), write("fixed", "What I fixed", "For the next person who reads this code. That may be you in a year.", ["Before, and after", "How I proved it"])],
  reveal: ["Say it simply", todo("say", "One minute each", ["Explain your bot to someone who doesn’t trade: what it waits for, what it does, and what makes it stop.", "If you can’t, you don’t own it yet."]), quiz("wrap", "Week 19 in four questions", [
    q("What do you change first?", ["The code", "The spec"], 1, "The code follows the spec."),
    q("What does an empty log mean?", ["All is well", "Nothing was recorded, so check"], 1, "Silence isn’t health."),
    q("The best size of change is…", ["one thing", "everything at once"], 0, "Then you know what did it."),
    q("Your EA made money this week on demo. It’s…", ["ready for real money", "one week"], 1, "Test 5 asks for two weeks, several bots and no unexplained trade."),
  ])],
  journal: ["What does your bot do better than you?"],
  tutor: ["reading an EA’s log, spotting worrying lines such as repeats, constant rejections and silence, and fixing one difference with the spec first.", "What did your log show?", "Why change the spec before the code?", "Why is silence a warning?"],
});
