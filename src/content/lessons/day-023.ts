import { card, cards, explain, guess, lesson, q, quiz, rounds } from "./build";

export const day023 = lesson(23, {
  open: ["The level broke, and everyone bought", guess("open", "Price breaks above a ceiling everyone was watching. Buyers pile in. Within minutes it falls back and keeps going down. Who had been selling to all those buyers?", ["Nobody", "Bigger players who needed lots of buyers", "The broker’s computer"], 1, "To sell a lot, you need a lot of buyers. An obvious ceiling is where they gather, along with the stops of everyone who had sold.", "You’ll never know for sure who did it. But you can learn what a trap looks like.")],
  recall: [
    q("What breaks an uptrend’s structure?", ["A close below the last higher low", "Any red candle", "A close above the last high"], 0, "That’s the staircase breaking."),
    q("A wick pokes through a level and the candle closes back. By our rule?", ["Broken", "Not broken"], 1, "Only the close counts."),
    q("After a change of character, the market…", ["must reverse", "may reverse or go sideways", "must continue"], 1, "Nobody knows yet."),
  ],
  learn: [
    ["Real breaks", explain("real", "What a real one tends to look like", ["The candle closes beyond the level, not just its wick. The next candle or two stay there. Often price comes back to the level, holds it, and goes again.", "It also helps if it happens at a busy hour, in the direction of the bigger trend."], { art: { points: [2, 13, 3, 13, 6, 26, 15, 36], seed: 231, perLeg: 9, lines: [{ at: 14, name: "Ceiling", look: "waiting" }], caption: "Closes above, comes back, holds." } })],
    ["Sweeps", explain("sweep", "A quick grab, then away", ["Stops of people who sold sit just above a ceiling. Orders to buy the breakout sit there too. A fast push into them and straight back is called a liquidity sweep.", "Liquidity just means orders waiting to be filled. The sweep uses them up, and there’s nobody left to push further."], { art: { points: [2, 13, 3, 12, 5, 17, -8, -20], seed: 232, perLeg: 9, lines: [{ at: 14, name: "Ceiling", look: "waiting" }], caption: "Pokes above, falls back, collapses." }, after: "Some people see a sweep in everything. If you could only spot it afterwards, it isn’t a skill yet." })],
  ],
  practice: [
    ["Tell them apart", cards("signs", "Eight clues", "Does it point to a real break or a trap? They’re only clues.", ["More like real", "More like a trap"], [
      card("The candle closed 12 pips above the level.", 0, "A clear close is the first thing to look for."),
      card("A long upper wick, and the close is back inside.", 1, "Pushed back within the same candle."),
      card("Price came back to the level and bounced off it.", 0, "The old ceiling is now a floor."),
      card("It happened at 1 am in Nairobi, on a 3-pip spread.", 1, "Very few people were trading. It takes little to push price then."),
      card("It’s in the same direction as the daily trend.", 0, "The bigger money is on that side."),
      card("The next candle closed back below the level.", 1, "It couldn’t hold for even one more candle."),
      card("It ran through three days of highs in one minute, then stopped.", 1, "That’s what grabbing stops looks like."),
      card("It broke at the start of the London and New York overlap and kept closing higher.", 0, "Busy hours and follow-through."),
    ]), quiz("plan", "Then what do you do?", [q("Price breaks a ceiling. What’s the patient way in?", ["Buy the first tick above it", "Wait for a close, then for price to come back and hold", "Sell at once"], 1, "You’ll miss some moves. You’ll also miss many traps."), q("You bought the break and the next candle closes back inside. Your stop is just below the level. What now?", ["Move the stop lower", "Let the stop do its job", "Buy more"], 1, "That’s what it’s for."), q("Where do stops often gather?", ["Just beyond obvious highs and lows", "In the middle of a range", "At random"], 0, "That’s why obvious levels get swept.")])],
  ],
  challenge: ["Real or fake?", rounds("calls", "Call 20 breakouts", ["Use the rule: a close beyond the line is a break, and a wick alone is a trap. Then watch what happened.", "Some that follow the rule will still fail. You’re scored on the rule."], "breakout", 2323, 20, "Following the rule was right every time, and price still disagreed about one time in four. That’s what an edge looks like: better, not certain.")],
  reveal: ["Would an indicator have warned you?", explain("next", "Count the surprises", ["How many times did price do the opposite of the rule? Write the number down.", "Tomorrow you’ll meet the tools that promise to filter those out. Bring that number."])],
  journal: ["Think of a trap you’d have fallen for a month ago. What gives it away now?"],
  tutor: ["real breaks and false breaks: wait for a close beyond the level, follow-through and a retest; a liquidity sweep is a quick push into waiting orders and stops; clues are only clues and rules still fail sometimes.", "What makes a break look real?", "What’s a liquidity sweep, in your own words?", "Why do stops gather in obvious places?"],
});
