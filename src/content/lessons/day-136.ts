import { card, cards, explain, guess, lesson, q, todo, write } from "./build";

export const day136 = lesson(136, {
  open: ["2 am", guess("open", "Your bot crashes at 2 am with a trade open. Without any alerts, when do you find out?", ["At once", "When you next look, maybe at 8", "The bot tells you"], 1, "Six hours. A dead bot can’t call for help.", "So something else has to notice that it’s gone quiet.")],
  recall: [
    q("Two bots, one magic number. What’s the danger?", ["They manage each other’s trades", "They run slower"], 0, "Each thinks they’re its own."),
    q("What number does a trade you open by hand get?", ["0", "1"], 0, "So bots leave it alone."),
    q("A daily loss limit for the account must look at…", ["one bot’s trades", "everything"], 1, "The money is shared."),
  ],
  learn: [
    ["Silence is the alarm", explain("beat", "The heartbeat", ["A crashed bot can’t send “I’ve crashed”. So turn it round. The bot says “I’m alive” every few minutes, and something outside complains when it stops.", "That outside thing mustn’t be on the same server. If the whole machine dies, so does everything on it."], { table: [["Alert", "Who sends it"], ["Trade opened or closed", "The bot"], ["Limit reached", "The bot"], ["Order rejected", "The bot"], ["No heartbeat for 10 minutes", "Something outside"], ["Bot running, but no prices coming in", "The bot, if you taught it to check"]], after: "MT5 can send push messages to your phone through its mobile app. For the heartbeat, there are free services that expect a ping and email you when it doesn’t come. An AI can help you connect one." })],
    ["Starting again safely", explain("restart", "The most dangerous minute", ["After a crash the bot knows nothing. Before it does anything, it should look at the account: what’s open with my number, how much have I lost today, was I stopped?", "Only then may it trade. A bot that starts by looking for a signal may open a second trade on top of the first."])],
  ],
  practice: [
    ["Wake me, or tell me later?", cards("wake", "Nine messages", "Too many alerts and you’ll stop reading them. Which are worth waking up for?", ["Wake me", "Tell me in the morning", "Only in the log"], [
      card("No heartbeat for 10 minutes, with a trade open.", 0, "Something’s in danger and nobody is watching."),
      card("Trade opened, all normal.", 1, "Nice to know."),
      card("“No trade: spread too wide.”", 2, "It happens all night."),
      card("Daily loss limit reached. All closed.", 1, "It’s already safe. Read it with your tea."),
      card("Kill switch failed: one trade couldn’t be closed.", 0, "Now it needs a human."),
      card("Five orders rejected in a row.", 0, "Something’s broken, and it’s still trying."),
      card("No heartbeat for 10 minutes, nothing open.", 1, "It can wait."),
      card("The server restarted, and the bot is running again with everything checked.", 1, "Good, but find out why."),
      card("New candle, no signal.", 2, "Nobody needs this."),
    ])],
    ["Set it up", todo("alerts", "Two kinds", ["Phone messages from MT5: put your MetaQuotes ID in the terminal’s settings. Ask the AI to add a message for trades, limits and errors.", "Heartbeat: have the bot touch a web address every five minutes, using a monitoring service with a free plan. Set it to warn you after ten minutes of silence.", "MT5 needs that address on its list of allowed addresses, in Options, Expert Advisors.", "Never put account numbers or balances in a message that goes through someone else’s service."])],
  ],
  challenge: ["Kill it and time it", todo("race", "The race", ["Everyone’s bot is running, on demo. Your partner closes your MT5, without telling you when.", "The clock starts then. It stops when you say “it’s down”, and why you know.", "Restart it safely: check what’s open, today’s loss, and whether it had been stopped. Then the bot, then the first heartbeat."]), write("race-log", "Your times", "Do it twice. The second time is usually twice as fast.", ["Time until I knew, first and second try", "Time until it was safely running again", "What the bot did first when it started", "The alert I’m missing"])],
  reveal: ["Someone else has your password", explain("next", "Now the other danger", ["You can now tell when it breaks by itself. Tomorrow: what if someone breaks it, or simply walks in?"])],
  journal: ["Would you have slept through it? What would wake you?"],
  tutor: ["monitoring EAs: a heartbeat watched from outside, which alerts deserve waking up for, and a safe restart that reads open trades, today’s loss and stops before trading.", "Why can’t a bot report its own crash?", "What should it check first after a restart?", "Which alerts would you turn off?"],
});
