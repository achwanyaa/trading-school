import { card, cards, drill, explain, guess, lab, lesson, q, todo, write } from "./build";

export const day087 = lesson(87, {
  open: ["The weather says 60%", guess("open", "Someone won 12 of 20 trades. What’s their true win rate?", ["60%", "Somewhere between about 39% and 78%", "Impossible to say anything"], 1, "60% is what happened. The true rate is hidden, and 20 trades only narrow it down to a wide range.", "Today, you’ll learn to say the range.")],
  recall: [
    q("Luck grows with…", ["the number of trades", "the square root of the number of trades"], 1, "Four times the trades, twice the luck."),
    q("225 trades of 1R each way. The luck line is about…", ["15R", "30R", "225R"], 1, "√225 is 15, times 2."),
    q("You changed your entry rule yesterday. Your evidence is…", ["everything so far", "starting again"], 1, "Different rules, different system."),
  ],
  learn: [
    ["What a range says", explain("range", "Sure enough to act", ["A 95% range works like this: if a hundred traders each worked out their own, about 95 of the ranges would contain the true number.", "It isn’t a promise about yours. It’s the most honest thing you can say with the trades you have."], { table: [["Won", "Out of", "What happened", "True rate is probably"], ["12", "20", "60%", "39% to 78%"], ["60", "100", "60%", "50% to 69%"], ["240", "400", "60%", "55% to 65%"], ["600", "1,000", "60%", "57% to 63%"]] })],
    ["Compare it with break-even", explain("even", "The only question that matters", ["Work out the win rate you need to break even, costs included. Then see where it sits.", "Below the whole range: you probably have an edge. Above it: you probably lose. Inside it: you don’t know yet."], { after: "“I don’t know yet” is where most honest traders are for most of their first year." })],
  ],
  practice: [
    ["Edge, no edge, or don’t know?", cards("verdict", "Eight traders", "You get the range and the break-even point. Give the verdict.", ["Edge", "No edge", "Can’t tell yet"], [
      card("Range 39% to 78%. Break-even 50%.", 2, "50% is inside."),
      card("Range 55% to 65%. Break-even 50%.", 0, "The whole range is above."),
      card("Range 30% to 38%. Break-even 40%.", 1, "Even the best guess isn’t enough."),
      card("Range 36% to 44%. Break-even 33%.", 0, "Low win rate, but still above what’s needed."),
      card("Range 48% to 70%. Break-even 52%.", 2, "It’s leaning the right way, but not there yet."),
      card("Range 71% to 79%. Break-even 83%.", 1, "A high win rate that still loses."),
      card("Range 22% to 61%. Break-even 40%.", 2, "Very few trades here."),
      card("Range 41% to 47%. Break-even 40%.", 0, "Just above, but the whole range is."),
    ])],
    ["Find the break-even", drill("even-drill", ["breakeven", "need_win"], "You need this number before the range means anything.", 10)],
  ],
  challenge: ["You explain, the AI calculates", todo("ask", "Get the AI to build your range", ["Open the tutor. Give it your wins and your total, for one version of your rules.", "Ask for the 95% range for the win rate, using the Wilson method.", "Check it against the lab below. If they differ by more than a point, one of them has it wrong. Find out which."]), lab("check", "Check it here", "Same numbers. Same range?", "certainty"), write("say", "Now explain it back", "In your own words, to someone who has never heard of statistics.", ["My win rate is probably between", "What that means, in plain words", "My break-even point, and where it sits"])],
  reveal: ["Now point it at yourself", explain("next", "Tomorrow", ["You’ve judged eight strangers. Tomorrow you’ll judge your own journal by the same rules."])],
  journal: ["What was it like to say “I don’t know yet” about your own trading?"],
  tutor: ["a 95% range for a win rate (Wilson), how it narrows with more trades, and comparing it with the break-even win rate: above, below or can’t tell.", "What does a 95% range mean?", "What does it mean if break-even is inside the range?", "Why isn’t 60% wins just 60%?"],
});
