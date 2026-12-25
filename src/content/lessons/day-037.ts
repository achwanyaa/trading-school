import { guess, card, cards, drill, explain, lab, lesson, q, quiz, replay, results } from "./build";

export const day037 = lesson(37, {
  open: ["Death by a thousand coins", guess("open", "Your system makes 1 pip a trade on average, before costs. The spread is 1.2 pips. You trade 500 times. What happens?", ["You make about 500 pips", "You lose about 100 pips", "You break even"], 1, "You lose 0.2 pips each time, 500 times over. Working harder made it worse.", "Costs are small, certain and paid every single time.")],
  recall: [
    q("You risked $20 and made $50. What’s that in R?", ["+0.4R", "+2.5R", "+30R"], 1, "$50 ÷ $20."),
    q("Wins 50%, wins pay 1.4R. What’s the average trade?", ["+0.2R", "+0.7R", "−0.1R"], 0, "0.70 − 0.50."),
    q("Wins pay 3R. What win rate breaks even?", ["25%", "33%", "50%"], 0, "1 ÷ (1 + 3)."),
  ],
  learn: [
    ["Costs in R", explain("cost", "The same spread can be tiny or huge", ["Say spread and commission come to 1.7 pips. With a 40-pip stop that’s 0.04R a trade. With a 5-pip stop it’s 0.34R.", "The trade idea didn’t change. Only the stop did."], { table: [["Stop", "Cost of 1.7 pips, in R", "Over 100 trades"], ["5 pips", "0.34R", "−34R"], ["10 pips", "0.17R", "−17R"], ["20 pips", "0.085R", "−8.5R"], ["40 pips", "0.043R", "−4.3R"]] })],
    ["Net or nothing", explain("net", "Only the number after costs is real", ["If your average is +0.15R before costs and you pay 0.17R, you’re losing 0.02R a trade. You’d feel close to winning for years.", "Trading more often doesn’t fix it. It makes you lose faster."], { after: "So for any system you ever read about, ask: is that before or after costs? If they don’t say, it’s before." })],
  ],
  practice: [
    ["Cost in R", drill("cost-drill", ["cost_in_r"], "Divide the cost by the stop.", 8), drill("mix", ["expectancy", "spread_cost", "commission"], "Older sums, so they stay sharp.", 6)],
    ["Is it still alive?", cards("alive", "Before costs, then after", "Take the cost from the average.", ["Still makes money", "Loses money"], [
      card("Average +0.20R, cost 0.08R", 0, "+0.12R left."),
      card("Average +0.10R, stop 10 pips, cost 1.5 pips", 1, "The cost is 0.15R."),
      card("Average +0.10R, stop 30 pips, cost 1.5 pips", 0, "The cost is 0.05R. Same idea, wider stop."),
      card("Average +0.05R, stop 8 pips, cost 1 pip", 1, "The cost is 0.125R."),
      card("Average +0.30R, stop 6 pips, cost 1.5 pips", 0, "The cost is 0.25R. Alive, but one bad fill away from dead."),
      card("Average 0R, any cost", 1, "Break-even before costs always loses after them."),
    ]), quiz("fix", "How would you fix it?", [q("Costs are eating a good idea. Which change really helps?", ["Trade twice as often", "Use a wider stop and a target to match", "Raise the size"], 1, "The cost becomes a smaller part of R."), q("Raising your lot size changes the cost in R by…", ["doubling it", "nothing", "halving it"], 1, "Cost and risk both grow, so R stays the same."), q("The average is +0.12R before costs, with a 15-pip stop. What total cost kills it?", ["1.8 pips", "0.8 pips", "12 pips"], 0, "0.12 × 15 is 1.8.")])],
  ],
  challenge: ["Find the stop where it dies", lab("die", "Shrink the stop", "Start with a system that makes +0.15R before costs. Make the stop smaller until it dies. Write down the number.", "cost_r", { edge: 0.15, stop: 30 }), lab("yours", "Now use your broker’s real costs", "Look up your own spread and commission in MT5. Put them in. What’s the smallest stop you could live with?", "cost_r", { edge: 0.1 }), replay("wide-spread", "Trade when it’s expensive", ["Five trades with a 2.8-pip spread. Our rule says stay out above 2 pips, so the setup points won’t be there. Notice how far price must move just to get you back to zero."], { seed: 3737, trades: 5, spreadPips: 2.8 })],
  reveal: ["It just lost for a month", results("results", "wide-spread", ["Look at the cost line. What share of your loss was cost?", "Suppose you’ve fixed the costs and the system is good. It can still lose for a month. Tomorrow you’ll see how ugly that gets."])],
  journal: ["What’s the smallest stop you’ll use from now on, and how did you work it out?"],
  tutor: ["costs in R (cost ÷ stop distance), why small stops make the same spread hurt more, and why only results after costs count.", "How can the same spread cost 0.04R or 0.34R?", "Why doesn’t trading more often fix a system that loses after costs?", "What’s the first question to ask about anyone’s results?"],
});
