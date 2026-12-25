import { card, cards, catchAi, drill, explain, guess, lesson, q, replay, results } from "./build";

export const day031 = lesson(31, {
  open: ["One pip", guess("open", "Your stop was 10 pips away. Price touched it by one pip, then ran 60 pips your way. The pair usually wobbles 14 pips an hour. What went wrong?", ["Bad luck", "The stop was inside normal noise", "The broker hunted it"], 1, "If the market usually wobbles 14 pips, a 10-pip stop will get hit by nothing at all.", "The stop has to be further away than ordinary noise, and behind something real.")],
  recall: [
    q("An account falls 25%. What gain gets it back?", ["25%", "33.3%", "50%"], 1, "You need 25 on top of the 75 you have left."),
    q("Drawdown means…", ["the biggest single loss", "how far you’ve fallen from your highest balance", "money you withdrew"], 1, "It’s the distance from the top."),
    q("What does ATR tell you?", ["The usual size of a candle", "The direction", "The best entry"], 0, "That makes it handy for stops."),
  ],
  learn: [
    ["Behind something real", explain("structure", "Let the chart choose the stop", ["If you buy because price is holding above a low, you’re wrong when it goes below that low. So the stop goes just under it, with a little room.", "“Always 20 pips” isn’t a reason. The market has never heard of your 20 pips."], { art: { points: [0, 16, 6, 24, 14, 20], seed: 311, perLeg: 9, lines: [{ at: 20, name: "Bought", look: "entry" }, { at: 10, name: "Stop", look: "stop" }], caption: "The stop sits under the last low, with some room." } })],
    ["Give it room to breathe", explain("room", "Use ATR as a ruler", ["Check that the stop is outside normal noise. Many people want at least one ATR between entry and stop, on the timeframe they trade.", "If structure says 8 pips and ATR is 14, don’t take an 8-pip stop. Go further out to the next real level, or skip it."], { table: [["Structure says", "ATR", "Sensible stop"], ["8 pips", "14 pips", "Next level out, or no trade"], ["18 pips", "14 pips", "18 pips and a little room"], ["70 pips", "14 pips", "Fine, but the size will be tiny"]], after: "A wider stop with a smaller size risks exactly the same money, and gets hit by noise far less often." })],
  ],
  practice: [
    ["Good place or bad?", cards("place", "Six stops", "ATR on this chart is 12 pips.", ["Good place", "Too close", "No reason for it"], [
      card("4 pips below entry, because the spread is small.", 1, "Ordinary wobble will hit it within minutes."),
      card("16 pips away, just below the last higher low.", 0, "Outside the noise, and behind something real."),
      card("Exactly 20 pips, because it’s always 20.", 2, "It may work by accident, but nothing on the chart put it there."),
      card("9 pips, just under a small wick.", 1, "Smaller than one ATR, so noise can reach it."),
      card("22 pips, above the zone price has turned at twice.", 0, "For a sell, that’s where the idea is wrong."),
      card("Wherever the loss comes to $20.", 2, "Money decides the size. The chart decides the stop."),
    ])],
    ["Then the size follows", drill("size", ["lot_size", "stop_side"], "Stop first, size second. Every time.", 8), catchAi("catch", "My stop would need to be 45 pips, but I like trading 0.10 lots. What should I do on a $1,000 account with 0.5% risk?", 2, [["Use a 5-pip stop", "0.10 lots with 5 pips is $5, which is 0.5%.", "The risk is right and the stop is useless. Noise will hit it."], ["Trade 0.10 anyway", "It’s a good setup, so it’s worth it.", "That’s $45, or 4.5% of the account."], ["Trade 0.01 lots", "$5 allowed ÷ $450 for one lot is 0.011, rounded down.", "The size changes to fit the stop. Never the other way round."]])],
  ],
  challenge: ["Ten trades, stops behind something", replay("wide", "First, stops you’d be proud of", ["Five trades. Put each stop behind a real low or high. Don’t type the same number every time. Change the size to keep the risk at 0.5%."], { seed: 3131, trades: 5, same: true }), replay("tight", "Then the same chart with tight stops", ["Same market, five trades, but every stop is exactly 5 pips. Feel the difference."], { seed: 3131, trades: 5, same: true })],
  reveal: ["Which got hit by noise?", results("results", "tight", ["Compare your two runs. With 5-pip stops, how many were hit within a few candles?", "The dollars at risk were the same in both. Only the room to breathe was different."])],
  journal: ["Where will your stops go from now on, in one sentence?"],
  tutor: ["where a stop belongs: behind the structure that would prove you wrong, and further away than normal noise (about one ATR or more); then size from the stop.", "Who chooses the stop, you or the chart?", "How do you use ATR to check a stop?", "Why isn’t a wider stop riskier?"],
});
