import { card, cards, catchAi, explain, guess, lab, lesson, q, write } from "./build";

export const day024 = lesson(24, {
  open: ["The dashboard", guess("open", "A car has a speedometer, a fuel gauge and a clock. Which one tells you what’s around the next corner?", ["The speedometer", "The fuel gauge", "None of them"], 2, "They measure the car, not the road. Indicators are the same. They’re worked out from prices you can already see.", "That can still be useful, if you know what each one measures.")],
  recall: [
    q("What’s the first sign of a real break?", ["A long wick", "A close beyond the level", "A round number"], 1, "The close is where the candle settled."),
    q("Why do obvious levels get swept?", ["Lots of stops and orders wait there", "Brokers move the price", "They’re drawn wrong"], 0, "Big orders need other orders to trade against."),
    q("Your rule was right and price did the opposite. What do you change?", ["The rule, at once", "Nothing yet. Count more examples first", "The size, to win it back"], 1, "One result says very little."),
  ],
  learn: [
    ["Moving averages", explain("ma", "The average of the last few closes", ["A 20-candle average adds the last 20 closes and divides by 20. It smooths out the noise, so the general direction is easier to see.", "It always lags, because it’s made of old prices. By the time it turns, price turned a while ago."], { table: [["Average", "What it’s like", "Often used for"], ["10 to 20", "Close to price, turns often", "Short swings"], ["50", "Smoother and slower", "The trend on your chart"], ["200", "Very slow", "The big picture"]] })],
    ["RSI", explain("rsi", "How one-sided the last 14 candles were", ["RSI goes from 0 to 100. It compares the ups with the downs. If nearly every candle rose, it’s near 100. If they balance out, it’s near 50.", "People call above 70 “overbought”. That doesn’t mean it must fall. In a strong trend RSI can stay above 70 for days."], { after: "So RSI tells you how one-sided it’s been. Selling just because it says 72 is how people end up fighting a trend." })],
    ["ATR", explain("atr", "How far a candle usually travels", ["ATR is the average true range: the usual size of a candle, counting any jump from the one before. If hourly ATR is 15 pips, a 10-pip stop is inside ordinary wobble.", "It says nothing about direction. That makes it the most honest of the three, and you’ll use it for your stops."], { after: "In MT5: Insert, Indicators, Oscillators, Average True Range." })],
  ],
  practice: [
    ["Play with them", lab("play", "Three indicators, eight charts", "Move the sliders. Notice how the average falls behind when you make it longer.", "averages")],
    ["What does it measure?", cards("what", "Direction, balance or distance?", "Match each question to the right tool.", ["Moving average", "RSI", "ATR", "None of them"], [
      card("How far does this market usually move in an hour?", 2, "ATR measures distance."),
      card("Which way has it generally been going?", 0, "The average smooths out the path."),
      card("Has nearly every recent candle gone the same way?", 1, "RSI compares ups with downs."),
      card("Will the next candle go up?", 3, "They’re all made from the past."),
      card("Is my 8-pip stop inside normal noise?", 2, "Compare the stop with ATR."),
      card("Is this company of traders tired of buying?", 3, "People read that into RSI, but it only counts candles."),
    ])],
    ["Overbought?", catchAi("catch", "RSI is 78 on USD/JPY. What does that tell me?", 1, [["Sell, it’s overbought", "Above 70 means price has gone too far and will drop.", "In a strong trend it can stay above 70 for a long time."], ["Recent candles were very one-sided", "It’s been rising nearly without a break. On its own, that isn’t a reason to buy or sell.", "That’s all the number says."], ["Buy, momentum is strong", "High RSI means the move will continue.", "It might, or it might not. RSI doesn’t know."]])],
  ],
  challenge: ["Take them away", lab("with", "Decide with everything on", "Look at charts 1, 4 and 7 with all three showing. For each, say: buy, sell or stay out. Write it down.", "averages", { chart: 1 }), lab("less", "Now switch them off one at a time", "Same charts. Turn off RSI, then ATR, then the average. After each one, ask: does my decision change?", "averages", { chart: 1, rsi: 0 }, "If your decision never changed when you removed a tool, you don’t need that tool."), write("keep", "What stays?", "Most people keep one or two at most.", ["Which indicators will you keep, and what job does each one do?"])],
  reveal: ["What was left?", explain("left", "Fewer is fine", ["Compare what you kept. There isn’t a right answer, but there’s a wrong reason: “it makes me feel safer”.", "Tomorrow the most experienced one of you has to teach. Pick one setup you know well and think about how you’d explain it from zero."])],
  journal: ["Which indicator did you trust too much before today?"],
  tutor: ["moving averages (smoothed direction, always late), RSI (how one-sided recent candles were, not a turning signal) and ATR (usual candle size, useful for stops); all are calculated from past prices and none predicts.", "What does each of the three measure?", "Why doesn’t RSI above 70 mean sell?", "Which one would you keep if you could only have one?"],
});
