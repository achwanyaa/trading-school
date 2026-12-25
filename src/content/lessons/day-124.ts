import { card, cards, explain, lesson, q, quiz, todo } from "./build";

export const day124 = lesson(124, {
  open: ["Five bugs", explain("rules", "Before they cost money", ["Five pieces of code. Each has one planted bug. Read alone for a minute, then vote. A point for finding it, and another for saying what it would cost."])],
  recall: [
    q("After a change you compare the new report with…", ["your memory", "the “before” report"], 1, "Otherwise you can’t see what changed."),
    q("0.5% of $800 is…", ["$4", "$40"], 0, "800 × 0.005."),
    q("The bot’s smallest lot risks 2% and your limit is 0.5%. It should…", ["trade anyway", "refuse"], 1, "And say why."),
  ],
  practice: [["Warm up", quiz("warm", "Spot what’s odd", [q("“if (spread < 20) return;” should stop trading when the spread is wide. What happens?", ["It works", "It stops when the spread is small, and trades when it’s wide"], 1, "The sign is the wrong way round."), q("A sell order with its stop below the entry is…", ["wrong", "right"], 0, "A sell loses when price rises."), q("A bot counts losses since it was started, not since midnight. When does that go wrong?", ["When it’s restarted during a bad day", "Never"], 0, "It forgets, and starts again.")])]],
  challenge: ["Find all five", cards("bugs", "Where’s the bug?", "Choose what goes wrong.", ["Risks far too much", "Trades with no stop", "Trades again and again", "Never closes when it should"], [
    card("Bug 1", 0, "RiskPercent is 0.5, meaning half a percent. Without dividing by 100 it risks half the account.", { code: `input double RiskPercent = 0.5;\n...\ndouble money = AccountInfoDouble(ACCOUNT_BALANCE) * RiskPercent;` }),
    card("Bug 2", 1, "The fourth number is the stop. Zero means none. The target is there, so it looks finished.", { code: `trade.Buy(lots, _Symbol, ask, 0, ask + 400 * _Point);` }),
    card("Bug 3", 2, "The signal stays true for the whole candle, and nothing checks for an open trade. It sends an order on every tick.", { code: `void OnTick() {\n  if (iClose(_Symbol, PERIOD_M15, 1) > top)\n    trade.Buy(lots, _Symbol, ask, stop, target);\n}` }),
    card("Bug 4", 3, "Exactly 21:00:00 may pass with no tick. It should be “at or after 21:00”.", { code: `if (now.hour == 21 && now.min == 0 && now.sec == 0)\n  CloseEverything();` }),
    card("Bug 5", 0, "On a losing day the balance minus the equity is positive, but here it’s the other way round. The result is negative, so the limit is never reached. Worse, it would stop you after a very good day.", { code: `double lost = equity - balanceAtMidnight;\nif (lost > MaxDailyLoss) StopTrading();`, options: ["The daily limit never works on a losing day", "Trades with no stop", "Buys at the wrong price", "Nothing, it’s fine"] }),
  ]), cards("fixes", "Now fix them", "Which repair is right?", [], [
    card("Bug 1: the money at risk", 1, "Half a percent is 0.5 ÷ 100.", { options: ["balance * RiskPercent * 100", "balance * RiskPercent / 100", "balance / RiskPercent"] }),
    card("Bug 2: the missing stop on a buy", 0, "Below the entry, sent with the order.", { options: ["ask - 200 * _Point", "ask + 200 * _Point", "Add the stop a minute later"] }),
    card("Bug 3: again and again", 2, "Once per candle, and only if nothing of its own is open. Either check alone leaves a gap.", { options: ["Wait one second between orders", "Use a smaller size", "Trade once per candle, and only if none of its own trades is open"] }),
    card("Bug 4: the closing time", 1, "Any tick after 21:00 will do it.", { options: ["now.hour == 21", "now.hour >= 21", "now.hour <= 21"] }),
    card("Bug 5: the daily loss", 0, "Now a loss is a positive number.", { options: ["balanceAtMidnight - equity", "equity + balanceAtMidnight", "Remove the limit"] }),
  ]), todo("hide", "Now plant your own", ["Each of you takes a copy of your bot and hides one bug in it. Write down what it is on paper, folded.", "Swap. You have ten minutes. You may use an AI, but you have to explain the bug in your own words.", "Then delete the broken copies. Every one."])],
  reveal: ["The harmless one", explain("worst", "Which was worst?", ["Bug 5. It passes every test on a good day. Its limit looks as if it’s there. You’d only find out on the worst day of the year.", "That’s why next week you’ll set off every limit on purpose."])],
  journal: ["Which bug would you have missed on your own?"],
  tutor: ["five common EA bugs: percent not divided by 100, missing stop, repeated orders on every tick, closing at an exact second, and a daily loss with the wrong sign.", "Which bug is the worst, and why?", "How would you test a daily loss limit?", "Why isn’t checking for the exact second safe?"],
});
