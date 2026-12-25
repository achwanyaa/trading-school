import { card, cards, explain, lesson, q, todo, write } from "./build";

export const day166 = lesson(166, {
  open: ["Pitch night", explain("rules", "Two minutes, then the wolves", ["Each of you pitches one idea from a paper. Two minutes, no notes. Then the AI attacks for three minutes. With no AI key, the others attack.", "Points from the others: 0 to 3 for clear, 0 to 3 for honest, 0 to 3 for answers under fire. Honest counts double."])],
  recall: [
    q("MT5’s optimiser with two settings of 20 values each makes how many tries?", ["40", "400"], 1, "20 × 20."),
    q("What should every backtest report say?", ["How many versions were tried", "The author’s degree"], 0, "Without it, you can’t judge the rest."),
    q("What do you say first about a good result?", ["The catch", "The profit"], 0, "Then people trust the rest."),
  ],
  practice: [["Get your idea", todo("prepare", "Ten minutes", ["Choose: momentum, carry and its crashes, or another paper you find. Try searching for “currency value”, “trend following centuries” or “intraday momentum”.", "Write four lines: the question, the finding with its size, the catch, and what you’d test next.", "Find the weakest point yourself, before anyone else does."])]],
  challenge: ["Pitch and defend", write("pitch", "Your pitch", "Four lines. You’ll speak without them.", ["The question, as a hook", "What they found, and how big it is", "The catch", "What I’d test, and what would make me drop it"]), todo("attack", "The attack", ["Paste your pitch into the tutor and write: “Attack this idea. One hard question at a time, about data, costs, number of tries and what happened after it was published. Don’t say what the market will do.”", "Answer out loud. The others score.", "If you don’t know, say “I don’t know, and this is how I’d find out”. That’s worth full marks."]), cards("story", "Good idea or good story?", "While the scores are being counted: six pitches.", ["Worth testing", "Just a story"], [
    card("“Many funds must rebalance on the last day of the month, and they can’t wait. Here’s how we’d measure it.”", 0, "There’s a reason, someone who must trade, and a test."),
    card("“Markets breathe in ratios found in seashells.”", 1, "Lovely. Who’s on the losing side, and why?"),
    card("“It returned 40% in 2020. I haven’t looked at other years.”", 1, "Come back when you have."),
    card("“Two studies on different data found the same small effect. It’s weaker now, but maybe still there after costs.”", 0, "Modest, and checkable."),
    card("“The banks don’t want you to know this.”", 1, "If it’s in a PDF for $49, they know."),
    card("“It loses in most months, but the paper explains exactly when and why.”", 0, "Honest about the pain. Test it."),
  ])],
  reveal: ["Good idea, or good story?", explain("who", "Add up the points", ["Did the most exciting pitch win, or the most honest one? Which question from the AI hurt the most?", "Write down the one idea that you’d really test after the course."])],
  journal: ["What did you say that you couldn’t back up?"],
  tutor: ["Attack ideas taken from papers with one hard question at a time: data, costs, number of tries, what happened after publication. Be fair, and praise “I don’t know, but I’d find out like this”. Never predict markets.", "What’s the weakest point of your idea?", "Who’s losing on the other side, and why?", "What would make you drop it?"],
});
