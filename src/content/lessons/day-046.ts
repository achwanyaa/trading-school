import { explain, lesson, lookBack, OWN_RULES, q, replay, results, rounds } from "./build";

export const day046 = lesson(46, {
  open: ["No edits allowed", explain("open", "Today the rulebook meets the market", ["You’ve written where, when, how in and how out. Now you’ll trade it 20 times.", "Before you start, each of you guess: out of 20 trades, how many will follow every rule? Say it out loud. We’ll check at the end."])],
  recall: [
    q("Which exit gives back some profit but catches long runs?", ["A fixed target", "A trailing stop", "A time limit"], 1, "It follows behind price."),
    q("Your setup appears 10 minutes before big news. Your list says no trades within 30. What do you do?", ["Take half size", "Stay out", "Move the stop"], 1, "Half a broken rule is still broken."),
    q("Which can be tested?", ["“Close at 2R or at the stop”", "“Close when it feels finished”"], 0, "It gives the same answer every time."),
  ],
  learn: [
    ["Twenty with no changes", explain("why", "Why you may not touch the rules", ["If you change a rule after trade seven, you don’t have twenty trades of one system. You have seven of one and thirteen of another, and you’ve learned nothing about either.", "Write down every idea you have for improving it. Don’t use any of them until all twenty are done."])],
    ["If your setup isn’t there", explain("wait", "What to do on a practice chart", ["These charts are simulated. Your exact pattern may be rare here. Use the closest honest version, and leave the trade alone if nothing fits.", "Each time you place a trade, the app asks whether it fits your rulebook word for word. It can’t check. You can."])],
  ],
  practice: [
    ["Read it out loud", lookBack("rules-entry", "Your entry rules", "Read them out. Your partner stops you whenever something isn’t clear.", "d44-entry"), lookBack("rules-exit", "Your exits and no-trade list", "The same again.", "d45-out")],
    ["Say it on ten charts", rounds("ten", "Practise saying no", "Use the practice rule here: 12 pips over 20 candles, spread under 2. The point is to get used to saying “stay out”.", "rule_call", 4646, 8)],
  ],
  challenge: ["First 20 replays", replay("twenty", "Twenty trades, one rulebook", ["No changes until it’s over. If you run out of time, carry on where you left off. Everything is saved.", "These count towards Test 2. You’ll need 50, and at least 90% must keep every rule."], { seed: 4660, trades: 20, rules: OWN_RULES, minutes: 15 })],
  reveal: ["How many fit, word for word?", results("results", "twenty", ["Look at the “fits your rulebook” line. How often did you say yes when it was really “nearly”?"])],
  journal: ["Which rule did you want to change halfway through, and why?"],
  tutor: ["trading a fixed rulebook for 20 replays without changing it, answering honestly whether each trade fits, and writing ideas down for later.", "Why can’t you change a rule after trade seven?", "When did you say “nearly” instead of “yes”?", "What would a stranger have done differently with your rules?"],
});
