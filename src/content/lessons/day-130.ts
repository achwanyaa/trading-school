import { card, cards, explain, lesson, q, todo, write } from "./build";

export const day130 = lesson(130, {
  open: ["Is it you?", explain("open", "The twin test", ["You and your bot follow the same rules on the same candles. How many trades out of 20 will be identical? Write down a guess.", "Every difference is a mistake: the bot’s, the spec’s, or yours."])],
  recall: [
    q("After a restart, how should a bot know today’s loss?", ["From the account’s history", "From memory"], 0, "Its memory was wiped."),
    q("A good log line about not trading says…", ["nothing", "why"], 1, "“No trade: spread too wide.”"),
    q("After the kill switch, the bot…", ["starts again in an hour", "stays off until a person says so"], 1, "Otherwise it isn’t a switch."),
  ],
  learn: [
    ["Same data, same period", explain("same", "Make it a fair comparison", ["Choose a week you haven’t studied. Go through it by hand, candle by candle, without looking at the bot’s trades. Write yours down.", "Then run the bot over that same week, with the same prices and the same spread."])],
    ["Four kinds of difference", explain("kinds", "Sort them before you fix anything", "Don’t fix the bot until you know who was wrong. It’s often you.", { table: [["Difference", "Likely cause", "Fix"], ["It traded, you didn’t", "You skipped one, or the spec is too loose", "Read the rule out loud"], ["You traded, it didn’t", "You used a feeling, or a limit stopped it", "Look in the log"], ["Same trade, different price or size", "Spread, rounding or clock", "Check the numbers"], ["Same entry, different exit", "You moved something, or an exit is missing", "Compare the exit rules"]] })],
  ],
  practice: [
    ["Your week, by hand", todo("hand", "Go first", ["Open the week in MT5. Turn off auto-scroll and move forward with F12.", "Write down each trade: time, direction, entry, stop, target, result in R.", "No peeking. Your partner may sit next to you and make sure."])],
    ["Whose mistake?", cards("whose", "Seven differences", "Who has to change?", ["The bot’s code", "The spec", "You"], [
      card("The spec says 10:00 to 19:00 Nairobi. The bot traded at 21:30 Nairobi.", 0, "It’s probably using server time."),
      card("You skipped a trade because the last two had lost.", 2, "That’s not in the rules."),
      card("Both followed the spec, but it doesn’t say what “equal to the high” means.", 1, "A gap."),
      card("The bot’s lot size was rounded up.", 0, "It should always round down."),
      card("You closed early because it was nearly at the target.", 2, "The spec has no “nearly”."),
      card("There were two signals at the same moment, and each of you chose a different one.", 1, "Nobody wrote down which comes first."),
      card("You drew the 20-candle high one candle too early.", 2, "The bot counts better than you do."),
    ])],
  ],
  challenge: ["Explain every difference", todo("run", "Now the bot", ["Run it over the same week in the tester. Export its trades.", "Put both lists side by side. Tick those that match.", "Every difference needs one sentence. “Weird” isn’t a sentence."]), write("diff", "The list", "You’ll fix one of these on Saturday.", ["Trades that matched, out of how many", "Differences that were my mistake", "Differences that were the bot’s or the spec’s", "The one that matters most"])],
  reveal: ["Better than you guessed?", explain("next", "Tomorrow, a race", ["If the bot kept your rules better than you did, that isn’t an insult. It’s why you built it. Tomorrow you’ll race it, live on replay."])],
  journal: ["Which of your mistakes would the bot never make? Which of its mistakes would you never make?"],
  tutor: ["comparing your own trades with your EA’s over the same unseen week, sorting differences into code, spec or human, and explaining each one.", "How many matched, and why not the rest?", "How do you tell a spec gap from a bug?", "Whose mistakes were more common?"],
});
