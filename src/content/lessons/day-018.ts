import { card, cards, explain, lesson, q, quiz, replay, results, write } from "./build";

export const day018 = lesson(18, {
  open: ["It looked like an uptrend", explain("open", "Would you buy this?", "Here are twenty minutes of a market, one minute at a time. It’s climbing nicely.", { art: { points: [-30, -26, -28, -22, -25, -18], seed: 181, perLeg: 5, noise: 0.9, caption: "The close-up." }, after: "Now scroll on. In a moment you’ll see the same market from further away." })],
  recall: [
    q("Support is best drawn as…", ["an exact price", "a zone", "a diagonal line"], 1, "Price rarely turns at the same pip twice."),
    q("Resistance breaks and price comes back to it. What often happens?", ["It acts as support", "It disappears", "Price must fall"], 0, "That’s a flip. It happens often, not always."),
    q("Which of these would you mark?", ["One small wick on M5", "Last week’s high", "The middle of a range"], 1, "Everyone can see it."),
  ],
  learn: [
    ["Zoom out first", explain("zoom", "The bigger picture wins more often", "This is the same market, with the last twenty minutes at the far right. The nice climb was a small bounce in a big fall.", { art: { points: [40, 28, 34, 12, 20, -4, 6, -30, -18], seed: 182, perLeg: 9, caption: "The same market from further away." }, after: "A higher timeframe holds more people and more money. When the two disagree, the bigger one usually matters more." })],
    ["Three jobs", explain("jobs", "Each timeframe has one job", "You don’t need seven charts. You need three, and each one answers one question.", { table: [["Timeframe", "Its question", "Example answer"], ["Daily", "Which way?", "Down, below last week’s low"], ["1 hour", "Where?", "Resistance zone near 1.0920"], ["5 or 15 minutes", "When?", "A lower high after touching the zone"]], after: "Always go from big to small. If the daily has no answer, stop there. There’s no trade to look for." })],
    ["When they disagree", explain("fight", "Disagreement is information", ["Daily up and hourly down usually means a dip inside an uptrend. You can wait for the dip to end, or you can stay out.", "What you shouldn’t do is pick whichever timeframe agrees with the trade you already want."], { after: "Choose your three timeframes now and keep them. Changing timeframe to justify a trade is one of the most common mistakes there is." })],
  ],
  practice: [
    ["Big to small", quiz("order", "Quick check", [q("Which chart do you open first?", ["5 minutes", "1 hour", "Daily"], 2, "Direction first."), q("Daily is sideways. Hourly is up. What now?", ["Buy, the hourly is up", "There’s no clear direction, so be extra picky or stay out", "Sell"], 1, "No answer from the big one means no wind behind you."), q("The 5-minute chart is for…", ["choosing the direction", "timing the entry", "finding support"], 1, "It’s the last question, not the first.")])],
    ["Read three at once", cards("three", "Same direction or not?", "Daily, hourly, 5-minute. What do you do?", ["Look to buy", "Look to sell", "Wait or stay out"], [
      card("Daily up. Hourly dipping into support. 5-minute just made a higher low.", 0, "All three jobs are answered, and they agree."),
      card("Daily down. Hourly rising into resistance. 5-minute still climbing.", 2, "Direction and place are ready, but timing isn’t. Wait for the 5-minute to turn."),
      card("Daily sideways. Hourly sideways. 5-minute up fast.", 2, "The small one has nothing behind it."),
      card("Daily down. Hourly at resistance. 5-minute made a lower high.", 1, "Direction, place and timing all agree."),
      card("Daily up. Hourly up but far above any support. 5-minute up.", 2, "Right direction, bad place. Your stop would have to be very far away."),
    ])],
    ["Pick your own three", write("pick", "Your three timeframes", "Choose them for the hours you really have. You can change them later, but not in the middle of a trade.", ["My three timeframes, and what each one is for"])],
  ],
  challenge: ["One chart, three timeframes, one decision", explain("day", "First, the daily", "Agree on one word: up, down or sideways.", { art: { points: [-60, -20, -38, 8, -10, 42, 22, 60, 40], seed: 183, perLeg: 6, noise: 3, caption: "Daily." } }), explain("hour", "Then the hour", "Agree on one zone where you’d be interested.", { art: { points: [44, 60, 52, 56, 46, 50, 40, 43], seed: 184, perLeg: 9, lines: [{ at: 41, name: "Last flip", look: "target" }], caption: "Hourly, the last few days." } }), replay("small", "Now the 5-minute", ["You found an uptrend with a dip into support. So today, buys only, and at most four of them.", "One person decides, and the next one checks: is it with the daily, is it near a zone, has the small chart turned?"], { seed: 1838, trades: 4, who: "team", count: 420 })],
  reveal: ["Did three beat one?", results("results", "small", ["Did the checks stop any trade? Was that good or bad this time? And was it the right call either way?"])],
  journal: ["When did you want to use a different timeframe to justify a trade?"],
  tutor: ["using three timeframes from big to small: daily for direction, hourly for the place, 5 or 15 minutes for timing; when they disagree, be picky or stay out; never change timeframe to justify a trade.", "What’s each of your three timeframes for?", "What do you do when they disagree?", "Why start with the biggest one?"],
});
