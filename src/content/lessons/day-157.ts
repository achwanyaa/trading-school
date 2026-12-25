import { drill, explain, guess, lab, lesson, q, quiz, write } from "./build";

export const day157 = lesson(157, {
  open: ["The toll bridge", guess("open", "You cross a bridge that costs KES 100, to sell goods with a profit of KES 500. Then you find a job where the profit is 200 a trip, with ten trips a day. Better?", ["Yes, ten trips", "Count the tolls first"], 1, "500 − 100 is 400. 200 − 100 is 100, and ten of those is 1,000. But if the profit falls to 110, you’re working all day for nearly nothing.", "Scalping means very small, very fast trades. It’s all about the toll.")],
  recall: [
    q("CVD falls hard, and price doesn’t. That may be…", ["absorption", "a breakout"], 0, "Someone’s taking it all."),
    q("Tick volume in MT5 is…", ["all forex volume", "price changes at your broker"], 1, "Only a hint."),
    q("Who earns the spread?", ["The one who waits with both prices", "The one in a hurry"], 0, "You pay for hurry."),
  ],
  learn: [
    ["Cost as a share", explain("share", "The same cost, a different trade", "With a total cost of 1.2 pips a trade:", { table: [["Target and stop", "Cost is", "Win rate just to break even"], ["40 pips", "3%", "51.5%"], ["20 pips", "6%", "53%"], ["10 pips", "12%", "56%"], ["5 pips", "24%", "62%"], ["3 pips", "40%", "70%"]], after: "Target and stop are the same here, so without costs you’d need 50%. At 5 pips, you must be right 12 more times in every hundred just to pay the toll." })],
    ["Speed is a cost too", explain("speed", "The slow one pays", ["If your order takes 200 milliseconds to arrive and the price moves half a pip in that time, that’s half a pip more, usually against you.", "The people who live from tiny moves have computers in the same building as the exchange. You’re not racing other learners. You’re racing them."])],
  ],
  practice: [
    ["Slide the target", lab("target", "Where does it become hopeless?", "Set your broker’s real cost, spread plus commission. Shrink the target. Where does the win rate you need pass 60%?", "scalp")],
    ["Do the toll sums", drill("toll", ["cost_in_r", "spread_cost", "commission", "need_win"], "The cost, as a share of what you risk.", 10), quiz("day", "A day’s work", [q("30 scalps a day, 1.2 pips each, at $1 a pip. The toll is…", ["$3.60", "$36", "$1.20"], 1, "Every day, win or lose."), q("On a $1,000 account that’s…", ["3.6% a day", "0.36% a day"], 0, "You have to make that before you’ve earned anything."), q("Halving the spread helps most with…", ["a 5-pip target", "a 50-pip target"], 0, "It’s a bigger share.")])],
  ],
  challenge: ["The smallest that can still pay", lab("find", "Work backwards", ["Be generous: suppose you win 5 more out of a hundred than chance would give you. That’s an excellent scalper.", "With your cost, how small can target and stop be before that edge is gone? Keep them equal."], "scalp", { target: 12, stop: 12, cost: 1.2 }), write("smallest", "Your floor", "Below this, you don’t trade. Ever.", ["My real cost in pips, spread and commission", "Smallest target and stop that could still pay", "How many trades a day, and the daily toll in dollars", "What I’d need to believe, to go smaller"])],
  reveal: ["Does yours survive?", explain("floor", "Twelve pips", ["With a cost of 1.2 and an edge of 5 in a hundred, the floor is 12 pips. Anything smaller loses, however good it feels.", "Tomorrow you’ll put one scalping idea through the full test, with real ticks."])],
  journal: ["Why do so many adverts sell scalping?"],
  tutor: ["scalping costs: spread, commission and delay as a share of a small target, the break-even win rate, and the smallest target that could still pay.", "Why does a small target need a high win rate?", "What’s your floor, and how did you find it?", "Who are you racing against?"],
});
