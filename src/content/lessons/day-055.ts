import { lesson, lookBack, OWN_RULES, q, quiz, replay, results, todo } from "./build";

export const day055 = lesson(55, {
  recall: [
    q("What does your ghost do with trades that don’t fit the rules?", ["Takes them smaller", "Skips them", "Takes them anyway"], 1, "It only trades what the rulebook allows."),
    q("Losers that were often up 1R first point to…", ["exits", "the spread", "the pair"], 0, "They were right for a while."),
    q("What’s a correct “no trade” worth in this course?", ["Nothing", "As much as a good trade"], 1, "It’s the same decision, with a different answer."),
  ],
  practice: [["Read your own week", lookBack("log", "Your five logged trades", "Read them as if they belonged to somebody else. What would you tell them?", "d50-log"), lookBack("plans", "Your if-then plans", "Did you use any?", "d53-plans")]],
  challenge: ["The three that cost you most", todo("three", "Find them first", ["Look at this week’s replay results and your demo history.", "Pick the three trades with broken rules that cost the most, in R.", "Say what the rule was, what you did, and what you felt just before."]), replay("redo", "Now eight clean ones", ["The same situations will come up. This time do what your ghost would do."], { seed: 5555, trades: 8, rules: OWN_RULES, minutes: 15 })],
  reveal: ["Trade by trade", results("results", "redo", ["Is the gap smaller than yesterday’s?"], true), quiz("wrap", "Week 8 in four questions", [
    q("When do you write in the journal?", ["Straight after the trade", "On Sunday"], 0, "Before your memory tidies it up."),
    q("MFE tells you…", ["how far a trade went your way at its best", "your margin", "the spread"], 0, "Maximum favourable excursion."),
    q("You’re live and a candle is 80% finished. It looks perfect. You…", ["enter", "wait"], 1, "It isn’t finished."),
    q("What’s the best measure of this week?", ["Profit", "The gap to your ghost"], 1, "It measures what you control."),
  ])],
  journal: ["What do your three most expensive mistakes have in common?"],
  tutor: ["everything from week 8: the journal, routine, waiting, pressure and the ghost account.", "What do your expensive mistakes have in common?", "Which habit from this week will you keep?", "How would your ghost describe you?"],
});
