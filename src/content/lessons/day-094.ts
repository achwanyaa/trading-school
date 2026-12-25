import { card, cards, drill, explain, guess, lesson, q, quiz, todo, write } from "./build";

export const day094 = lesson(94, {
  open: ["The practice exam", guess("open", "A teacher gives you the exact exam paper to practise with. You get 100%. What have you learned about yourself?", ["You know the subject", "You know that paper"], 1, "To find out what you really know, you need questions you haven’t seen.", "Your strategy needs the same.")],
  recall: [
    q("The best of 300 tested versions is…", ["the one to trade", "probably partly luck"], 1, "The more you try, the luckier the best one looks."),
    q("Setting 20 wins but 19 and 21 lose. That’s a…", ["hill", "needle"], 1, "Real effects have neighbours."),
    q("Adding a filter that removes old losers usually…", ["finds the truth", "fits the past better and the future worse"], 1, "Unless there was a reason before you looked."),
  ],
  learn: [
    ["Lock some away", explain("lock", "Building data and unseen data", ["Before you test anything, split your history. Build on the first part, perhaps two thirds. Lock the last third away.", "When you’re finished, and only then, test on the locked part. Once."], { table: [["Part", "Example", "What you may do"], ["Building", "2019 to 2023", "Try ideas, change rules, make mistakes"], ["Unseen", "2024 to 2026", "Look once, at the end"]], after: "If you look, change something and look again, it’s no longer unseen. That’s the most common way to cheat yourself." })],
    ["Walk forward", explain("walk", "Like living through it", ["A walk-forward test repeats the split many times. Build on 2019 to 2021, test on 2022. Then build on 2020 to 2022, test on 2023. And so on.", "Only the test years count. It copies real life, where you always decide with the past and get judged by the future."], { after: "It also shows whether it works in most years, or lived off a single good one." })],
  ],
  practice: [
    ["Fair or cheating?", cards("fair", "Eight things people do", "Is the unseen data still unseen?", ["Still fair", "Spoiled"], [
      card("Split first, build on the early part, test once on the late part.", 0, "That’s the whole idea."),
      card("Tested on the late part, it lost, changed the stop, tested again.", 1, "Now you’re tuning to it."),
      card("Chose the pair because it trended well over all the years.", 1, "You used the late years to choose."),
      card("Used the early part to test 50 versions, then took one to the late part.", 0, "Fine, if you say it was 50."),
      card("Took five versions to the late part and kept the best.", 1, "The late part did the choosing."),
      card("Mixed days from all years at random into two piles.", 1, "Neighbouring days leak into each other. Split by time."),
      card("Had a friend keep the late data and run it for you, once.", 0, "A lock with someone else’s key."),
      card("Read a news story about what happened in the late years, then chose the rules.", 1, "You peeked with your eyes rather than your computer."),
    ])],
    ["How would you split it?", quiz("split-q", "Quick check", [q("You have 2020 to 2026. Which split is best?", ["Build on 2020 to 2024, test on 2025 to 2026", "Build on 2025 to 2026, test on 2020 to 2024", "Build on everything"], 0, "Build on the past, test on what came after."), q("How many times may you use the unseen part?", ["Once", "Until it passes"], 0, "After that it’s building data."), q("Walk-forward is useful because…", ["it’s quicker", "it judges many different years, always on data that came later"], 1, "It’s closer to real life.")]), drill("sums", ["expectancy", "profit_factor"], "Keep these sharp for tomorrow.", 6)],
  ],
  challenge: ["Defend your split", write("split", "Your split", "This is for your own strategy, which you test tomorrow.", ["The years and prices I have", "Building part, and unseen part", "Why I split it there", "Who holds me to it"]), todo("defend", "Defend it", ["Your partner attacks: “Have you already seen those years on a chart?”, “Why there?”, “What if one year was strange?”", "You may change the split today. After today, you can’t."])],
  reveal: ["Your own strategy is next", explain("next", "Guess before you look", ["Tomorrow you’ll run it. Tonight, guess the result and write it down. People remember being right. A written guess remembers better."])],
  journal: ["My guess for tomorrow: average trade in R, win rate and worst fall"],
  tutor: ["splitting data by time into building and unseen parts, using the unseen part once, how it gets spoiled, and walk-forward testing.", "Why look only once?", "Name one way to spoil unseen data without noticing.", "How does walk-forward copy real life?"],
});
