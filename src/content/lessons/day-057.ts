import { card, cards, explain, guess, lesson, OWN_RULES, q, replay, results, write } from "./build";

export const day057 = lesson(57, {
  open: ["The leaking bucket", guess("open", "A bucket has five small holes and one big one. You’ve time to fix one. Which?", ["The newest", "The biggest", "Any of them"], 1, "Most people fix the hole that annoys them, not the one that loses the most water.", "Today you count first, then fix one thing.")],
  recall: [
    q("A gap of zero to your ghost means…", ["you made money", "you kept every rule", "you didn’t trade"], 1, "It says nothing about profit."),
    q("You note “felt bored” on six losing trades. What have you found?", ["Nothing", "A pattern worth acting on"], 1, "Now write an if-then plan for boredom."),
    q("Why change one thing at a time?", ["It’s easier to see what worked", "It’s more fun"], 0, "Two changes at once hide each other."),
  ],
  learn: [
    ["Sort by cost", explain("sort", "Count the R, not the mistakes", "How often you make a mistake isn’t what matters. How much it costs you is.", { table: [["Mistake", "Times", "Total cost"], ["Entered early", "9", "−2.1R"], ["Moved the stop", "2", "−4.8R"], ["Closed by hand", "6", "−1.5R"], ["Too big", "1", "−3.0R"]], after: "Entering early happens most. Moving the stop costs most. Fix the stop first." })],
    ["Make it hard to do", explain("friction", "Don’t rely on willpower", ["If you move stops, take away the chance. Place the trade, then close the laptop. If you trade too big, set the size box to its smallest value every morning.", "A small obstacle works better than a big promise."])],
  ],
  practice: [
    ["Which hole first?", cards("which", "Three traders", "One fix each. Choose.", ["Fix the first", "Fix the second"], [
      card("First: 12 early entries, −1.8R in all. Second: 3 trades outside the session, −3.3R.", 1, "Fewer times, more damage."),
      card("First: one trade at five times the size, −5R. Second: 20 trades closed early, −2R.", 0, "One moment cost more than twenty."),
      card("First: 4 revenge trades, −4R. Second: 4 missed setups, about −0.5R.", 0, "Missing trades hurts less than it feels."),
    ])],
    ["Add yours up", write("leak", "My leak", "Use your journal, your demo history and the app’s results. Rough numbers are fine.", ["My mistakes, how often, and what each cost in R", "The most expensive one", "What I’ll change to make it hard to do"])],
  ],
  challenge: ["Fix one hole", replay("fix", "Fifteen trades, one job", ["You’re only allowed to care about one thing: your most expensive mistake. Everything else, just do it normally.", "Before each trade, say what you’re not going to do."], { seed: 5757, trades: 15, rules: OWN_RULES, minutes: 15 })],
  reveal: ["Did it stay fixed?", results("results", "fix", ["Did it happen even once? If so, the obstacle wasn’t big enough."], true)],
  journal: ["You knew the rule. Why did you break it?"],
  tutor: ["finding your most expensive mistake by adding up its cost in R, fixing one at a time, and adding obstacles instead of relying on willpower.", "What’s your leak, and what does it cost?", "What obstacle did you put in its way?", "Why fix the most expensive one and not the most common one?"],
});
