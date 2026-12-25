import { drill, explain, guess, lab, lesson, q, quiz, todo, write } from "./build";

export const day073 = lesson(73, {
  open: ["Money while you sleep", guess("open", "You borrow at 0.5% and lend at 5%. What do you earn in a year, if nothing else changes?", ["0.5%", "4.5%", "5.5%"], 1, "You keep the gap. On currencies this is called a carry trade.", "“If nothing else changes” is the important part.")],
  recall: [
    q("The spread before big news usually…", ["gets wider", "gets tighter", "stays the same"], 0, "Few people want to quote a price."),
    q("Buy and sell orders on both sides before news can…", ["never lose", "both lose"], 1, "Price can hit one, turn round and hit the other."),
    q("When is a 3x swap usually charged?", ["Monday", "Wednesday", "Friday"], 1, "It covers the weekend."),
  ],
  learn: [
    ["The carry trade", explain("carry", "Hold the one that pays more", ["If you buy AUD/JPY, you hold Australian dollars and owe yen. If Australia pays 4% and Japan 0.5%, the gap is 3.5% a year.", "Your broker pays it to you a day at a time, as positive swap. If you hold it the other way round, you pay."], { table: [["You do", "You hold", "You owe", "The gap"], ["Buy USD/JPY", "Dollars at 5%", "Yen at 0.5%", "You earn about 4.5%"], ["Sell USD/JPY", "Yen at 0.5%", "Dollars at 5%", "You pay about 4.5%"]], after: "These rates are examples. Look up today’s before you use any." })],
    ["What the broker keeps", explain("keep", "The swap you really get", ["Brokers take a slice on both sides. You might earn 3% where the gap is 4.5%, and pay 6% on the other side. Some brokers pay nothing at all.", "Look it up in MT5: right-click the symbol, Specification, then Swap long and Swap short."], { after: ["Leverage multiplies it. A 3% swap at 5 times leverage is 15% a year on your money.", "It multiplies price moves too. A 3% move against you is then 15% of your money, and that can happen in a week."] })],
  ],
  practice: [
    ["Which side gets paid?", drill("side", ["carry_side"], "Which currency pays more? You want to be holding that one.", 10)],
    ["Work out your swap", todo("mt5", "Real numbers from your broker", ["In MT5, open the Specification for USDJPY, EURUSD and XAUUSD.", "Write down swap long and swap short for each. Are they in points or in money?", "Is either side positive? How much would 0.10 lots earn or cost for one night?"]), quiz("swap-q", "Quick check", [q("Swap is +$0.60 a night on 0.10 lots. What do you earn in 30 nights?", ["$6", "$18", "$60"], 1, "30 × $0.60. The triple night covers the weekend, so it works out."), q("Both sides of the pair show negative swap. What does that mean?", ["A mistake", "The broker’s slice is bigger than the gap"], 1, "Then there’s no carry trade at that broker."), q("What can wipe out months of swap?", ["One bad week in the price", "The Wednesday charge"], 0, "That’s tomorrow’s lesson.")])],
  ],
  challenge: ["Six months of swap", lab("build", "Build a carry trade", ["Set the crash to 0 for now. Choose a gap and leverage. Watch six months go by.", "Find settings that earn at least 10% in six months. Notice how easy it is."], "carry", { gap: 5, lever: 5, crash: 0 }), write("build-note", "Your carry trade", "You’ll meet it again tomorrow.", ["The gap and leverage I chose, and what it earned"])],
  reveal: ["Two days", explain("next", "Now move the last slider", ["Go back and set the crash to 6%. Look at the end of the line.", "That’s tomorrow."])],
  journal: ["Would you hold a carry trade for six months? What would worry you?"],
  tutor: ["the carry trade: hold the currency that pays more and owe the one that pays less; swap is the daily payment; the broker keeps a slice; leverage multiplies both the interest and the price risk.", "What’s a carry trade?", "Why might both sides show negative swap?", "What’s the danger of adding leverage?"],
});
