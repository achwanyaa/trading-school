import { card, cards, checklist, explain, lesson, q, todo, write } from "./build";

export const day138 = lesson(138, {
  open: ["Night shift", explain("rules", "Safe first, fast second", ["Your partner will plant one fault in your demo setup. You find it and fix it. The score isn’t your time. It’s your time plus five minutes for every unsafe step.", "Unsafe means: trading before checking what’s open, changing two things at once, or not writing it down."])],
  recall: [
    q("Someone wants to see your trades. You give them…", ["the trading password", "the investor password"], 1, "Look, don’t touch."),
    q("What doesn’t belong in the backup folder?", ["Passwords", "Settings files"], 0, "They live in the password manager."),
    q("A bot restarts and trades at once, without looking. That’s…", ["quick", "dangerous"], 1, "It may already have a trade open."),
  ],
  practice: [["Find it on paper first", cards("sick", "What’s wrong?", "Six patients.", ["Algo Trading is off", "Wrong clock or hours", "Lost connection", "Two bots, one number"], [
    card("The bot sees signals and logs them, but every order fails with “trading disabled”.", 0, "The button, or the box in the EA’s own settings."),
    card("It trades, but always three hours too early.", 1, "Server time against Nairobi time."),
    card("Prices haven’t moved since 01:10. The corner of MT5 says “No connection”.", 2, "Internet, or the broker’s server."),
    card("Trades disappear as soon as the second bot starts.", 3, "It’s closing what it thinks is its own."),
    card("It hasn’t traded all week. The log says “outside trading hours” at 15:00 Nairobi time.", 1, "Its hours are wrong, or its clock is."),
    card("MT5 asks for a sign-in, and the chart says “Waiting for update”.", 2, "It isn’t connected to the account."),
  ])]],
  challenge: ["Break it, find it, fix it", todo("plant", "One fault each, demo only", ["Leave the room while your partner breaks one thing. Allowed: turn off Algo Trading, change the hours, change the magic number to match another bot, set the maximum spread to 0, disconnect the network, load an old version, attach it to the wrong symbol.", "Not allowed: deleting files, changing passwords, touching anything real.", "The breaker writes down what they did, folded, and watches in silence.", "Come back. Start the clock. Say out loud what you check and why."]), checklist("safe", "Your partner ticks these", "Five minutes added for each one missing.", ["Looked at open trades first", "Read the log before touching anything", "Changed one thing at a time", "Proved the fix with a log line or a test trade", "Wrote down what it was"]), write("case", "Case notes", "Two rounds each, if you have time.", ["What I saw", "What I thought it was, and what it really was", "Time, plus penalties", "How I’d notice it sooner"])],
  reveal: ["Fastest safe fix wins", explain("order", "Look, then touch", ["Most people start clicking within ten seconds. The good ones read for a minute first, then change one thing.", "The faults you couldn’t find go on tomorrow’s checklist."])],
  journal: ["What did you do first when you didn’t know what was wrong?"],
  tutor: ["finding faults calmly: check open trades, read the log, change one thing, prove it, write it down; common faults are Algo Trading off, wrong hours, lost connection and shared magic numbers.", "What do you look at first, and why?", "Why only one change at a time?", "How do you prove it’s fixed?"],
});
