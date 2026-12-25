import { explain, lab, lesson, lookBack, q, todo, write } from "./build";

export const day176 = lesson(176, {
  open: ["Six months in one hour", explain("open", "Everything on the table", ["January: what’s a pip? June: three accounts and a kill switch. Tonight you look at the whole road, not at the last week.", "Before you open anything: guess your strongest skill and your weakest. Write them on paper."])],
  recall: [
    q("Your last week changes your risk plan by…", ["nothing", "doubling it"], 0, "It’s one week."),
    q("Which trades count as evidence for your rules?", ["Only those that kept them", "All that won"], 0, "The rest are evidence about you."),
    q("How much does one skill score tell you?", ["Everything", "A direction, if it’s from enough trades"], 1, "Look at the trend as well."),
  ],
  learn: [
    ["Audit like a stranger", explain("piles", "Three piles", ["Decisions: which rules did you break, when, and in which mood? Strategy: what’s your honest edge, after costs, with its range? Machines: faults, unexplained trades, alarm times.", "Don’t explain anything yet. Only count. The reasons come after the numbers, or you’ll fit the numbers to the reasons."])],
    ["One of each", explain("one", "Why only one strength and one weakness", ["A list of eleven weaknesses is a way of doing nothing. One can be worked on tomorrow.", "And pick a real strength, with proof. Next year you’ll build around that, not around what you wish you were."], { table: [["Real", "Not real"], ["“I kept my stop in 212 of 215 trades”", "“I’m disciplined”"], ["“41% of my rule breaks come after 9 pm”", "“I sometimes get tired”"], ["“My bot had no unexplained trade in 6 weeks”", "“My bot is good”"]] })],
  ],
  practice: [
    ["Pile 1: you", todo("you", "Open Progress", ["Look at your skill card, your scores week by week and your worst day. When was it? What was going on?", "Count your broken rules by kind. Which one leads?", "Then by moment: after a loss, after a win, late, before news?"]), lookBack("leak", "Your most expensive habit in March", "Is it still there?", "d57-leak")],
    ["Piles 2 and 3: strategy and machines", lookBack("edge", "Your edge, after the attacks", "Has it held up since?", "d115-damage"), lookBack("bots", "Your bots’ record", "And since then?", "d153-record"), lab("range", "Your range today", "Every clean trade with this version of the rules. How wide is it still?", "certainty")],
  ],
  challenge: ["The audit", write("audit", "In numbers", "Use what you’ve just counted.", ["Trades in total, and rules kept in %", "The rule I break most, and when", "Edge after costs, its range, and number of trades", "Bots: faults, unexplained trades, alarm time", "My one real strength, with proof", "My one real weakness, with proof"]), todo("swap", "Would they agree?", ["Give your audit to the others. They’ve watched you for six months. Do they see the same strength and weakness?", "If two of them disagree with you, they’re probably right."])],
  reveal: ["Compare it with your guess", explain("next", "One weak score left", ["Did you know yourself? Tomorrow you’ll spend the whole evening on that one weakness."])],
  journal: ["What did the numbers say that you didn’t want to hear?"],
  tutor: ["a six-month audit in three piles (decisions, strategy, machines), counting before explaining, and naming one real strength and one real weakness with proof.", "What’s your real strength, and what’s the proof?", "When do you break rules?", "Did your friends see the same weakness?"],
});
