import { card, cards, explain, guess, lab, lesson, q, quiz, replay, results, todo, write } from "./build";

export const day149 = lesson(149, {
  open: ["The price you see", guess("open", "You click buy at 1.10200. You’re filled at 1.10212. Who did something wrong?", ["The broker, always", "Nobody, necessarily. The price moved before the order got there"], 1, "It takes time for an order to travel. In a fast market the price has moved on.", "Now think: does your test allow for that?")],
  recall: [
    q("No answer from the server. The bot should…", ["send it again", "look at the account first"], 1, "It may already be in."),
    q("The bot remembers a trade that the account doesn’t show. Who’s right?", ["The bot", "The account"], 1, "Always."),
    q("Which still works with the laptop off?", ["The stop at the broker", "The trailing rule"], 0, "One lives there, the other doesn’t."),
  ],
  learn: [
    ["Three kinds of bad fill", explain("kinds", "And what each one costs", "Market orders and stops slip. Limit orders don’t slip against you, but they may never fill.", { table: [["Problem", "When", "What it does to you"], ["Slippage", "Fast markets, stops, thin hours", "A little worse on every fill"], ["Wide spread", "News, 23:00 to 01:00 Nairobi, holidays", "You start further behind, and stops get hit that shouldn’t"], ["Rejected order", "Bad stop distance, no margin, market shut, price changed", "No trade, or no exit"]], after: "The dangerous one is the last. Not getting in costs you nothing. Not getting out can cost a lot." })],
    ["What the bot should do", explain("react", "Say it in the spec", ["Before sending: is the spread under the limit? If not, log it and wait. When sending: set the most slippage you’ll accept. MT5 calls it deviation, but some accounts ignore it.", "If it’s refused: read the reason. If the price changed, try once more. If the stop is too close or the money isn’t there, trying again won’t help. If a close is refused, keep trying with a short pause and call a human."])],
  ],
  practice: [
    ["How much can it take?", lab("slip", "Find the breaking point", "Put in your own stop, win rate and average win. Raise the slippage until the average reaches zero.", "slippage", { slip: 0.3 }), quiz("sums", "Quick check", [q("Your average win is 0.1R after costs, with a 10-pip stop. Fills get 0.5 pips worse each way. What’s left?", ["0.1R", "0R", "0.05R"], 1, "One pip on a 10-pip stop is 0.1R. It’s all gone."), q("The same slippage with a 50-pip stop costs…", ["0.1R", "0.02R"], 1, "1 ÷ 50. Bigger stops care less."), q("You use limit orders to avoid slippage. What’s the catch?", ["None", "You miss some of the best trades, because price never comes back"], 1, "Your test must count those misses too.")])],
    ["Try again or stop?", cards("again", "Six refusals", "What should the bot do?", ["Try once more", "Don’t. Log it", "Keep trying and call a human"], [
      card("Opening: “requote, the price has changed”.", 0, "Once, if it’s still inside your limits."),
      card("Opening: “invalid stops”.", 1, "The stop is too close or on the wrong side. It’ll fail every time."),
      card("Opening: “not enough money”.", 1, "And find out why your size was wrong."),
      card("Closing: “no connection”.", 2, "You need to be out."),
      card("Opening: “market is closed”.", 1, "It’ll open again without your help."),
      card("Closing at the daily limit: “requote”.", 2, "An exit has to happen."),
    ])],
  ],
  challenge: ["Nasty fills", todo("rerun", "Rerun your EA three times", ["In the MT5 tester, use real ticks. Set the delay to a realistic value, and then to a bad one: the tester has an “Execution” or “Delays” setting.", "Run one: normal. Run two: the bad delay. Run three: ask the AI to add 1 extra pip of cost to each fill in your trade table.", "Compare average R, worst fall and the number of refused orders."]), write("nasty", "What survived", "Put the number on your bot’s page.", ["Average R: normal, delayed, and with an extra pip", "The slippage at which it stops earning", "What it does now when a close is refused"]), replay("wide", "Feel it yourself", ["Six trades with a spread of 4 pips. The practice rule says stay out, and that’s a perfectly good answer.", "Take a couple anyway, off the record, and look at the costs line."], { seed: 14949, trades: 6, spreadPips: 4, volPips: 5, rules: null })],
  reveal: ["The feed just lied", results("results", "wide", ["Compare what you paid with what you made before costs."]), explain("next", "One more thing can break", "The line can drop, and the fill can be bad. Tomorrow the price itself is wrong.")],
  journal: ["How much worse can your fills get before you should switch it off?"],
  tutor: ["bad fills: slippage, wide spreads and rejected orders; short stops suffer most; when to retry an order, and why a refused close is the dangerous one.", "How much slippage can your system survive?", "Why is a refused close worse than a refused open?", "Why do short stops suffer more?"],
});
