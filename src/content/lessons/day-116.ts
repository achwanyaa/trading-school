import { explain, guess, lesson, lookBack, q, quiz, todo, write } from "./build";

export const day116 = lesson(116, {
  open: ["No favours", guess("open", "You’ve got a second idea, and you really love it. How should you test it?", ["More gently, it’s new", "Exactly like the first one"], 1, "The more you love an idea, the more it needs the same treatment.", "Most ideas fail. That’s normal, and it’s cheap to find out here.")],
  recall: [
    q("Costs up by half turn +0.02R into −0.02R. That’s…", ["strong", "fragile"], 1, "It lives on perfect conditions."),
    q("Which edge goes at the top of your rulebook?", ["The best result", "What survived the attacks"], 1, "The honest one."),
    q("Trying ten ideas and keeping the best means…", ["the best is partly luck", "you’re ten times surer"], 0, "Count your tries."),
  ],
  learn: [
    ["Any idea becomes five sentences", explain("five", "Before any code", ["Where the idea comes from, and why it should work. If you can’t say who’s on the losing side, be suspicious.", "When it enters. Where the stop goes. When it gets out. And when it stays away."], { after: "Someone in this group has an idea called BEEP. It gets no special treatment, and neither does its owner. If you don’t have a second idea, use one of the five systems from week 5 that you didn’t choose." })],
    ["Every idea costs you something", explain("cost", "The more you test, the harder the pass mark", ["With one idea, a result that luck gives one time in 20 is interesting. With 20 ideas, you’d expect luck to give you one like that.", "So write down every idea you test, including the dead ones. Your list of failures is what makes a success believable."])],
  ],
  practice: [
    ["Turn it into rules", write("idea", "The second idea", "Do it together. If anyone asks “what do you mean by that?”, rewrite the line.", ["Why should it work, and who’s losing?", "Entry", "Stop and size", "Exit", "When not to trade it"]), quiz("who", "Quick check", [q("“It works because the chart looks strong.” What’s missing?", ["A colour", "A reason, and a rule a machine could follow"], 1, "Strong isn’t a number."), q("The owner of the idea should run the test…", ["alone", "with someone who doesn’t care if it works"], 1, "Love makes people miss bugs."), q("You’ve tested 12 ideas and one passed. You should tell people…", ["“one passed”", "“one of twelve passed”"], 1, "It’s a different claim.")])],
    ["Same marks, same split", lookBack("marks", "The pass marks from Monday", "Use the same ones. No easier marks for the new idea.", "d113-marks"), todo("run", "Run it", ["Building years first. Check five trades by hand.", "If it fails there, stop. It’s dead, and that’s fine.", "If it passes, run it once on the unseen years. Then all three attacks."])],
  ],
  challenge: ["The verdict on the idea", write("verdict", "Pass, or put it down", "The person who owns the idea writes last.", ["What the building years said", "What the unseen years and attacks said, if it got that far", "Verdict: pass, dead, or not enough trades", "How many ideas we’ve now tested in total"])],
  reveal: ["Court is in session", explain("next", "Tomorrow’s trial", ["Choose the one strategy you’ll defend tomorrow. Bring its trade table, its attacks and its marks. Your partner will be trying to prove it was luck."])],
  journal: ["Was it harder to be fair to an idea you liked?"],
  tutor: ["testing a second idea by the same marks as the first, turning an idea into five clear rules, saying why it should work and who loses, and counting every idea tested.", "Why should this idea work, and who’s losing?", "Why does the number of ideas you’ve tested matter?", "How do you test an idea you love?"],
});
