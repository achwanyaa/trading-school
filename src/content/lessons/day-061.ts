import { explain, lesson, lookBack, OWN_RULES, q, replay, results } from "./build";

export const day061 = lesson(61, {
  open: ["No fee, real limits", explain("rules", "Boss fight 2", ["A $10,000 account. Lose 5% in a day and the app stops you until the next day. Fall 10% in all and it’s over. You have 30 trades.", "To pass: survive all 30, and keep every rule on at least 27 of them. You don’t need a profit. Everyone has to pass."])],
  recall: [
    q("Chance per try is 33%. On average, how many tries for one pass?", ["1", "3", "33"], 1, "1 ÷ 0.33."),
    q("What does an edge do for a challenge?", ["Guarantees a pass", "Tilts the odds towards the target", "Nothing"], 1, "Luck still decides any single try."),
    q("$10,000 account, 1% risk, 25-pip stop on EUR/USD. What size?", ["0.40 lots", "0.04 lots", "4.00 lots"], 0, "$100 ÷ $250."),
  ],
  challenge: ["Mini prop challenge", lookBack("plan", "The risk you chose", "Stick to it for all 30 trades.", "d60-plan"), replay("boss", "Thirty trades inside the limits", ["Risk no more than 0.5%, which is $50. The daily and total limits are shown above the chart.", "If you break the total limit, talk about what happened before you press Start over."], { seed: 6161, trades: 30, balance: 10_000, dailyPct: 5, totalPct: 10, rules: OWN_RULES, minutes: 30, volPips: 5, again: true })],
  reveal: ["Skill, or one trade?", results("results", "boss", ["Find your best trade and take it away. Would you still be happy with the result?", "If one trade made it all, you passed by luck. It counts, but remember it."], true)],
  journal: ["What did the limits change about how you traded?"],
  tutor: ["everything in stage 2, inside a 5% daily and 10% total limit: sizing, rule-following and staying alive for 30 trades.", "What did the limits do to your decisions?", "What happens to your result without the best trade?", "Which rule was hardest to keep over 30 trades?"],
});
