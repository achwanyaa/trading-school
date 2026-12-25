import { card, cards, checklist, explain, guess, lesson, q, todo, write } from "./build";

export const day148 = lesson(148, {
  open: ["Did it get there?", guess("open", "Your bot sends a buy order. The internet drops before the answer comes back. Is the trade open?", ["Yes", "No", "You can’t know until you look"], 2, "It may have been filled, refused or never arrived. That uncertain moment is called an order in flight.", "A bot that assumes “no” and sends it again may end up with two.")],
  recall: [
    q("What makes a portfolio calmer?", ["Bots that fail at different times", "More bots of the same kind"], 0, "Different weather."),
    q("A bot is inside its normal losing run. You…", ["remove it", "leave it"], 1, "That’s what the shuffle was for."),
    q("What does a bot check first when it starts?", ["What’s already open under its number", "The signal"], 0, "Then today’s loss."),
  ],
  learn: [
    ["Four bad moments", explain("moments", "Where the line can break", "The question is always the same: what does the account look like now? Ask it. Never assume.", { table: [["The line breaks", "What’s true", "What the bot should do on return"], ["Before the order leaves", "Nothing open", "Check. The signal may be too old now"], ["After it leaves, before the answer", "Unknown", "Look for its own trades before sending again"], ["With a trade open", "Stop and target still work", "Carry on managing it"], ["While closing", "Unknown", "Look, then close again if it’s still there"]] })],
    ["Old news", explain("stale", "A signal goes off, like milk", ["If the bot returns after 40 minutes, the breakout it wanted is over. It should have an expiry: “only if the signal is less than one candle old”.", "The same goes for price. If it has moved too far from the signal, let it go."])],
  ],
  practice: [
    ["What now?", cards("now", "Six comebacks", "The bot has just reconnected. What’s the right first step?", ["Look at the account", "Trade the signal", "Do nothing, all is well"], [
      card("It sent a buy just before the line dropped, and has no answer.", 0, "It may already be in."),
      card("It was down for 50 minutes. There was a signal 45 minutes ago.", 0, "Look first. Then let the old signal go."),
      card("It was asked to close a trade and lost the line.", 0, "Is it still open?"),
      card("It was down for 3 seconds between ticks, with nothing sent and nothing open.", 0, "It’s always the first step. It costs a millisecond."),
      card("The memory says “I have a trade”. The account shows none.", 0, "The account is right. The stop was probably hit while it was away."),
      card("The account shows a trade with its number that it doesn’t remember.", 0, "The account is right. Adopt it and manage it."),
    ], "The answer was the same every time. That’s the lesson.")],
    ["Teach it", todo("teach-bot", "Ask for three things", ["“Before sending any order, check whether I already have a trade with my number.”", "“If there’s no clear answer from the server, don’t send it again. Check positions, orders and today’s history first.”", "“After a reconnect or restart, rebuild everything from the account. Ignore signals older than one candle.”", "Work on a copy. The bots in your two-week run stay as they are, unless this is a fault."])],
  ],
  challenge: ["Pull the plug", checklist("plug", "On demo, with a copy of your bot", "Make it trade often and small for tonight.", ["Turned off the internet with a trade open. The stop and target were still there when I looked from my phone", "Turned it on again, and the bot went on managing the same trade", "Closed MT5 and started it again with a trade open. It found its trade", "Turned off the internet right after it sent an order. There was only one trade afterwards", "Left it off for longer than one candle. It ignored the old signal", "The log explains each comeback"]), write("plug-log", "What went wrong", "Something will.", ["Which test it failed first, and what it did", "The rule I added", "How long until everything was normal again"])],
  reveal: ["It filled 12 pips away", explain("next", "Tomorrow", ["Tonight the order got lost. Tomorrow it arrives, at a price you never asked for."])],
  journal: ["What did your bot believe that wasn’t true?"],
  tutor: ["lost connections: orders in flight, checking the account before sending again, stops at the broker still working, old signals expiring, and rebuilding everything from the account after a restart.", "What’s an order in flight?", "Why shouldn’t the bot trust its own memory?", "What happens to an old signal?"],
});
