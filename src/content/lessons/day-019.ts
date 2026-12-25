import { explain, lesson, levels, q, rounds } from "./build";

export const day019 = lesson(19, {
  open: ["The market is the judge", explain("rules", "Three levels each", ["You’ll each mark three levels on the same hidden chart. Nobody sees anyone else’s. Then the market moves on and settles it.", "One point for each level that holds. A level that never gets tested scores nothing, so don’t hide yours far away."])],
  recall: [
    q("Which timeframe tells you the direction?", ["The biggest of your three", "The smallest", "Whichever agrees with you"], 0, "Direction first, from the big one."),
    q("Daily up, hourly dipping into support. What is that, most often?", ["The end of the uptrend", "A dip inside an uptrend", "A downtrend"], 1, "It’s still an uptrend until the structure breaks."),
    q("What’s the best evidence for a level?", ["Price turned there more than once", "It’s in the middle of the chart", "It’s a pretty number"], 0, "Repeated turns mean people act there."),
  ],
  practice: [["Warm up", rounds("warm", "Ten quick charts", "Up, down or sideways. Ten seconds each.", "trend", 1919, 10)]],
  challenge: ["Level duel", levels("one", "Chart 1", "Three levels each. The market decides.", 1931), levels("two", "Chart 2", "Look at where the first one fooled you.", 1937), levels("three", "Chart 3", "Halfway.", 1943), levels("four", "Chart 4", "Someone is ahead. Does that change what you mark? It shouldn’t.", 1951), levels("five", "Chart 5", "Last one.", 1957)],
  reveal: ["Best level goes on the wall", explain("wall", "Choose the winner", ["Add up your scores. Then pick the single best level of the day together and write down why it worked.", "Now pick the worst. Most bad levels have the same problem: they’re where someone wanted price to turn, not where it had turned before."])],
  journal: ["Why did your best level hold?"],
  tutor: ["choosing support and resistance: places where price has already turned more than once, drawn as zones; a level that never gets tested proves nothing.", "What made the winning level so good?", "What’s the difference between hoping and seeing?", "How would you teach a friend to draw levels in two minutes?"],
});
