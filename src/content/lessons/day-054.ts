import { drill, explain, lesson, OWN_RULES, q, replay, results } from "./build";

export const day054 = lesson(54, {
  open: ["Meet your ghost", explain("ghost", "The you who never breaks a rule", ["Your ghost takes the same trades as you, but only the ones that fit. It never moves a stop further away. It never closes by hand. If you go too big, it cuts the size back.", "At the end, the app shows what your ghost would have made. The gap between you is the price of your broken rules."])],
  recall: [
    q("Which is a real if-then plan?", ["If I’m stressed, I’ll be disciplined", "If I miss an entry, I write it down and don’t chase it"], 1, "It has a trigger you can notice and an action you can do."),
    q("What usually gets skipped under pressure?", ["The most exciting step", "The dullest step"], 1, "Often the size check."),
    q("Your partner says “it’s about to fly!” What do you do?", ["Enter quickly", "Read your four lines", "Increase the size"], 1, "Their excitement isn’t in your rulebook."),
  ],
  practice: [["Warm up", drill("warm", ["lot_size", "r_multiple", "stop_side"], "Sharp sums, calm hands.", 10)]],
  challenge: ["Ghost race", replay("race", "Fifteen trades against yourself", ["Same chart for everyone. The winner isn’t whoever makes the most. It’s whoever finishes closest to their own ghost.", "A gap of zero means you kept every rule."], { seed: 5454, trades: 15, same: true, rules: OWN_RULES, minutes: 15 })],
  reveal: ["The price tag", results("results", "race", ["Smallest gap wins, whichever side of the ghost you’re on.", "If you beat your ghost by breaking rules, be careful. That’s the lesson people pay the most for."], true)],
  journal: ["What was your gap, and which broken rule made most of it?"],
  tutor: ["the ghost account: the same trades with every rule kept; the gap is the cost of broken rules, and beating your ghost by breaking rules is luck.", "What would your ghost have done differently?", "Why is beating your ghost not good news?", "Which rule cost you the most?"],
});
