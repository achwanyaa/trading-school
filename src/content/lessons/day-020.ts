import { lesson, levels, q, quiz, replay, results, rounds, todo } from "./build";

export const day020 = lesson(20, {
  recall: [
    q("Highs are flat and lows are rising. Is it a clean uptrend?", ["Yes", "No, both need to rise"], 1, "Only the lows are climbing. Something may be building, but it isn’t there yet."),
    q("Why might resistance turn into support?", ["Brokers swap them", "People who missed the break wait to buy there", "It never does"], 1, "It’s about where people have left orders."),
    q("What does a tiny body with long wicks on both sides show?", ["Both sides pushed and neither won", "A strong trend", "A mistake in the data"], 0, "Open and close are almost the same."),
    q("Which is the usual mistake with timeframes?", ["Looking at the big one first", "Switching until one agrees with you", "Using three"], 1, "It lets you justify anything."),
  ],
  practice: [["Check your real levels", todo("check", "The three you saved on Wednesday", ["Open the EURUSD H4 chart in MT5 where you drew your zones.", "For each one: held, broke or not tested? Use the same rule as the app.", "Delete the ones price ignored. Keep the ones it respected."]), rounds("trend", "Then ten charts", "Your weekly check. Did you get faster?", "trend", 2020, 10)]],
  challenge: ["Your two worst reads", levels("again", "Try levels again", "Before you mark, say what went wrong last time.", 2027), replay("range", "Trade from the edges", ["Take four trades each. Look for a place where price has turned before, and put your stop just beyond it.", "Trades still have to follow the practice rule: with the last 20 candles, 0.5% risk."], { seed: 2031, trades: 4 })],
  reveal: ["Held, and didn’t", results("results", "range", ["Where was your stop on each trade? Behind something, or just a number of pips?", "Show each other one stop that was in a good place and still got hit. That happens. It cost what you planned."]), quiz("wrap", "Week 3 in five questions", [
    q("What are the four prices in a candle?", ["Open, high, low, close", "Bid, ask, spread, swap", "Start, middle, end, average"], 0, "Everything else on the candle comes from those."),
    q("Lower highs and lower lows is…", ["an uptrend", "a downtrend", "a range"], 1, "Both are stepping down."),
    q("Price closes 30 pips below support. What might that area be next?", ["Resistance", "Support again", "Nothing changes"], 0, "Broken support often becomes resistance."),
    q("The next candle is…", ["close to a coin flip", "decided by the last pattern", "always the same colour"], 0, "That’s why nobody serious trades single candles."),
    q("A good place for a stop is…", ["a round number of pips", "just beyond the level that would prove you wrong", "as close as possible"], 1, "The stop goes where the idea is wrong."),
  ])],
  journal: ["What’s one thing you see on a chart now that you couldn’t see last week?"],
  tutor: ["everything from week 3: candles, trends and ranges, support and resistance, timeframes, and stops placed beyond a level.", "What do you look at first on a new chart?", "Where does the stop go, and why there?", "Which part of chart reading is still guesswork for you?"],
});
