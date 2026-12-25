import { checklist, explain, lab, lesson, lookBack, q, todo, write } from "./build";

export const day114 = lesson(114, {
  open: ["Read the marks back", lookBack("marks", "Your pass marks", "Someone else reads them out. No changes.", "d113-marks")],
  recall: [
    q("Which is a real pass mark?", ["“Looks steady”", "“At least 100 trades”"], 1, "It can be missed."),
    q("The AI finds an unclear rule. It should…", ["choose the best option", "stop and ask you"], 1, "Otherwise it’s testing its own system."),
    q("The unseen test comes out just below your mark. You…", ["lower the mark a little", "have missed it"], 1, "That’s what the mark is for."),
  ],
  learn: [
    ["Four steps, in order", explain("steps", "The full test", ["Each step can end it. If it fails one, stop there and save the evening."], { table: [["Step", "Question"], ["1. Unseen data, with costs", "Does it still make money?"], ["2. The range", "Is break-even below the range, or inside it?"], ["3. Shuffle 1,000 times", "Can I live with the 95th worst fall?"], ["4. Volatility sizing on and off", "Only if you decided to keep it"]] })],
    ["Being the boss", explain("boss", "Check the work", ["AIs make confident mistakes. They round the wrong way, forget a cost or use the wrong candle. So check a few trades by hand every time.", "Ask for the trade table first and the summary second. It’s much harder to hide a mistake in a table."], { after: "If you find one mistake, fix it and run it again. Correcting a bug isn’t changing the rules. Write down what you fixed." })],
  ],
  practice: [
    ["Step 1: unseen data", todo("unseen", "Open the locked years", ["Export the unseen years from MT5, or ask the person who’s holding them.", "Paste your brief from yesterday. Ask it to repeat the rules back.", "Run it once. Ask for the table of trades.", "Check five trades on the chart: the entry, the stop, the target and the cost."]), lookBack("brief", "Your brief", "Word for word.", "d113-brief")],
    ["Steps 2 and 3", lab("range", "The range", "Put in the win rate, trades and average win from the unseen test.", "certainty"), lab("falls", "The falls", "Now the falls at your own risk. Compare the ugliest with your mark.", "futures")],
  ],
  challenge: ["Read the result", checklist("done", "Before you believe it", "Tick only what you really did.", ["Costs were our broker’s real numbers", "The stop counted first inside one candle", "I checked five trades by hand", "Nothing was changed after I saw the result, except bugs, which I wrote down", "I ran the shuffle and noted the 95th worst fall"]), write("result", "Pass or miss", "One line for each mark.", ["Trades, and average R after costs", "Win rate range against break-even", "95th worst fall at my risk", "Steadiness", "Passed every mark? Yes or no"])],
  reveal: ["Passed? Then try to destroy it", explain("next", "Missed? The same", ["If it missed, you’ve just saved real money. That’s a good evening’s work. Tomorrow will show you why it missed.", "If it passed, the others get to attack it."])],
  journal: ["What did you feel in the seconds before you saw the number?"],
  tutor: ["directing a full test in order: unseen data with costs, the win rate range against break-even, Monte Carlo falls, volatility sizing; checking trades by hand; bug fixes are allowed, rule changes aren’t.", "What does each step ask?", "Why ask for the trade table first?", "What’s the difference between fixing a bug and changing a rule?"],
});
