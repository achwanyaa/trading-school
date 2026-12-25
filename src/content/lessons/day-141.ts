import { card, cards, explain, guess, lesson, q, rounds, todo } from "./build";

export const day141 = lesson(141, {
  open: ["Six umbrellas", guess("open", "You sell umbrellas in six shops, all in the same town. It doesn’t rain for a month. How many shops have a bad month?", ["One or two", "All six"], 1, "Six shops, one bet: rain.", "Your bots may have different names and still be waiting for the same weather.")],
  recall: [
    q("What’s first on the recovery page?", ["Make it safe", "Find the cause"], 0, "Then find out."),
    q("Correlation of +0.9 between two bots’ results means…", ["they usually win and lose together", "they’re both good"], 0, "It says nothing about being good."),
    q("Five 1% trades with nothing in common risk about…", ["5%", "2.2%"], 1, "The square root of 5."),
  ],
  learn: [
    ["Compare results, not names", explain("daily", "How to measure it", ["Write down each bot’s result per day, in R. Then compare the lists. Do they have their bad days together?", "Two bots with different indicators can still be the same bot. If both buy strength on dollar pairs, they’ll suffer on the same quiet days."], { table: [["", "Bot A", "Bot B", "Bot C"], ["Mon", "+1.2", "+0.9", "−0.4"], ["Tue", "−1.0", "−1.1", "+0.6"], ["Wed", "−0.8", "−0.5", "+0.7"], ["Thu", "+1.5", "+1.1", "−0.3"]], after: "A and B are twins. C is useful, even though it earns less, because it does well when they don’t." })],
    ["What makes bots different", explain("differ", "Three real differences", ["A different idea: following a trend against returning to the middle. A different market: gold against EUR/GBP. A different speed: hours against days.", "A different setting isn’t a difference. EMA 20 and EMA 25 are brothers."])],
  ],
  practice: [
    ["Together or not?", rounds("lines", "Eight pairs of bots", "These are account lines of two bots. Do they move together?", "pairs", 14141, 8)],
    ["Twins or strangers?", cards("twins", "Seven pairs", "Will their bad days come together?", ["Mostly together", "Mostly apart"], [
      card("Breakout on EUR/USD M15. Breakout on GBP/USD M15.", 0, "Same idea, twin markets."),
      card("Trend on gold, daily. Range trading on EUR/GBP, M15.", 1, "Different idea, market and speed."),
      card("EMA 20/50 on EUR/USD. EMA 25/60 on EUR/USD.", 0, "The same bot, twice."),
      card("Buys dips in USD/JPY. Buys dips in AUD/JPY.", 0, "Both suffer when the yen jumps."),
      card("Trend following on USD/JPY. Range trading on USD/JPY.", 1, "One does well when the other doesn’t."),
      card("Same bot, at two brokers.", 0, "Two accounts, one bet."),
      card("London breakout on GBP/USD. Slow daily trend on USD/KES.", 1, "Little in common. Check what USD/KES costs to trade, though."),
    ])],
  ],
  challenge: ["Which will fall together?", explain("six", "Six bots, one bad day", "Tomorrow the dollar jumps, and nobody expected it. Then the market goes quiet for a week.", { table: [["Bot", "Idea", "Market", "Open now"], ["1", "Breakout", "EUR/USD M15", "Long"], ["2", "Trend, H4", "GBP/USD", "Long"], ["3", "Range", "EUR/GBP M15", "Nothing"], ["4", "Trend, daily", "Gold", "Long"], ["5", "Buy the dip", "AUD/USD H1", "Long"], ["6", "Trend, H4", "USD/JPY", "Long"]] }), cards("fall", "Predict each one", "On the day of the jump: hurt or not?", ["Hurt", "Not hurt"], [
    card("Bot 1", 0, "Long euro, short dollar."),
    card("Bot 2", 0, "The same bet in pounds."),
    card("Bot 3", 1, "There’s no dollar in EUR/GBP, and nothing’s open."),
    card("Bot 4", 0, "Gold is priced in dollars, so it usually falls when the dollar jumps."),
    card("Bot 5", 0, "Short dollar again."),
    card("Bot 6", 1, "It’s long the dollar. This is its good day."),
  ]), guess("quiet", "Then a quiet week with no direction. Which bots suffer now?", ["1, 2, 4 and 6", "3", "None of them"], 0, "Breakouts and trends both need movement. Bot 3 is the one that likes quiet."), todo("own", "Now your own", ["List every bot the three of you have. Idea, market, speed.", "Draw a line between any two that would have a bad day together. How many separate groups are left?"])],
  reveal: ["Ten copies aren’t ten strategies", explain("next", "Count the groups", ["Six bots were really three bets: against the dollar, for the dollar, and quiet. Tomorrow you’ll put a fence around each of them."])],
  journal: ["How many different bets do your bots really make?"],
  tutor: ["correlation between EAs measured on daily results; twins with different names; real difference means a different idea, market or speed; counting groups rather than bots.", "How do you find out if two bots are twins?", "What makes a bot truly different?", "How many groups do you have?"],
});
