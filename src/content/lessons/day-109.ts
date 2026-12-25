import { drill, explain, guess, lab, lesson, q, todo, write } from "./build";

export const day109 = lesson(109, {
  open: ["Same boat, different sea", guess("open", "You trade 0.10 lots every day, with a stop at one normal daily range. The range doubles. What happened to your risk?", ["Nothing", "It doubled", "It halved"], 1, "The stop is twice as far away and the size is the same, so you can lose twice as much.", "Unless you change your size with the sea.")],
  recall: [
    q("Check first: was yesterday’s forecast range right?", ["One day can’t prove much either way", "Yes, so the model works"], 0, "Write it on the list anyway."),
    q("Tomorrow has US CPI. The model says 70 pips. You go…", ["higher", "lower"], 0, "It can’t read a calendar."),
    q("An 80% range should be right…", ["always", "about 8 times in 10"], 1, "Always would mean it’s too wide."),
  ],
  learn: [
    ["Smaller in storms", explain("size", "Volatility sizing", ["Set your stop as a multiple of the current range, such as 0.5 × ATR. Then size as usual. When ATR doubles, the stop doubles and the size halves by itself.", "Every trade now risks the same money, whatever the weather."], { table: [["Daily ATR", "Stop at 0.5 ATR", "Size for $20 risk"], ["40 pips", "20 pips", "0.10 lots"], ["80 pips", "40 pips", "0.05 lots"], ["160 pips", "80 pips", "0.02 lots (rounded down)"]] })],
    ["What it does and doesn’t do", explain("does", "It smooths. It doesn’t create an edge", ["If your system loses, it’ll lose more smoothly. If it wins, the ride gets easier, and a smoother ride compounds a little better.", "Some systems do their best work in storms. For those, sizing down cuts the good part. That’s why you test it."])],
  ],
  practice: [
    ["New size for new weather", drill("lots", ["vol_lots", "lot_size"], "Twice the range, half the size.", 10)],
    ["Two accounts, one storm", lab("two", "Fixed or adjusted?", "Slide how wild the storms are. Compare the two worst falls. Then set the average to zero and see that sizing doesn’t rescue it.", "vol_size", { storm: 2.5, edge: 0.1 })],
  ],
  challenge: ["Rerun yours", todo("rerun", "Test it on your own strategy", ["Go back to the AI and file from week 14. Building years only.", "Ask it to run your rules twice: your normal stop, and a stop of a fixed multiple of ATR with size to match.", "Same risk per trade in both. Compare average R, worst fall and each year.", "Choose the ATR multiple before you run it. Testing twenty of them is overfitting."]), write("result", "What changed", "You’ll decide on Saturday.", ["Average R and worst fall, with and without", "Did my system do better or worse in storms?"])],
  reveal: ["You against the model", explain("next", "Friday’s duel", ["Tomorrow each of you, and the model, will forecast five ranges. Bring what you’ve learned about calm and storm."])],
  journal: ["Does your setup like calm days or wild ones? How do you know?"],
  tutor: ["volatility sizing: stop as a multiple of ATR and size to match, so each trade risks the same; it smooths falls but doesn’t create an edge; test it with one multiple chosen in advance.", "How does ATR change your size?", "Why doesn’t this fix a losing system?", "When could it make a system worse?"],
});
