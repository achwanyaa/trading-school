import { card, cards, explain, lesson, q, quiz, todo } from "./build";

export const day122 = lesson(122, {
  open: ["Fifteen lines", explain("open", "Don’t panic", ["You don’t need to write this. You need to read it like a recipe: what does it wait for, what does it do, and when does it stop?", "Look for the words you know."], { code: `input double Lots = 0.01;\ninput int StopPoints = 200;   // 20 pips on EURUSD\n\nvoid OnTick() {\n  if (PositionsTotal() > 0) return;\n\n  double close = iClose(_Symbol, PERIOD_M15, 1);\n  int    i     = iHighest(_Symbol, PERIOD_M15, MODE_HIGH, 20, 2);\n  double top   = iHigh(_Symbol, PERIOD_M15, i);\n  double ask   = SymbolInfoDouble(_Symbol, SYMBOL_ASK);\n\n  if (close > top)\n    trade.Buy(Lots, _Symbol, ask,\n              ask - StopPoints * _Point,\n              ask + 2 * StopPoints * _Point);\n}` })],
  recall: [
    q("When does a bot check its conditions?", ["On every tick", "Once an hour"], 0, "Each time the price changes."),
    q("“Stay out of strange markets” is…", ["fine for a bot", "too vague"], 1, "Strange isn’t a number."),
    q("Which button stops every EA in MT5 from trading?", ["Algo Trading", "New Order"], 0, "Know where it is."),
  ],
  learn: [
    ["Line by line", explain("lines", "What it says in English", ["OnTick means: do this each time the price changes. “return” means: stop here and go back to sleep. The number 1 in iClose means the last finished candle. 0 would be the one still forming."], { table: [["Code", "In English"], ["input double Lots", "A setting you can change without touching the code"], ["if (PositionsTotal() > 0) return;", "If anything is open, do nothing"], ["iClose(…, 1)", "Where the last finished candle closed"], ["iHighest(…, 20, 2)", "Which of the 20 candles before that was highest"], ["if (close > top)", "Did it close above all of them?"], ["trade.Buy(…)", "Buy, with a stop and a target"]] })],
    ["From signal to order", explain("path", "Follow the arrow", ["Read every bot in the same order. What wakes it? What makes it stop early? What must be true? What does it send? Does the order carry a stop?", "In this one, the stop is 200 points under the ask. On most EUR/USD prices a point is a tenth of a pip, so that’s 20 pips. The target is twice as far."])],
  ],
  practice: [
    ["What does this line do?", cards("lines-q", "Six lines", "Pick the meaning.", ["Checks something", "Stops early", "Sends or changes an order", "Is a setting"], [
      card("What kind of line is this?", 1, "If the spread is wide, go back to sleep.", { code: `if (spread > MaxSpread) return;` }),
      card("And this?", 3, "You can change it in a window.", { code: `input double RiskPercent = 0.5;` }),
      card("This one?", 2, "It closes the position on this symbol.", { code: `trade.PositionClose(_Symbol);` }),
      card("This one?", 0, "It gets a number to compare with later.", { code: `double low = iLow(_Symbol, PERIOD_H1, 1);` }),
      card("This one?", 2, "It moves the stop and the target.", { code: `trade.PositionModify(ticket, newStop, target);` }),
      card("Last one.", 1, "After 9 pm on the server’s clock, it does nothing new.", { code: `if (now.hour >= 21) return;` }),
    ])],
    ["Ask it to explain", todo("ask", "Use the AI as a reader", ["Paste a piece of the code above into the tutor or another AI. Ask: “Explain each line for someone who has never coded.”", "Then ask: “What could go wrong with this on a live account?” Write down what it says. You’ll compare it at the end."]), quiz("zero", "Quick check", [q("Changing iClose(…, 1) to iClose(…, 0) would use…", ["the last finished candle", "the candle that’s still moving"], 1, "The signal could appear and disappear."), q("Where’s the stop, if you’re filled at 1.10200?", ["1.10000", "1.10180", "1.08200"], 0, "20 pips under."), q("You have a gold trade open. Will this bot buy EUR/USD?", ["Yes", "No"], 1, "PositionsTotal counts everything on the account, whatever the symbol.")])],
  ],
  challenge: ["Be the bot for ten candles", cards("ten", "What does it do?", "“Top” is the highest high of the 20 candles before the last finished one. A new candle has just started.", ["Buys", "Does nothing"], [
    card("Last close 1.1012, top 1.1010, nothing open.", 0, "It closed above."),
    card("Last close 1.1009, top 1.1010, nothing open.", 1, "Just below isn’t above."),
    card("Last close 1.1015, top 1.1010, one EUR/USD trade open.", 1, "It stops at the first line."),
    card("Last close 1.1010, top 1.1010, nothing open.", 1, "Equal isn’t greater."),
    card("The forming candle is at 1.1030. Last close 1.1005, top 1.1010.", 1, "It only looks at the finished one."),
    card("Last close 1.1020, top 1.1010, one gold trade open.", 1, "Any open position stops it."),
    card("Last close 1.1020, top 1.1010, nothing open, spread is 9 pips.", 0, "Nothing in the code checks the spread."),
    card("Last close 1.0950, lowest of the last 20 is 1.0960, nothing open.", 1, "There are no sell rules at all."),
    card("Last close 1.1011, top 1.1010, nothing open. US jobs report in one minute.", 0, "It has never heard of the news."),
    card("It bought 3 minutes ago and was stopped out. Same candle is still the last finished one, close 1.1012, top 1.1010.", 0, "The condition is still true and nothing is open. So it buys again. And again, until the next candle."),
  ])],
  reveal: ["The dangerous one", explain("danger", "It was the last card", ["After a stop-out, this bot buys straight back on the next tick, for as long as that candle is the last finished one. On a bad day it could lose several times in fifteen minutes.", "Nothing looks wrong when you read it. That’s why you act it out. Did the AI warn you about it?"])],
  journal: ["Which card fooled you?"],
  tutor: ["reading simple MQL5: OnTick, return, candle index 1 is finished and 0 is forming, inputs, trade.Buy with stop and target; the sample bot can re-enter on the same candle after a stop-out and ignores spread and news.", "What does this bot wait for, in one sentence?", "Why use candle 1 and not candle 0?", "Why can it buy twice on one candle?"],
});
