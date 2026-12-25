import { contest, drill, explain, lesson, q, replay, results } from "./build";

export const day075 = lesson(75, {
  open: ["Trade it, fade it or stay out", explain("rules", "Five releases, one choice each", ["To trade it means going with the first jump. To fade it means going against it. Or you stay out.", "Everyone faces the same charts and pays the same costs. Before each round, say what you expect the spread to be."])],
  recall: [
    q("Months of small gains and one big fall is the usual shape of…", ["carry", "scalping", "a savings account"], 0, "Up the stairs, down the lift."),
    q("On a risk-off day the yen often…", ["rises", "falls"], 0, "People buy back what they borrowed."),
    q("A crowded trade means…", ["it’s about to end", "if it ends, it may end fast"], 1, "The report can’t give you the date."),
  ],
  practice: [["Get your numbers ready", drill("warm", ["surprise", "spread_cost", "lot_size"], "Surprise, cost, size. That’s the whole evening.", 10)]],
  challenge: ["News replay", contest("one", "Release 1: inflation, hotter than expected", "Over 60 releases like this one, costs included, what would each choice do? Pick one and live with it.", { q: "What do you do?", seed: 751, trades: 60, options: [{ name: "Trade it", detail: "Go with the jump. Filled late", win: 0.42, reward: 1.2, risk: 1 }, { name: "Fade it", detail: "Go against the jump", win: 0.38, reward: 1.5, risk: 1 }, { name: "Stay out", detail: "No trade, no cost", win: 0, reward: 0, risk: 0 }, { name: "Wait 30 min", detail: "Your setup, normal spread", win: 0.44, reward: 1.5, risk: 1 }] }, ["We made these numbers up to match what tends to happen once wide spreads and slippage are paid: the two fast choices lose a little on average.", "Any one release could still go your way. That’s what makes it tempting."]), replay("storm", "Release 2: live it", ["The same wild minute for everyone. At most three trades. Spread is 5 pips, so the practice rule says stay out.", "If you take zero trades, move the chart to the end and see what you avoided."], { seed: 7521, trades: 3, volPips: 10, spreadPips: 5, same: true, count: 140 }), replay("calm", "Release 3: the hour after", ["Spread is back to 1.3 pips. Up to five trades with the practice rule."], { seed: 7531, trades: 5, volPips: 5, spreadPips: 1.3, same: true })],
  reveal: ["Did staying out win?", results("results", "storm", ["Rank yourselves in R. Where does someone with zero trades come?", "Staying out may have won. Nobody ever tells that story."])],
  journal: ["What did it feel like to watch a big move without being in it?"],
  tutor: ["three choices around news (trade it, fade it, stay out) and why the fast ones tend to lose after wide spreads and slippage; staying out is a real result.", "Which did you choose and why?", "Why do fast news trades cost so much?", "How did it feel to stay out?"],
});
