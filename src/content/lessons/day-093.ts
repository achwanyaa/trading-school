import { card, cards, explain, guess, lab, lesson, q, write } from "./build";

export const day093 = lesson(93, {
  open: ["The suit that fits one day", guess("open", "A tailor measures you exactly while you’re holding your breath. The suit is perfect. Then you breathe out. What happens?", ["It still fits", "It tears"], 1, "It was made for one moment, not for you.", "Tuning a strategy until it fits old prices perfectly is the same mistake.")],
  recall: [
    q("Stop and target are inside the same candle. An honest test counts…", ["the target", "the stop", "neither"], 1, "Assume the worse one."),
    q("Which modelling is closest to real life in MT5?", ["Open prices only", "Every tick based on real ticks"], 1, "It’s slower, and it’s worth it."),
    q("A test with no costs shows +5%. It’s…", ["a good start", "probably a loss in real life"], 1, "It depends on the number of trades, but don’t trust it."),
  ],
  learn: [
    ["Learning the noise", explain("noise", "Overfitting", ["Old prices contain a little pattern and a lot of accident. If you try enough settings, one of them will match the accidents perfectly.", "That’s overfitting. It looks like discovery. It’s really just memorising."], { table: [["Sign", "Why it’s worrying"], ["Odd settings, such as 17 and 143", "Why those? Because they fitted"], ["17 works, 16 and 18 lose", "A real effect doesn’t vanish next door"], ["Ten filters", "Each one removes a few old losers"], ["A nearly straight line up", "Real systems have ugly patches"]] })],
    ["Neighbours should agree", explain("near", "A simple health check", ["If a 20-candle setting works, then 18 and 22 should work nearly as well. A good area on the map is a hill, not a needle.", "And count your tries. If you tested 200 versions, the best one is lucky by design."])],
  ],
  practice: [
    ["Make it perfect", lab("tune", "Two minutes to tune", "Move the two averages until the past looks as good as you can get it. Don’t show the new data yet. Say your best number out loud.", "overfit", { show: 0 }), lab("reveal", "Now show it the future", "Put the same two settings in here, with new data showing. Don’t touch anything after that.", "overfit", { show: 1 }, "The prices were random, so there was nothing to find. If yours also did well on new data, that was luck. Try a neighbour.")],
    ["Hill or needle?", cards("hill", "Six sets of results", "Would you trust the middle setting?", ["Hill: healthier", "Needle: suspicious"], [
      card("Settings 18, 20, 22 made +0.09R, +0.10R, +0.08R.", 0, "The neighbours agree."),
      card("Settings 18, 20, 22 made −0.05R, +0.31R, −0.08R.", 1, "It only works at one exact point."),
      card("It works on EUR/USD in 2023 and nowhere else.", 1, "One place, one year."),
      card("Works a little on three pairs and in most years.", 0, "Small and wide beats big and narrow."),
      card("After adding “not on Tuesdays” the profit doubled.", 1, "Why Tuesdays? Because old Tuesdays happened to lose."),
      card("The best of 400 versions made +0.25R. The average version made −0.02R.", 1, "That’s what the luckiest of 400 looks like."),
    ])],
  ],
  challenge: ["Beat each other’s past", lab("race", "Best past wins, then the truth", ["Everyone tunes for three minutes. Write down your settings and your past result. The highest is “winning”.", "Then, one at a time, show the new data."], "overfit", { fast: 5, slow: 50 }), write("lesson", "What happened?", "Be honest.", ["My best result on the past, and what it did on new data", "What I’ll do differently with my own strategy"])],
  reveal: ["It died on contact with the future", explain("next", "Keep something back", ["There’s a simple protection: hide part of the data from yourself. Tomorrow you’ll learn how, and how easy it is to cheat without meaning to."])],
  journal: ["Have you ever tuned something until it looked right? What did you change most often?"],
  tutor: ["overfitting: tuning until the past looks perfect by memorising accidents; warning signs such as odd settings, needles instead of hills, many filters and many tries.", "What is overfitting, in your own words?", "What’s the difference between a hill and a needle?", "Why does it matter how many versions you tried?"],
});
