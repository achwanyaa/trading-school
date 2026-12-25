import { catchAi, explain, lesson, lookBack, OWN_RULES, q, replay, results, rounds } from "./build";

export const day051 = lesson(51, {
  open: ["The boring middle", explain("open", "Fifteen of the same", ["Learning rules is interesting. Repeating them is dull. Everyone who gets good at anything goes through this part.", "Today there are no points for winning. Only for keeping the rules."])],
  recall: [
    q("What’s MAE?", ["How far a trade went against you at its worst", "Your average trade", "A type of order"], 0, "Maximum adverse excursion."),
    q("Why tag each trade?", ["So you can count and compare them later", "The broker needs it", "To remember the pair"], 0, "Same tags, spelled the same way."),
    q("A winning trade broke a rule. In the journal it’s…", ["a good trade", "a broken rule that got lucky"], 1, "Write down both facts."),
  ],
  learn: [
    ["Same steps every time", explain("routine", "A routine before the button", ["Pilots with thousands of hours still read a checklist. Not because they’ve forgotten. Because one day they’ll be tired.", "Yours has four lines: Does it fit? Where’s the stop? What size? What would make me wrong?"], { after: "Say it out loud. A sentence you’ve spoken is harder to skip." })],
    ["Slow is a skill", explain("slow", "Your pace gives you away", ["When trades come faster than your setup really appears, you’ve stopped following it. You’re entertaining yourself.", "Count the candles between your trades today. If the gaps shrink, take a break."])],
  ],
  practice: [
    ["Set up", lookBack("book", "Your rulebook, version 1", "Read it once before you start.", "d48-book"), rounds("warm", "Warm up", "Ten calls with the practice rule. Fast and right.", "rule_call", 5151, 10)],
    ["The four lines", catchAi("catch", "The setup fits everything, but I can’t say where the stop goes. Should I take it?", 0, [["No", "Without a stop you don’t know the size, so you don’t know the risk.", "Three out of four isn’t enough."], ["Yes, with a small size", "If it’s small, a missing stop doesn’t matter.", "You can’t know it’s small without knowing the stop."], ["Yes, and add the stop later", "You can put it in after you see how it moves.", "By then you’ll be choosing it with your feelings."]])],
  ],
  challenge: ["Fifteen replay trades", replay("block", "Points only for following rules", ["Fifteen trades. Say the four lines before each one.", "These count towards the 50 you need for Test 2."], { seed: 5160, trades: 15, rules: OWN_RULES, minutes: 15 })],
  reveal: ["Tomorrow you may get nothing", results("results", "block", ["Look at your last five trades. Were they as careful as the first five?"])],
  journal: ["At which trade did you start to get careless, and what did it feel like?"],
  tutor: ["practising a rulebook at volume with a four-line routine before each trade: does it fit, where’s the stop, what size, what would prove me wrong; noticing when the pace speeds up.", "What are your four lines?", "When did you notice your pace change?", "Why do points go to rule-following and not to profit?"],
});
