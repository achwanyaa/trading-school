import { card, cards, explain, guess, lesson, OWN_RULES, q, quiz, replay, results, write } from "./build";

export const day050 = lesson(50, {
  open: ["Two traders, same losses", guess("open", "Two people make the same mistake on Monday. One makes it again every week for a year. The other makes it three times and stops. What did the second one do?", ["Traded less", "Wrote it down, and read it back", "Found a better strategy"], 1, "Your memory protects you. It forgets the embarrassing parts first.", "A journal doesn’t forget. Today you build one that teaches.")],
  recall: [
    q("Your rulebook changes. What do you change with it?", ["Nothing", "The version number", "Your broker"], 1, "Then you know which trades belong to which rules."),
    q("How many rules should you change at once?", ["One", "Three", "All of them"], 0, "Otherwise you can’t tell what made the difference."),
    q("What makes a rulebook clear?", ["It’s long", "A stranger would take the same trades", "It uses trading words"], 1, "That’s what you tested when you swapped."),
  ],
  learn: [
    ["What to write", explain("tags", "Facts first, feelings second", "A good entry takes two minutes. If it takes ten, you’ll stop doing it by Thursday.", { table: [["Write down", "Example"], ["Setup tag", "asian-break"], ["Result in R", "−1.0R"], ["Rules kept?", "No: moved the stop"], ["Feeling before", "Bored"], ["One lesson", "I trade worse after lunch"]], after: "Use the same few tags every time, spelled the same way. Then you can count them." })],
    ["How far did it go?", explain("mfe", "The best and worst moments", ["For each trade, note two more numbers. How far it went your way at its best, and how far against you at its worst. Both in R.", "Traders call them MFE and MAE: maximum favourable and maximum adverse excursion."], { table: [["Pattern over many trades", "What it may be telling you"], ["Losers were often up 1R first", "Your target may be too far, or you need a way to protect profit"], ["Winners almost never went below −0.3R", "Your stop may be wider than it needs to be"], ["Winners often went 2R past your exit", "You may be leaving early"]], after: "“May be” matters. Look for the pattern over 50 trades, not five." })],
  ],
  practice: [
    ["Good entry or bad?", cards("entry", "Six journal lines", "Would this help you in three months?", ["Useful", "Useless"], [
      card("“Bad trade. Stupid.”", 1, "There’s nothing in it to learn from."),
      card("“asian-break, −1R, all rules kept, calm. Best point +0.4R.”", 0, "Short, factual and easy to count."),
      card("“Market was crazy today.”", 1, "How crazy? What did you do?"),
      card("“+2R but I entered early. Rule 3 broken.”", 0, "It won, and you still wrote down the mistake. That’s the hard part."),
      card("“I knew it would go up.”", 1, "No, you didn’t."),
      card("“No trade. Setup appeared at 2.8 pips spread.”", 0, "Staying out belongs in the journal too."),
    ]), quiz("read", "Read the numbers", [q("A trade lost 1R. At its best it was +1.6R. What do you write as its best point?", ["−1R", "+1.6R", "0"], 1, "The best point is how far it went your way before the end."), q("Out of 40 losers, 25 were up more than 1R first. What’s worth looking into?", ["Your entries", "Your exits", "Your broker"], 1, "They were right for a while. The way out needs a look."), q("When do you write it?", ["Straight after the trade", "At the weekend", "When it was interesting"], 0, "By the weekend you’ll remember a nicer story.")])],
  ],
  challenge: ["Log five trades properly", replay("five", "Five trades with a pen in your hand", ["After each trade, stop. Write the five facts and the best and worst points before you take the next one."], { seed: 5050, trades: 5, rules: OWN_RULES, minutes: 15 }), write("log", "Put them here", "One line for each trade. Tag, result in R, rules kept or not, feeling, best point.", ["Trade 1", "Trade 2", "Trade 3", "Trade 4", "Trade 5"])],
  reveal: ["It already knows", results("results", "five", ["Compare your notes with the app’s score. Did you miss a broken rule?", "Your journal has started to know your weakness. In a week you’ll ask it."])],
  journal: ["Which of the five facts will you be tempted to skip?"],
  tutor: ["a trading journal: a setup tag, result in R, rules kept, feeling and one lesson; plus the best and worst points of each trade (MFE and MAE) and what patterns in them may mean.", "What do you write after every trade?", "What could it mean if most of your losers were up 1R first?", "Why write down trades you didn’t take?"],
});
