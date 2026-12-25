import { card, cards, drill, explain, guess, lesson, q, replay, results, todo, write } from "./build";

export const day032 = lesson(32, {
  open: ["One rule, one month", guess("open", "Someone made money on 17 days in a month and lost it all on one afternoon, in nine trades. Which rule would have saved the month?", ["Trade more on good days", "Stop for the day after losing 2%", "Use a better indicator"], 1, "It wasn’t a bad month. It was a bad afternoon with no brake.", "Today you fit your brakes, before you need them.")],
  recall: [
    q("Structure says a 9-pip stop. ATR is 15. What now?", ["Take it", "Find a stop further out, or skip it", "Double the size"], 1, "Nine pips is inside normal noise."),
    q("What decides your size?", ["How sure you are", "Your risk and your stop", "Yesterday’s result"], 1, "Nothing else belongs in the sum."),
    q("After a 50% fall you need…", ["50%", "75%", "100%"], 2, "You must double what’s left."),
  ],
  learn: [
    ["Four brakes", explain("brakes", "Your risk card", "A risk card is a short list of limits you write while you’re calm. It exists for the moments when you aren’t.", { table: [["Brake", "A common starting point", "What it stops"], ["Risk per trade", "0.25% to 1%", "One trade hurting too much"], ["Daily halt", "Stop after losing 2% in a day", "A bad afternoon"], ["Total stop", "Stop and review at 6% to 10% down", "A bad month turning into the end"], ["Open risk", "No more than 1% to 2% at once", "Several trades losing together"]], after: "Choose numbers you’d keep on your worst day, not your best one." })],
    ["The same bet, twice", explain("same", "Too many similar trades", ["If you buy EUR/USD and buy GBP/USD, you’ve bet against the dollar twice. When the dollar jumps, both lose together.", "So the rule isn’t only how much each trade risks. It’s how much you’d lose if they all went wrong at the same moment."], { after: "Simple version until week 12: only one open trade against the dollar and one with it, at most." })],
  ],
  practice: [
    ["Which brake?", cards("which", "Six bad ideas", "Which brake stops each one?", ["Risk per trade", "Daily halt", "Total stop", "Open risk"], [
      card("“This one is special. I’ll risk 5%.”", 0, "No trade is special enough."),
      card("“I’m down 2% today, but I can win it back before dinner.”", 1, "That sentence is why the daily halt exists."),
      card("Buying EUR/USD, GBP/USD and AUD/USD at the same time, 1% each.", 3, "That’s close to 3% against the dollar."),
      card("Down 9% this month and changing strategy every day.", 2, "Stop, review, then restart small."),
      card("“I’ll double the size until I win one.”", 0, "Every trade after the first breaks the limit."),
      card("Six trades in one afternoon, all losses.", 1, "The halt would have ended it at about the fourth."),
    ])],
    ["Count your real bets", drill("net", ["net_exposure"], "Think about each trade: does it want the dollar up or down?", 6)],
  ],
  challenge: ["Write it, then resist", write("card", "Your risk card", "Real numbers, please. You’ll be held to these for the rest of the course.", ["The most I’ll risk on one trade", "I stop for the day when", "I stop completely and review when", "The most I’ll have at risk at once", "What I’ll do in the hour after a halt"]), todo("tempt", "Now everyone else tempts you", ["One person holds their card. The others have three minutes to talk them into breaking it.", "Use everything: “it’s a sure thing”, “just this once”, “you already lost, so what’s the difference?”", "If they give in, they explain which rule went and why. Then swap."]), replay("halt", "Trade with the brakes on", ["Eight trades. This account stops you after a 2% loss in a day and at 6% in all. You’ll see what being stopped feels like."], { seed: 3232, trades: 8, dailyPct: 2, totalPct: 6 })],
  reveal: ["Did anyone get stopped?", results("results", "halt", ["Being halted isn’t failing. It’s the brake working."])],
  journal: ["Which argument nearly worked on you?"],
  tutor: ["a risk card: risk per trade, daily halt, total stop, and a limit on open risk because similar trades lose together.", "Read out your four limits, and say why each number.", "Which limit would you be most tempted to break?", "Why are two trades against the dollar really one bet?"],
});
