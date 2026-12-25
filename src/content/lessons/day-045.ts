import { guess, card, cards, explain, lab, lesson, q, replay, results, write } from "./build";

export const day045 = lesson(45, {
  open: ["In, and then what?", guess("open", "You’re up 1.5R. Your partner says take it. Your chart says hold. You feel sick. What decides?", ["Whoever is most confident", "The rule you wrote before you got in", "Flip a coin"], 1, "Once money is moving, nobody thinks clearly. So the decision has to be made earlier.", "Today you write the other half of your rulebook: how you leave, and when you don’t go in at all.")],
  recall: [
    q("How many conditions are usually enough?", ["One", "Three to five", "Twelve or more"], 1, "Too few is noise and too many fits only the past."),
    q("“Near support” becomes a rule when you…", ["say it louder", "give it a number of pips", "draw it thicker"], 1, "Numbers can be checked."),
    q("What does a cancel rule do?", ["Closes a losing trade", "Says when the idea is no longer valid", "Refunds the spread"], 1, "Old ideas shouldn’t be traded late."),
  ],
  learn: [
    ["Four ways out", explain("exits", "Choose before you’re in", "Every exit trades something for something else.", { table: [["Exit", "Good at", "The price you pay"], ["Fixed target, such as 2R", "Simple, easy to test", "Misses the big ones"], ["Next level", "Fits the chart", "Every trade pays a different amount"], ["Trailing stop", "Catches long runs", "Gives back profit and gets shaken out"], ["Time limit", "Frees you from dead trades", "Sometimes leaves just before it goes"]], after: "You can only test an exit if it’s the same every time. “I’ll see how it goes” can’t be tested." })],
    ["When not to trade", explain("notrade", "Your no-trade list", ["This is a short list that beats any setup. Spread too wide. Big news within 30 minutes. Already at the daily halt. Outside your hours. Tired, angry or in a hurry.", "Staying out costs nothing. Most days, it’s the correct trade."], { after: "In this course, staying out when your rules say so scores the same as a perfect trade." })],
  ],
  practice: [
    ["Same entry, two exits", lab("a", "Exit A: a quick 1R", "Imagine your setup reaches 1R 55% of the time. What’s the average trade?", "edge", { win: 55, reward: 1 }), lab("b", "Exit B: wait for 2.5R", "The same entry reaches 2.5R 33% of the time. Now what?", "edge", { win: 33, reward: 2.5 }, "Both make money on paper. A feels nicer. B makes more. Costs hurt A more, because every trade pays them for a smaller win.")],
    ["Trade or no trade?", cards("list", "Eight moments", "Your setup is there in every one. What do you do?", ["Take it", "Stay out"], [
      card("Spread 0.9 pips, inside your hours, no news.", 0, "Everything’s in order."),
      card("US jobs data in 12 minutes.", 1, "Spreads widen and stops slip."),
      card("You’ve lost 2% today and your halt is 2%.", 1, "You’re done for the day."),
      card("You slept three hours.", 1, "If it’s on your list, it counts."),
      card("Your last three trades lost, and you’ve kept every rule.", 0, "Losses in a row aren’t a reason. Your halt decides."),
      card("Spread 3.2 pips. Your limit is 1.5.", 1, "That’s a rule, not a suggestion."),
      card("It’s 20 minutes after your session ended, but it’s a beauty.", 1, "Outside your hours is outside your test."),
      card("You made 3% this morning and feel great.", 0, "Take it at the normal size. Feeling great is when sizes grow."),
    ]), write("out", "Your exits and your no-trade list", "Finish the rulebook.", ["My stop goes", "My target or trailing rule", "My time limit", "I don’t trade when"])],
  ],
  challenge: ["Two exits, twenty trades", replay("near", "First, a close target", ["Ten trades. Every target is the same distance as the stop, so 1R."], { seed: 4545, trades: 10, same: true }), replay("far", "Then a far one", ["Same chart, same entries if you can. Now every target is 2.5 times the stop."], { seed: 4545, trades: 10, same: true })],
  reveal: ["Which suited the chart, and which suited you?", results("results", "far", ["Compare the two runs in R. Then say which one was harder to sit through.", "Ten trades don’t tell you which is better. You’ll test that properly later. Today was about how it feels."])],
  journal: ["Which exit will you use, and what will tempt you to break it?"],
  tutor: ["exits (fixed target, next level, trailing stop, time limit) and a no-trade list; choose exits before entry; staying out when the rules say so is a correct decision.", "Which exit did you choose, and what does it cost you?", "Read out your no-trade list.", "Why must the exit be the same every time?"],
});
