import { checklist, explain, guess, lesson, lookBack, q, rounds, todo } from "./build";

export const day052 = lesson(52, {
  open: ["The hardest trade there is", guess("open", "You sit at the screen for two hours. Your setup never appears. What have you done?", ["Wasted two hours", "Followed your plan perfectly", "Missed something"], 1, "A trader’s job is to wait, and sometimes to act.", "Today is live demo. It may give you nothing, and that can still be full marks.")],
  recall: [
    q("Your four lines before a trade include…", ["what you’ll buy with the profit", "what would make you wrong", "what others think"], 1, "It tells you where the stop goes."),
    q("Trades come faster and faster. What’s likely?", ["The market is generous", "You’ve stopped waiting for your setup"], 1, "Your pace gives you away."),
    q("Staying out goes in the journal…", ["never", "yes, with the reason", "only if you regret it"], 1, "It’s a decision like any other."),
  ],
  learn: [
    ["Live isn’t replay", explain("not-replay", "Three things that change", "On replay you can press fast forward. Live, you can’t.", { table: [["Live", "What it does to you"], ["Time is slow", "You start to see setups that aren’t there"], ["The candle isn’t finished", "You’re tempted to jump in early"], ["Everyone’s watching", "You want to look clever"]], after: "The cure for all three is the same: only act when a candle has closed." })],
    ["Set a trap for the market", explain("alerts", "Let the price call you", ["In MT5 you can set an alert. Right-click the chart, Trading, Alert. When price gets to your zone, it rings.", "Until then, you’re allowed to look away. Staring makes people trade."], { after: "MT5 alerts only ring while the program is open and connected." })],
  ],
  practice: [
    ["Get ready", todo("ready", "Before the session starts", ["Check the calendar for big news in your hours. Any economic calendar site will do.", "Mark your zones on the higher timeframe.", "Set two alerts where your setup could happen.", "Write down, before you see anything: today I’ll trade only if…"]), lookBack("rulebook", "Your rulebook", "Keep it open next to the chart.", "d48-book")],
    ["Practise saying no", rounds("no", "Eight calls", "At least one of these will be a stay-out. Find it.", "rule_call", 5252, 8)],
  ],
  challenge: ["Live block, on demo", checklist("live", "45 minutes with a real market", ["One screen each if you can. Speak only to say: “I see it”, “not yet” or “no trade, because…”.", "Trade only your setup, at your normal risk, on the demo account."], ["Everyone waited for a closed candle before acting", "Everyone wrote down each time they nearly traded and didn’t", "Every trade taken had a stop from the first second", "Every trade fits the rulebook word for word", "Everyone stopped when the session ended"])],
  reveal: ["Score the waiting", explain("score", "Give yourself points", ["Ten points for every correct “no trade”. Ten for every trade that fit. Minus twenty for one that didn’t.", "Zero trades and three correct “no”s is 30 points. That beats two trades that nearly fit."])],
  journal: ["What did you nearly do today, and what stopped you?"],
  tutor: ["trading live demo: act only on closed candles, use alerts instead of staring, write down near-trades, and score staying out as a correct decision.", "How is live different from replay?", "What did you nearly do?", "Why is waiting part of the job?"],
});
