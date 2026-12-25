import { card, cards, checklist, explain, guess, lab, lesson, q } from "./build";

export const day092 = lesson(92, {
  open: ["900% a year", guess("open", "A test on old prices shows 900% in a year. The seller is excited. What’s the first question?", ["Can I buy it?", "Were spread, commission and slippage included?", "Which indicator is it?"], 1, "Many amazing tests traded for free. Real markets don’t.", "Today you’ll look inside a backtest: a system run on old prices to see what it would have done.")],
  recall: [
    q("Why test on old data at all?", ["It’s guaranteed to repeat", "To get hundreds of examples without waiting years"], 1, "And you still have to be careful with them."),
    q("Trades that nearly fit the rules are…", ["fine for speed", "not evidence"], 1, "They only add fog."),
    q("Average +0.8 pips a trade, cost 1.1 pips. Result?", ["A profit", "A loss"], 1, "−0.3 pips, every time."),
  ],
  learn: [
    ["What goes in", explain("in", "Three things decide everything", "A backtest is only as honest as what you feed it.", { table: [["What goes in", "The lazy version", "The honest version"], ["Prices", "Only the middle or the bid", "Bid and ask, or the bid with a real spread"], ["Costs", "None", "Spread, commission and swap for that broker"], ["Fills", "Always at your price", "The next available price, a little worse on stops"]] })],
    ["Inside one candle", explain("inside", "What the test can’t see", ["A candle says high and low, but not which came first. If your stop and your target are both inside one candle, which was hit?", "An honest test assumes the stop. A flattering one assumes the target. That one choice can turn a loser into a star."], { after: "MT5’s tester has a mode called “Every tick based on real ticks”. It’s slower and much closer to the truth. “Open prices only” is fast and often wrong." })],
  ],
  practice: [
    ["Costs off, costs on", lab("costs", "Same test, twice", "Start at zero cost. Admire the line. Then slide the cost up to what your broker really charges.", "backtest_costs", { cost: 0, trades: 800, edge: 0.8 })],
    ["What’s missing?", cards("miss", "Six test reports", "What’s the biggest problem?", ["No costs", "Unreal fills", "Too few trades", "Nothing obvious"], [
      card("“Spread: 0. Commission: 0. Profit: 640%.”", 0, "It traded for free."),
      card("“11 trades in five years, 9 winners.”", 2, "You can’t learn much from 11."),
      card("“Buys exactly at the low of the day, 312 times.”", 1, "Nobody gets that price."),
      card("“Real ticks, broker spread plus $7 a lot, 1,140 trades, +0.07R average.”", 3, "It looks honest. Small, but honest."),
      card("“Stop and target in the same candle count as a win.”", 1, "Should be a loss, unless you know the order."),
      card("“Average profit 0.4 pips a trade.” No word about costs.", 0, "If they’d included them, they’d have said so."),
    ])],
  ],
  challenge: ["Run one yourself", checklist("tester", "The MT5 Strategy Tester", ["MT5 comes with example robots. We’re only using one to learn how the tester works. It’s not a strategy to trade.", "Press Ctrl+R to open the tester."], ["Chose the example “Moving Average” from Experts, Examples", "Set EURUSD, H1, and one full year", "Ran it with modelling on “Open prices only”, and wrote down the profit and number of trades", "Ran it again with “Every tick based on real ticks”", "Wrote down how different the two results were", "Found the spread, commission and swap in the report"])],
  reveal: ["Anything can look perfect", explain("next", "Which was closer to the truth?", ["Same robot, same year, two answers. The settings of a test matter as much as the system.", "Tomorrow you’ll make a useless strategy look perfect. It takes about two minutes."])],
  journal: ["What will you ask first when someone shows you a backtest?"],
  tutor: ["what a backtest does and what makes it honest: bid and ask prices, spread, commission and swap, realistic fills, and assuming the stop was hit first when both are inside one candle.", "What are the three things that go into a backtest?", "Why can’t a candle tell you if the stop or target came first?", "Why did the two tests give different answers?"],
});
