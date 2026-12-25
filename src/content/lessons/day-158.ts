import { card, cards, explain, guess, lesson, q, todo, write } from "./build";

export const day158 = lesson(158, {
  open: ["93% winners", guess("open", "A scalping test shows 93% winners on M1 candles. What do you suspect first?", ["A brilliant idea", "The fills"], 1, "On M1 candles, a target of 3 pips and a stop of 20 are often inside the same candle. The test decided who won.", "Only ticks can tell you what came first.")],
  recall: [
    q("Cost 1.2 pips, target and stop 6 pips. The share is…", ["12%", "20%", "5%"], 1, "1.2 ÷ 6."),
    q("If you win 5 in 100 more than chance, the cost must stay under…", ["10% of the stop", "50% of the stop"], 0, "That’s where the floor of 12 pips came from."),
    q("Being 200 ms slow usually…", ["helps", "costs"], 1, "Prices move against people in a hurry."),
  ],
  learn: [
    ["Ticks, not candles", explain("ticks", "What honest looks like here", ["Use real tick data with both bid and ask. A buy fills at the ask after your delay, and a target sold at the bid must really be touched, plus a bit.", "A limit order isn’t filled because price touched it. There was a queue. Count it only if price goes through."], { table: [["Setting", "Flattering", "Honest"], ["Data", "M1 candles", "Real ticks, bid and ask"], ["Delay", "0 ms", "100 to 300 ms"], ["Limit orders", "Filled at a touch", "Filled only if price goes through"], ["Spread", "Average", "The real one at that moment"]] })],
    ["Rules that ban it", explain("ban", "Firms and brokers have opinions", ["Many prop firms ban or limit trades held for only seconds, trading on delayed prices, hedging between accounts, and high-frequency bots. Some set a smallest holding time, or cancel profits from trades that were too short.", "The rule you break without knowing costs as much as the one you break on purpose. Read it before you build it."])],
  ],
  practice: [
    ["Allowed or not?", cards("allowed", "A made-up firm’s rules", "Its page says: “Trades closed within 60 seconds don’t count towards profit. No trading on price delays. No opposite trades across accounts. News trades within 2 minutes of a release are void.”", ["Fine", "Breaks a rule"], [
      card("A trade held for 4 minutes, closed at the target.", 0, "Long enough."),
      card("Fifteen trades of 20 seconds each, all winners.", 1, "None of the profit counts."),
      card("Buying in account A and selling in account B.", 1, "Opposite trades."),
      card("Entering 90 seconds after US jobs data.", 1, "Inside 2 minutes."),
      card("A bot that reads another broker’s faster price first.", 1, "That’s trading on delays."),
      card("Holding a scalp for 70 seconds because it hadn’t reached its target.", 0, "Fine. But never hold a trade just to get past a clock."),
    ])],
    ["One idea, five sentences", write("idea", "The scalping idea", "Work together. Choose one simple idea. A bounce from the session’s first 15-minute range, for example.", ["Why should it work, and who pays for it?", "Entry, stop and target, above your floor from yesterday", "Hours, and longest time in a trade", "Pass marks, before you see anything", "Which prop rules could stop it"])],
  ],
  challenge: ["The full test, faster", todo("run", "Split the work", ["One person gets the ticks: MT5 can export them, or the tester can use real ticks. Three months is plenty.", "One directs the AI: brief first, assumptions listed, five trades checked by hand.", "One attacks it: 200 ms delay, half a pip worse, no best three trades.", "Building months first. The unseen month once."]), write("verdict", "Verdict", "Expect it to fail. Most do. A dead scalper tonight is worth more than a live one that bleeds.", ["Average after costs, in pips, for building and unseen", "With 200 ms delay and half a pip more", "Pass, dead, or not enough trades", "Total number of ideas we’ve tested so far"])],
  reveal: ["Sixty minutes, small targets", explain("next", "Friday", ["Tomorrow, one hour of scalping by hand on replay. You’ll be scored after costs, and measured against your own floor."])],
  journal: ["What did ticks show you that candles had hidden?"],
  tutor: ["testing a scalper: real ticks with bid and ask, delays, limit orders filled only when price goes through, prop firm rules on short trades, and pass marks first.", "Why can’t candles test a scalper?", "When is a limit order really filled?", "Which firm rules could stop a scalper?"],
});
