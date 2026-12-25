import { card, cards, drill, explain, guess, lab, lesson, q, todo, write } from "./build";

export const day142 = lesson(142, {
  open: ["Three keys, one safe", guess("open", "Each of your five bots may risk 1%. All of them see a signal on the same news. What’s at risk?", ["1%", "Up to 5%"], 1, "Every bot kept its own rule. Nobody was watching the total.", "Tonight someone watches the total.")],
  recall: [
    q("EMA 20/50 and EMA 25/60 on the same pair are…", ["two strategies", "one strategy, twice"], 1, "Brothers at best."),
    q("Which day of results do you compare between bots?", ["The same day", "Any day"], 0, "Bad days that come together are the problem."),
    q("Long EUR/USD and long gold. What do they share?", ["Nothing", "Short the dollar"], 1, "Both are priced in dollars."),
  ],
  learn: [
    ["Three fences", explain("fences", "Small, medium, large", "An order has to clear all three. The smallest one that says no wins.", { table: [["Fence", "Example", "What it stops"], ["Per bot", "1% open at once", "One bot going wild"], ["Per currency", "1.5% for or against any one", "Five bots making the same bet"], ["Everything", "3% open at once", "One bad day hurting too much"]] })],
    ["Who holds the gate?", explain("gate", "One guard, not five", ["If each bot checks for itself, two of them may look at the same moment, both see room and both go in. So one place should decide.", "It can be a small file or a shared value that every bot must ask before trading. Or a separate guard EA that watches the whole account and closes the last trade in when a fence is crossed."], { after: "In MT5, global variables of the terminal can be shared between EAs in the same terminal. With several terminals you need something outside. An AI can build either one. You have to say exactly what it should refuse." })],
  ],
  practice: [
    ["Does it pass?", cards("pass", "The caps are 1% per bot, 1.5% per currency, 3% in all", "Each trade risks 0.5%. May it open?", ["Yes", "No: bot", "No: currency", "No: total"], [
      card("Nothing open. Bot 1 wants EUR/USD long.", 0, "All clear."),
      card("Open: long EUR/USD, GBP/USD, AUD/USD. Bot 4 wants gold long.", 2, "It would be 2% against the dollar."),
      card("Bot 1 has two trades open. It wants a third, on EUR/GBP.", 1, "Two at 0.5% is already 1%."),
      card("Six trades open in different currencies, 3% in all. Bot 6 wants a seventh.", 3, "The large fence."),
      card("Open: long EUR/USD, GBP/USD, AUD/USD. Bot 6 wants USD/JPY long.", 0, "It’s for the dollar, so the bet against it gets smaller."),
      card("Open: long EUR/USD, long EUR/JPY, long EUR/GBP. Bot 2 wants EUR/CHF long.", 2, "2% on the euro."),
    ])],
    ["Count the currencies", drill("net", ["net_exposure"], "This is the sum the guard does before every order.", 8), lab("link", "What should “everything” be?", "Set the number of trades and the link to what a bad day looks like for you. Find a total you could live with.", "exposure", { n: 5, each: 0.5, link: 0.6 })],
  ],
  challenge: ["Build the fence, then climb it", write("caps", "Our caps", "Agree on them before anyone builds anything.", ["Most open risk per bot", "Most per currency, in either direction", "Most for the whole account", "What happens to an order that’s refused", "Who’s allowed to change these, and when"]), todo("break", "Now try to break through", ["On demo. Ask the AI to add the caps. Set them small for tonight.", "Try: two bots at the same second, a trade opened by hand, a restart with trades open, a pair where the currency is second, and a pending order that fills later.", "Write down each one that got through. Fix it, then try again."])],
  reveal: ["What got through?", explain("next", "Usually the pending order", ["It was allowed when it was placed, and filled when the fence was already full. Did you catch it?", "You now have fences. You still need a bot that’s really different."])],
  journal: ["Which cap would you be most tempted to raise?"],
  tutor: ["exposure caps per bot, per currency and for the whole account; one guard rather than each bot checking itself; ways through such as orders at the same second, manual trades, restarts and pending orders.", "Why isn’t a limit per bot enough?", "Why should one place decide?", "How did an order get through?"],
});
