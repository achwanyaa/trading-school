import { card, cards, explain, guess, lesson, lookBack, q, todo, write } from "./build";

export const day113 = lesson(113, {
  open: ["Move the goalposts", guess("open", "You shoot at a wall, then paint a target around the hole. How good is your aim?", ["Perfect", "Nobody can tell"], 1, "If you choose the pass mark after seeing the result, you’ll always pass.", "Today you paint the target first.")],
  recall: [
    q("Volatility sizing mostly changes…", ["how deep the falls are", "how often you win"], 0, "It smooths the ride."),
    q("How many times may you test on unseen data?", ["Once", "As often as you like"], 0, "After that you’re tuning to it."),
    q("Which number do you plan your risk around?", ["The middle fall", "The 95th worst fall"], 1, "The bad road, not the usual one."),
  ],
  learn: [
    ["The brief", explain("letter", "What the AI needs to know", ["A test plan is a letter to someone who does exactly what you write. Say what to test, on which data, with which costs, and what to give you back.", "Then say what it may not do: no changing rules, no trying other settings, no skipping bad years."], { table: [["Part", "Example"], ["Rules", "Rulebook version 1.1, pasted in full"], ["Data", "Unseen years only, M15 candles"], ["Costs", "1.2 pip spread, $7 a lot, half a pip worse on stops"], ["If unclear", "Stop and ask me. Don’t guess"], ["Give me", "Every trade in a table, then the summary"]] })],
    ["The pass mark", explain("mark", "Numbers, before results", ["A pass mark has to be a number that could be missed. “Does well” can’t be missed. “At least +0.05R a trade after costs” can.", "Choose what you’d need to see before trusting it with real money, not what you hope to see."], { after: "Include at least one mark about pain, such as the worst fall, and one about steadiness, such as how many years were positive." })],
  ],
  practice: [
    ["Pass mark or wish?", cards("wish", "Eight lines from test plans", "Could this be missed?", ["A real pass mark", "A wish"], [
      card("“Average of at least +0.05R a trade after costs.”", 0, "It’s a number."),
      card("“The line should look nice.”", 1, "Everyone sees what they want."),
      card("“At least 100 trades.”", 0, "Clear."),
      card("“Works in most market conditions.”", 1, "Which ones? How many?"),
      card("“Positive in at least 3 of the 4 half-years.”", 0, "You can count it."),
      card("“95th worst fall at my risk below 15%.”", 0, "A number, from the shuffle."),
      card("“Better than the one I had before.”", 1, "Better at what, and by how much?"),
      card("“Still above zero without its best trade.”", 0, "Clear, and tough."),
    ])],
    ["Collect the parts", lookBack("book", "Your rulebook", "The version you’re testing.", "d48-book"), lookBack("split", "Your split", "Which years are still unseen?", "d94-split"), lookBack("vol", "Volatility sizing: in or out?", "You decided on Saturday.", "d111-decide")],
  ],
  challenge: ["Lock the target", write("marks", "My pass marks", "Four numbers. Once you save this and move on, they’re locked.", ["Fewest trades I’ll accept", "Lowest average R after costs", "Deepest fall I’ll accept, at my risk", "One mark about steadiness", "What I’ll do if it misses any one of them"]), write("brief", "My brief to the AI", "Paste it in tomorrow, word for word.", ["Rules, data and costs", "What it may not do", "What I want back"])],
  reveal: ["Someone else holds the key", todo("hold", "Make it hard to cheat", ["Take a photo of your pass marks and send it to the others now.", "Tomorrow, before anything runs, they’ll read your marks back to you."])],
  journal: ["Which pass mark are you most afraid of missing?"],
  tutor: ["writing a test plan before seeing results: a clear brief (rules, data, costs, what to ask) and pass marks that are numbers and could be missed.", "Why write the pass mark first?", "What makes a pass mark real?", "What should the AI do when a rule is unclear?"],
});
