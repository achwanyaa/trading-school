import { explain, lesson, q, replay, results, rounds, todo, write } from "./build";

export const day131 = lesson(131, {
  open: ["Human against machine", explain("rules", "Same day, same rules", ["You’ll trade a simulated day by hand. Then a machine that follows the practice rule perfectly trades the same day. Compare.", "Scoring: a point for each rule kept. Profit is only for bragging."])],
  recall: [
    q("You traded and the bot didn’t. Where do you look first?", ["The chart", "The bot’s log"], 1, "It’ll tell you why it refused."),
    q("Two signals come at once and the spec is silent. That’s…", ["a bug", "a gap in the spec"], 1, "Add a rule."),
    q("A bot never…", ["gets bored", "needs checking"], 0, "It always needs checking."),
  ],
  practice: [["Be a machine", rounds("machine", "Eight quick calls", "Buy, sell or stay out. Same rule as always: 12 pips over the last 20 candles, with a spread under 2.", "rule_call", 13131, 8)]],
  challenge: ["Two rounds", replay("day", "Round 1: a full day", ["Ten trades with the practice rule. Your ghost is a machine that keeps every rule: right size, stop in place, never closing early."], { seed: 13141, trades: 10, same: true }), results("ghost", "day", ["The dotted line is you with every rule kept. Any gap between the two lines is what your own hands cost you, or earned you by luck."], true), todo("own", "Round 2: against your own EA", ["Pick one trading day from last month that neither of you has looked at.", "One hour: trade it by hand in MT5, one candle at a time, using your spec. Write down each trade and each rule you broke.", "Run your EA over the same day in the tester.", "Your partner compares the lists. One point for each trade that follows the spec, minus one for each that doesn’t. Same for the bot."]), write("score", "The score", "Rules first, then money.", ["Me: trades by the rules, and trades that broke one", "My bot: the same", "Who made more, and why it doesn’t matter much"])],
  reveal: ["Which of you broke a rule first?", explain("who", "Usually the one with a pulse", ["Ask what was happening just before you broke it. Tired, bored, behind? The bot can’t be any of those.", "But it can be wrong in the same way a thousand times. That’s your job: watching it."])],
  journal: ["What will you still do by hand, and what would you rather leave to the bot?"],
  tutor: ["trading the same day as a rule-keeping machine; what humans do worse (skip, move, hurry) and what bots do worse (repeat the same mistake, no common sense).", "When did you break your first rule?", "What did the ghost do differently?", "What can’t your bot notice that you can?"],
});
