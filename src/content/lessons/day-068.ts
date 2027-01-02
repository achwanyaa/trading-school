import { card, cards, drill, explain, lesson, q, todo } from "./build";

export const day068 = lesson(68, {
  open: ["Tough or soft?", explain("rules", "Eight statements", ["You’ll read eight short statements. For each one, decide: tough, soft or balanced.", "They’re written for practice, in the style of real ones, so you can’t look up what happened next. If you’re stuck, ask: what are they more worried about, prices or jobs?"])],
  recall: [
    q("“Risks to employment have risen” is…", ["tough", "soft"], 1, "They may want to help the economy."),
    q("A sentence about “further increases” has disappeared since last time. That’s…", ["tougher", "softer", "nothing"], 1, "They’ve stopped promising more."),
    q("Where do you read a statement first?", ["A chat group", "The bank’s own website"], 1, "Before anyone else explains it to you."),
  ],
  practice: [["Warm up", drill("warm", ["surprise", "dollar_moves", "carry_side"], "Mixed and quick.", 10)]],
  challenge: ["Read the statement", cards("eight", "Eight statements", "What’s the main message?", ["Tough", "Soft", "Balanced"], [
    card("“Inflation has fallen but remains above our goal. We don’t expect it will be appropriate to lower rates until we have greater confidence.”", 0, "The good news comes first, but the message is: no cuts yet."),
    card("“Activity has weakened, and the balance of risks has shifted. We’re prepared to adjust policy as appropriate.”", 1, "Prepared to adjust, after weaker activity, means cuts."),
    card("“We raised rates by a quarter point. We judge that rates are now close to their peak.”", 1, "They raised, and the message is still soft."),
    card("“The risks to prices and to jobs are roughly in balance. We’ll decide meeting by meeting.”", 2, "No hint either way."),
    card("“Wage growth is inconsistent with our target. The Committee stands ready to do more.”", 0, "A clear threat."),
    card("“We left rates unchanged. Two members voted to raise.”", 0, "The vote was closer than people thought."),
    card("“The recent rise in prices is expected to be temporary.”", 1, "They don’t plan to react to it."),
    card("“Lower energy prices have reduced inflation, but services inflation is persistent. Growth is in line with forecasts.”", 2, "One soft point, one tough one, and nothing new on growth."),
  ], "Which one was hardest to call? That’s where a real market would have jumped both ways."), todo("real", "One real statement each", ["Each of you picks a different bank and opens its latest statement.", "Read the two most important sentences to the others, without saying which bank it is.", "They vote tough, soft or balanced. Then check how news reports described it."])],
  reveal: ["Now say what happens next week", explain("next", "From reading to thinking", ["You can read a statement. Tomorrow you’ll put it all together in writing: what drives your pair, and what would prove you wrong."])],
  journal: ["Which phrase fooled you, and why?"],
  tutor: ["judging whether a central bank statement is tough, soft or balanced, by asking whether it worries more about prices or jobs and what changed since last time.", "How did you decide on the hardest one?", "How can a rate rise come with a soft message?", "What would a balanced statement do to the price?"],
});
