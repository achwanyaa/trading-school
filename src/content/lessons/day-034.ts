import { drill, lesson, lookBack, q, quiz, replay, results, todo } from "./build";

export const day034 = lesson(34, {
  recall: [
    q("Ten losses in a row at 2% each leave you with about…", ["98%", "82%", "20%"], 1, "Each one takes 2% of what’s left."),
    q("$3,000 account, 0.5% risk, 30-pip stop on EUR/USD. What size?", ["0.05 lots", "0.50 lots", "0.15 lots"], 0, "$15 ÷ $300 is 0.05."),
    q("Where does ATR help most?", ["Choosing direction", "Checking a stop isn’t inside normal noise", "Predicting news"], 1, "It measures how far, not which way."),
    q("You reach your daily halt at 11 am. What do you do?", ["Switch to another pair", "Stop until tomorrow", "Halve the size and carry on"], 1, "A brake you can argue with isn’t a brake."),
  ],
  practice: [["All the sums", drill("mix", ["lot_size", "recover", "gold_move", "yen_pip", "net_exposure"], "Everything from the week, mixed up.", 12)]],
  challenge: ["Redo what broke the rules", lookBack("card", "Your risk card", "Read your own numbers out loud before you trade.", "d32-card"), replay("clean", "Eight trades inside your own card", ["Think of the worst rule break you made this week. Take eight trades where that can’t happen."], { seed: 3434, trades: 8, dailyPct: 2, totalPct: 6 })],
  reveal: ["Every size, checked", results("results", "clean", ["Look at the risk line on each trade. Was any above your card?"]), todo("mt5", "Check your demo trades too", ["Open History in MT5 and look at this week’s demo trades.", "For each one, work out what the stop would have lost, as a percent of the account.", "Circle any that broke your card. Say which feeling came just before it."]), quiz("wrap", "Week 5 in five questions", [
    q("The order of the sum is…", ["size, stop, risk", "risk, stop, size", "stop, size, risk"], 1, "Size always comes last."),
    q("A 40% fall needs a gain of about…", ["40%", "67%", "80%"], 1, "40 ÷ 60 is 0.667."),
    q("Which risk survives twenty losses in a row with more than 80% left?", ["1%", "5%", "10%"], 0, "At 1%, twenty losses leave about 82%."),
    q("A stop at the exact place where your loss is $10 is…", ["well placed", "placed by money, not by the chart", "always too wide"], 1, "Place the stop, then size it to $10."),
    q("Buying gold and selling USD/JPY are both mostly…", ["bets on a weaker dollar", "bets on a stronger dollar", "not related to the dollar"], 0, "Gold is priced in dollars, and selling USD/JPY sells dollars."),
  ])],
  journal: ["Is there a number on your risk card you want to change? Why?"],
  tutor: ["everything from week 5: position size, drawdown, losing runs, stop placement and the risk card.", "Walk through one trade from risk to size.", "What would make you break your card, and what will you do about it?", "Why do we care more about surviving than about winning?"],
});
