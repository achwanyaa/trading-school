import { lesson, lookBack, q, quiz, todo, write } from "./build";

export const day174 = lesson(174, {
  recall: [
    q("Gold account, 1% daily limit, 0.5% risk. After one loss you may…", ["take two more at once", "take one more, carefully"], 1, "A second full loss reaches the limit."),
    q("Best way to judge three accounts?", ["Total profit", "Broken rules first"], 1, "As always."),
    q("Copies of one account spread your risk…", ["a lot", "not at all"], 1, "The same day kills all."),
    q("The rehearsal has one week left. The plan is…", ["the same as in week 1", "all or nothing"], 0, "Boring wins."),
  ],
  practice: [["Collect week 3", lookBack("two", "Week 2", "Which box wasn’t ticked?", "d167-week"), todo("collect", "The numbers", ["Balance, equity low for each day, trades, rules, bots.", "Add up all three weeks. Draw the line on paper, with both limits."])]],
  challenge: ["What could still fail you?", write("week", "Week 3", "Exact numbers.", ["Profit or loss so far, and how far to the target", "Worst day, and deepest fall, against the limits", "Room left before the total limit, in full losses", "Trades taken, and rules broken"]), write("fail", "How I could still fail", "Be creative. Then write what you’ll do about each.", ["Something in me", "Something in my bots or server", "Something on the calendar next week", "What I’ll do on Friday evening if I’m 1% short"])],
  reveal: ["Name your saboteur", todo("saboteur", "One minute each", ["Say how you’re most likely to ruin the last week. The others may agree.", "Give them the right to stop you, and tell them how."]), quiz("wrap", "Week 25 in four questions", [
    q("Before copying to a new account you check…", ["symbol name, size and rules", "its colour"], 0, "And that it’s yours."),
    q("A payout of $400 after $240 in failed fees made you…", ["$400", "$160 before other costs"], 1, "Count everything."),
    q("A firm with no address and a guarantee is…", ["new", "one to walk away from"], 1, "Two red flags."),
    q("1% short on the last day, no setup. You…", ["trade anyway", "finish 1% short"], 1, "The record inside the limits is worth more than the target."),
  ])],
  journal: ["What are you most afraid of next week?"],
  tutor: ["week 3 of the prop rehearsal: room left before the limits, what could still go wrong, and refusing to chase the target.", "How could you still fail?", "How many full losses do you have left?", "What will you do if you’re 1% short?"],
});
