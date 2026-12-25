import { checklist, lesson, lookBack, q, quiz, todo, write } from "./build";

export const day167 = lesson(167, {
  recall: [
    q("What makes a story into something testable?", ["A reason, a rule and a way to be wrong", "A confident speaker"], 0, "Otherwise it’s only a story."),
    q("With 200 worthless versions of 100 trades, the best shows about…", ["+5R", "+27R"], 1, "Nothing can look very good."),
    q("You’re 1% short of the target with two weeks left. Your risk goes…", ["up", "nowhere"], 1, "Two weeks is plenty."),
    q("“Significant” in a paper means…", ["large", "hard to explain by luck"], 1, "It says nothing about size."),
  ],
  practice: [["Collect week 2", lookBack("one", "Week 1", "What did you say you’d change?", "d160-week"), todo("collect", "The same numbers again", ["Balance, equity low for each day, every trade and every rule.", "For your bots: were there any restarts, refusals or unexplained trades?"])]],
  challenge: ["Were any rules bent?", write("week", "Week 2", "Exact numbers.", ["Profit or loss so far, and how far to the target", "Worst day on equity, against the daily limit", "Deepest fall, against the total limit", "Trades taken, and rules broken"]), checklist("bent", "The quiet kind of cheating", "Tick what’s true. An empty box isn’t a failure. Hiding it is.", ["My risk was the same after wins and after losses", "I took no trade because of the target or the date", "I skipped no valid setup out of fear", "I moved no stop away from the price", "I changed nothing in a bot, except faults", "I told my partner about everything above that isn’t ticked"])],
  reveal: ["Show your partner", todo("show", "Trade by trade", ["Your partner picks the three trades with the largest size and the three made latest at night. Explain them.", "Bent a rule? Write down what you were feeling. It’s going to come back in week 4."]), quiz("wrap", "Week 24 in four questions", [
    q("Best order for reading a paper?", ["Abstract, end, pictures, middle", "Page 1 to page 40"], 0, "Stop when it stops being useful."),
    q("The smoother the line, the…", ["safer it is", "more you should ask what hasn’t happened yet"], 1, "Remember the steamroller."),
    q("You count your tries because…", ["it changes what the best result means", "it’s neat"], 0, "The bar goes up."),
    q("The target pulls you to…", ["trade more, and bigger", "trade better"], 0, "Notice it, and don’t follow."),
  ])],
  journal: ["Where did the target pull on you this week?"],
  tutor: ["week 2 of the prop rehearsal: checking limits on equity, and spotting quietly bent rules such as bigger risk, chasing the target or skipped setups.", "Which rule came closest to bending?", "What does a target do to people?", "How close were you to a limit?"],
});
