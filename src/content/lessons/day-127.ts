import { card, cards, explain, guess, lesson, lookBack, q, todo, write } from "./build";

export const day127 = lesson(127, {
  open: ["A recipe for a robot", guess("open", "A recipe says “add salt to taste”. What does a robot cook do?", ["Adds a pinch", "Stops, because it has no taste", "Adds a kilo"], 1, "If you’re lucky. A careless one guesses, and doesn’t tell you.", "Your rulebook probably has some “to taste” lines in it. Tonight you’ll find them.")],
  recall: [
    q("How do you stop a bot from buying twice on one candle?", ["Tell it to be careful", "Let it trade once per candle, with nothing of its own open"], 1, "Numbers and conditions."),
    q("What should happen when the smallest lot is too big for your risk?", ["Trade it anyway", "No trade, and a note in the log"], 1, "Refuse and say why."),
    q("Which clock does an EA use by default?", ["Nairobi time", "The broker’s server time"], 1, "They’re often different, and the gap can change in March and October."),
  ],
  learn: [
    ["What a spec is", explain("spec", "Every question answered in advance", ["A spec is a page that says exactly what a machine should do, including when things go wrong. If two strangers built from it, their bots would take the same trades."], { table: [["Part", "What it must say"], ["Where", "Symbol, timeframe, hours, and whose clock"], ["Signal", "Which candles, which prices, above or below by how much"], ["Size", "Risk, rounding, and what to do if it’s too small"], ["Orders", "Type, stop, target, and what happens if it’s rejected"], ["Exit", "Every way a trade can end"], ["Limits", "Trades a day, loss a day, and when to stop"], ["Odd cases", "Restart, wide spread, Friday night, missing prices"]] })],
    ["Edges are where bots fail", explain("edges", "Ask “what if” until it hurts", ["Equal to the high: does that count as above? Two signals at once: which one? A trade still open at the cut-off: close it or leave it?", "People answer these without noticing. A machine needs each one written down."])],
  ],
  practice: [
    ["Which one leaves no questions?", cards("clear", "Six pairs", "Which line could two strangers build in the same way?", ["The first", "The second"], [
      card("“Enter on a breakout.” / “Enter at the next open after an M15 close at least 2 pips above the highest high of the 20 candles before it.”", 1, "Nothing left to guess."),
      card("“No trades if spread is above 1.5 pips at the moment of sending.” / “Avoid high spreads.”", 0, "A number and a moment."),
      card("“Stop at the recent swing low.” / “Stop 2 pips below the lowest low of the last 10 finished candles.”", 1, "Recent isn’t a number."),
      card("“Trade London.” / “New trades only from 10:00 to 19:00 Nairobi time.”", 1, "Which hours, and whose clock."),
      card("“Stop for the day after losing 1% of the balance at 00:00 server time.” / “Stop after a bad day.”", 0, "It also says when the day starts."),
      card("“If the order is rejected, try once more after 2 seconds, then log it and wait for the next signal.” / “Retry if needed.”", 0, "Otherwise it may try for ever."),
    ])],
    ["Write it", lookBack("book", "Your rulebook", "The version that went through the test.", "d48-book"), write("draft", "Your spec, first draft", "Short lines. Numbers wherever you can.", ["Where and when: symbol, timeframe, hours, clock", "Signal, exactly", "Size, orders and what to do if rejected", "Every way a trade can end", "Limits for a day and for a week", "Odd cases: restart, wide spread, Friday"])],
  ],
  challenge: ["Find the gaps", todo("machine", "Your partner is the machine", ["Give your spec to someone else. They’re the machine. They may not ask what you meant.", "Show them a chart in MT5 and move it one candle at a time with F12. After each candle they say what the spec tells them to do.", "Whenever they’d have to guess, they say “gap” and you write it down.", "At least ten candles each. Then swap."]), write("gaps", "Gaps found and filled", "Each gap needs an answer with a number in it.", ["Gap 1, and the new rule", "Gap 2, and the new rule", "Gap 3, and the new rule"])],
  reveal: ["Did any gap surprise you?", explain("next", "Those were your hidden habits", ["Every gap is something you’ve been deciding by feel. Now it’s a rule, and you can test it.", "Tomorrow you’ll hand the spec to an AI, one rule at a time."])],
  journal: ["Which gap had you never noticed in your own trading?"],
  tutor: ["turning a rulebook into a spec two strangers would build the same way: where, signal, size, orders, exits, limits and odd cases; every vague word needs a number.", "What’s a spec?", "Name a gap you found and how you filled it.", "What should the bot do if an order is rejected?"],
});
