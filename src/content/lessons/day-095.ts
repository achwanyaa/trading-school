import { checklist, explain, lesson, lookBack, q, quiz, todo, write } from "./build";

export const day095 = lesson(95, {
  open: ["Say it first", lookBack("guess", "Your guess from last night", "Read it out loud before anything runs.", "d94-journal")],
  recall: [
    q("How do you split price data?", ["By time", "At random"], 0, "Otherwise the future leaks into the past."),
    q("You tested on unseen data twice, with a change in between. It’s…", ["still unseen", "building data now"], 1, "You’ve tuned to it."),
    q("In walk-forward, which years count?", ["The ones you built on", "The ones you tested on"], 1, "Those are the ones it hadn’t seen."),
  ],
  learn: [
    ["Tell the AI exactly", explain("spec", "You direct, it calculates", ["An AI can write the test. It can’t know what you meant. Every fuzzy word in your rulebook becomes a guess it makes for you, silently.", "So ask it to repeat your rules back first, and to list everything it had to assume."])],
    ["Read the report in this order", explain("order", "Boring numbers first", "Profit comes last.", { table: [["Look at", "Ask yourself"], ["1. Number of trades", "Enough to mean anything?"], ["2. Costs", "Were they in? Are they your broker’s?"], ["3. Five trades by hand", "Did it do what your rule says?"], ["4. Average trade in R", "Above zero after costs?"], ["5. Worst fall", "Could you sit through it?"], ["6. Each year", "Spread out, or one lucky year?"], ["7. Profit", "Now you may look"]] })],
  ],
  practice: [
    ["Pack your bag", lookBack("rules", "Your rulebook", "Is every line clear enough for a machine?", "d48-book"), lookBack("split", "Your split", "Agreed yesterday. No changes.", "d94-split")],
    ["Get ready to run", todo("prep", "Data and tools", ["In MT5, open the history centre: View, Symbols, choose your market, then Bars. Request as many years as your broker has.", "Export them to a file, building years only. Leave the unseen years locked. You’ll open them once, in week 17.", "Ask an AI assistant that can run code to test your rules on that file. Claude, ChatGPT and others can do this. Don’t put account numbers or passwords in.", "First message: “Here are my rules. Repeat them back and list everything you have to assume. Don’t run anything yet.”"]), quiz("first", "Quick check", [q("The AI says: “I assumed near means 10 pips.” What do you do?", ["Fine, carry on", "Decide the number yourself, then write it in the rulebook"], 1, "It’s your rule, not the AI’s."), q("Why check five trades by hand?", ["To see if the code does what you meant", "To make it faster"], 0, "Code with a bug gives beautiful nonsense."), q("The result is wonderful. What’s your first thought?", ["We’re rich", "Where’s the mistake?"], 1, "It’s usually there.")])],
  ],
  challenge: ["Run it", checklist("run", "Your rulebook on the building years", "Take your time. If it isn’t finished today, carry on tomorrow before the duel.", ["The AI repeated the rules back and we fixed every wrong assumption", "Spread, commission and swap are our broker’s real numbers", "Stop counts first when both are in one candle", "We checked five trades by hand on the chart", "We wrote down trades, average R, worst fall and each year"]), write("result", "What came out", "Numbers first, feelings second.", ["Trades, win rate, average R after costs, worst fall", "My guess against the result", "What surprised me"])],
  reveal: ["Closer or further than you thought?", explain("next", "Friday: find the lie", ["Whatever came out, you now know something real about your rules. On Friday you’ll hunt for the mistakes other people hide."])],
  journal: ["How far off was your guess, and in which direction?"],
  tutor: ["testing your own rulebook with an AI doing the calculating: repeat the rules back, list assumptions, real costs, stop first, check five trades by hand, and read the report with profit last.", "What did the AI have to assume?", "Why check trades by hand?", "How did the result compare with your guess?"],
});
