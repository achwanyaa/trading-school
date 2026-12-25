import { lesson, lookBack, q, quiz, todo, write } from "./build";

export const day076 = lesson(76, {
  recall: [
    q("The gap is 4.5% and your broker pays you 2.8%. Where’s the rest?", ["The broker keeps it", "Tax", "It’s a mistake"], 0, "They take a slice on both sides."),
    q("CPI forecast 3.0%, actual 2.7%. EUR/USD tends to…", ["rise", "fall"], 0, "A weaker dollar lifts it."),
    q("Which is a no-trade window?", ["30 minutes each side of US CPI", "All of Tuesday"], 0, "If that’s what your rulebook says."),
    q("What does “priced in” mean?", ["Traders have already acted on it", "The broker sets the price"], 0, "So it doesn’t move the market again."),
  ],
  practice: [["Score last week", lookBack("last", "Your first outlook", "Read it exactly as written. No explaining what you really meant.", "d69-outlook"), write("score", "Mark it honestly", "Open the chart of your pair for the past week.", ["Direction: right, wrong or unclear", "Did the driver matter?", "Was my “wrong” price touched?"])]],
  challenge: ["Outlook 2", write("outlook", "Five lines again, with one change", "Change one thing about how you do it. Say what you changed.", ["Pair and direction for next week", "What’s driving it, including rates and mood", "The event that matters most, and when in Nairobi", "The price that would prove me wrong", "How sure I am, out of 100", "The one thing I did differently this time"])],
  reveal: ["Defend it for one minute", todo("defend", "One minute each", ["Read yours out. The others look for a line that can’t be proven wrong.", "Compare how sure you were last week with whether you were right. One week proves nothing. Keep counting."]), quiz("wrap", "Week 11 in four questions", [
    q("What’s the biggest cost of trading at the moment of a release?", ["Commission", "Spread and slippage"], 1, "They can be ten times normal."),
    q("You earn positive swap. What risk are you taking?", ["That the price moves against you by more", "None"], 0, "And it can do that very fast."),
    q("Where does the COT report come from?", ["Your broker", "The CFTC, a US regulator"], 1, "Published weekly."),
    q("Your outlook says up, but your setup says sell. What do you do?", ["Follow whichever feels right", "Follow your rulebook, which should already say"], 1, "If it doesn’t say, that’s a missing rule."),
  ])],
  journal: ["What did you learn from being right or wrong last week?"],
  tutor: ["scoring an outlook honestly and writing a better second one, changing one thing. Never give your own forecast.", "What was wrong with your first outlook?", "What did you change, and why?", "How would you know if you’re getting better at this?"],
});
