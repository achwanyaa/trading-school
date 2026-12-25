import { checklist, explain, lesson, lookBack, OWN_RULES, q, replay, results, write } from "./build";

export const day047 = lesson(47, {
  open: ["Wear someone else’s shoes", explain("rules", "The rules of the swap", ["Hand your rulebook to the next person. They trade it exactly as written. You sit on your hands.", "Every question they have to ask costs you, the author, one point. You start with ten. Whoever has the most left has the clearest rulebook."])],
  recall: [
    q("You have an idea to improve your rules after trade 6 of 20. What do you do?", ["Use it now", "Write it down and finish the 20", "Start again"], 1, "Otherwise you’re testing two systems at once."),
    q("What does the app know about your rulebook?", ["Everything", "Only what you tell it for each trade", "It guesses from the chart"], 1, "Honesty is part of the training."),
    q("A trade nearly fits. It…", ["fits", "doesn’t fit"], 1, "Nearly is no."),
  ],
  practice: [["Read, don’t ask", lookBack("theirs", "Swap screens", "Open each tab and read the rules of the person you’re trading for. Two minutes, in silence.", "d44-entry"), lookBack("theirs-out", "And how to get out", "Their exits and no-trade list.", "d45-out")]],
  challenge: ["Trade your partner’s rules", checklist("points", "Lost points", "Each time an author has to answer a question, note it on paper: what was asked, and which line was missing.", ["Everyone has swapped with someone", "Everyone has written down every question they were asked", "Nobody helped without losing a point"]), replay("swap", "Ten trades in someone else’s shoes", ["Follow their rules, not yours. When the app asks if a trade fits the rulebook, it means theirs."], { seed: 4747, trades: 10, rules: OWN_RULES, minutes: 15 })],
  reveal: ["What confused them?", results("results", "swap", ["Authors: listen without defending yourself. What did they do that you didn’t expect? That’s a missing line."]), write("holes", "Holes in my rulebook", "You’ll fix these tomorrow.", ["The questions I was asked"])],
  journal: ["What did you learn from trading someone else’s rules?"],
  tutor: ["testing whether a rulebook is clear by having someone else trade it; every question they ask points to a missing line.", "What did your partner misunderstand?", "Was their rulebook harder or easier to follow than yours?", "Which line of yours needs rewriting first?"],
});
