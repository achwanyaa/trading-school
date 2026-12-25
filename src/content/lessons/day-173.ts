import { explain, lesson, q, quiz, replay, results } from "./build";

export const day173 = lesson(173, {
  open: ["Three screens", explain("rules", "Fewest broken rules wins", ["You’re running three accounts today, each with its own rules. Money is only for deciding a tie.", "They’re simulated here, one after the other. If you have three demo accounts from Monday, you can run those at the same time instead."])],
  recall: [
    q("Records must balance to…", ["about right", "the cent"], 1, "It’s usually swap."),
    q("Three accounts, one shared bad day. What helps most?", ["One stop for all", "Faster clicking"], 0, "Halt together before you break together."),
    q("Account limits: 4%, 5% and trailing 6%. You size by…", ["the average", "each account’s own rules"], 1, "They don’t care about each other."),
  ],
  practice: [["Three sets of rules", explain("sets", "Read them, then cover them up", "If you can’t remember them, write them on paper. That’s allowed, and wise.", { table: [["Account", "Daily limit", "Total limit", "Market"], ["A", "2%", "6%", "EUR/USD"], ["B", "1.5%", "4%", "USD/JPY"], ["C", "1%", "3%", "Gold"]] }), quiz("remember", "Without looking", [q("What’s B’s daily limit?", ["2%", "1.5%", "1%"], 1, "Four losses of 0.5% would break it."), q("How many full losses at 0.5% can C take in a day before it’s over?", ["One. The second reaches 1%", "Four"], 0, "So two at once is already too much."), q("Which account needs the most care with size?", ["A", "C"], 1, "Gold, and the tightest limits.")])]],
  challenge: ["Run all three", replay("a", "Account A: EUR/USD", ["Eight trades at most. Daily limit 2%, total 6%."], { seed: 17301, trades: 8, dailyPct: 2, totalPct: 6 }), replay("b", "Account B: USD/JPY", ["Eight at most. Daily 1.5%, total 4%. The pip is worth something else here."], { seed: 17303, trades: 8, symbol: "USDJPY", dailyPct: 1.5, totalPct: 4 }), replay("c", "Account C: gold", ["Six at most. Daily 1%, total 3%. If the smallest size risks too much, there’s no trade."], { seed: 17307, trades: 6, symbol: "XAUUSD", dailyPct: 1, totalPct: 3 })],
  reveal: ["Count the broken rules", results("ra", "a", ["Rules first. Then add up all three."]), results("rb", "b", ["Did you use the EUR/USD size by habit?"]), results("rc", "c", ["Did you stop when you should have? Which account got the least attention?"])],
  journal: ["Which account did you forget about?"],
  tutor: ["running three accounts with different limits: size by each one’s rules, notice attention running out, and count broken rules before money.", "Which rule did you break first?", "Which account got the least attention?", "How many accounts can you really look after?"],
});
