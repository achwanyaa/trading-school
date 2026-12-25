import { card, cards, checklist, explain, guess, lesson, q, todo, write } from "./build";

export const day129 = lesson(129, {
  open: ["45 minutes", guess("open", "In August 2012 a US trading firm put out new software with a mistake in it. How much did it lose in about 45 minutes?", ["$4 million", "$44 million", "More than $400 million"], 2, "Knight Capital lost about $440 million. It took far too long to find the switch.", "Tonight you’ll build your switch, and practise finding it.")],
  recall: [
    q("Which brick comes first?", ["Send the order", "See the signal and log it"], 1, "Look before you leap."),
    q("“It compiles” means…", ["the grammar is fine", "it’s safe"], 0, "That’s all."),
    q("The demo-only check does what?", ["Stops it trading on a real account", "Makes it faster"], 0, "One line, a lot of protection."),
  ],
  learn: [
    ["Limits, from small to large", explain("limits", "Each one catches what the last one missed", "The bot checks these before every order. The last two also close what’s open.", { table: [["Limit", "Example", "What it does"], ["Per trade", "0.5%", "Refuses bigger sizes"], ["Open at once", "1 trade", "Refuses a second"], ["Trades a day", "4", "No new ones until tomorrow"], ["Loss a day", "1.5%", "Closes all, stops until tomorrow"], ["Total fall", "8%", "Closes all, stops until a person says so"]] })],
    ["Logs and the red button", explain("kill", "How you’ll know, and how you’ll stop it", ["A log is the bot’s diary. For each decision: the time, what it saw, what it did and why. “No trade: spread 3.1, limit 1.5” is worth as much as a trade.", "A kill switch stops everything at once: closes trades, deletes waiting orders and doesn’t start again by itself. It has to work when you’re scared and in a hurry."], { after: ["Give the bot its own off switch, such as a setting or a button on the chart. And know the outside ones: the Algo Trading button, and closing trades by hand in the MT5 phone app.", "Remember that turning off Algo Trading doesn’t close anything. Open trades stay open, with their stops."] })],
  ],
  practice: [
    ["Build the brakes", todo("brakes", "Brick 5", ["Ask the AI for one limit at a time. Test each before the next.", "After a restart the bot has to know what it lost earlier today. Ask how it does that. It should read the account’s history, not its own memory.", "Then the kill switch: close everything, delete waiting orders, log it, stay off."])],
    ["What should happen?", cards("then", "Eight moments", "What should a well-built bot do?", ["Trade normally", "Refuse this trade", "Close all and stop"], [
      card("Loss today is 1.5%, and the limit is 1.5%.", 2, "At the limit counts."),
      card("A signal comes, but the spread is 4 pips and the limit is 1.5.", 1, "And it writes that down."),
      card("A signal comes with one trade open. The limit is one.", 1, "Simple."),
      card("Loss today is 0.9%. A clean signal.", 0, "Inside every limit."),
      card("It was restarted at noon. It lost 1.6% this morning.", 2, "If it remembers. That’s what you have to test."),
      card("The smallest lot risks 0.8%, and the limit is 0.5%.", 1, "Too big, so no trade."),
      card("Total fall is 8.2%, and the limit is 8%.", 2, "And it waits for a person."),
      card("It’s the fifth signal today. The limit is 4 trades, and the day is up 2%.", 1, "Limits don’t care whether you’re winning."),
    ])],
  ],
  challenge: ["Trigger every limit", checklist("trigger", "On demo or in the tester, on purpose", "To set off a limit quickly, make it tiny: a daily loss of 0.1%, for example. Put the real numbers back afterwards.", ["Per-trade limit: set the risk too high and it refused", "Open-trades limit: it refused a second one", "Trades-a-day limit: it stopped, and started again the next day", "Daily loss: it closed everything and stopped", "I restarted it after a daily stop, and it stayed stopped", "Kill switch: pressed with a trade open, and everything closed", "Every one of these left a line in the log", "I put the real numbers back"]), write("times", "How fast was it?", "Time the kill switch with a phone.", ["Seconds from “something’s wrong” to everything closed", "Which limit didn’t work the first time", "Where the outside switches are, if the bot itself is stuck"])],
  reveal: ["Now it can be trusted a little", explain("next", "Does it trade like you?", ["A bot that stops properly is worth more than one that enters brilliantly. Tomorrow you’ll check whether it’s really your strategy."])],
  journal: ["Which limit would have helped you, the human, this year?"],
  tutor: ["EA safety: limits per trade, open trades, trades a day, daily loss and total fall; logs that say why; a kill switch that closes and stays off; surviving a restart; setting off every limit on purpose.", "What does your kill switch do, step by step?", "Why test a restart after a daily stop?", "What does turning off Algo Trading not do?"],
});
