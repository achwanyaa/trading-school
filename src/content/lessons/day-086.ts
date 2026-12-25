import { drill, explain, guess, lab, lesson, q, quiz, write } from "./build";

export const day086 = lesson(86, {
  open: ["How many flips?", guess("open", "A coin lands on heads 55% of the time instead of 50%. How many flips before you could be fairly sure it isn’t fair?", ["About 20", "About 100", "Nearly 400 or more"], 2, "Small edges hide for a long time. Most trading edges are about that small.", "Today you’ll get a feel for how long.")],
  recall: [
    q("Why are winners on social media misleading?", ["You don’t see those who lost", "They’re all lying"], 0, "That’s survivorship bias."),
    q("The luck line for 100 trades of 1R is about…", ["5R", "20R", "50R"], 1, "Twice the square root of 100."),
    q("Pure luck usually looks…", ["perfectly balanced", "like trends and crashes"], 1, "It tells stories that aren’t there."),
  ],
  learn: [
    ["Four times the trades, half the fog", explain("root", "Uncertainty shrinks slowly", ["After 25 trades, luck can easily push you 10R either way. After 100 trades, 20R. The luck grows, but only with the square root.", "A real edge grows with every trade. Sooner or later it gets ahead."], { table: [["Trades", "Luck can reach about", "A +0.1R edge has made", "A +0.3R edge has made"], ["25", "10R", "2.5R", "7.5R"], ["100", "20R", "10R", "30R"], ["400", "40R", "40R", "120R"], ["900", "60R", "90R", "270R"]], after: "With an edge of +0.1R you need about 400 trades before it’s as big as the luck. With +0.3R, about 45." })],
    ["Better trades, fewer needed", explain("fewer", "What to do about it", ["You can’t rush it by trading more junk. Junk trades have no edge, so they only add fog.", "You can keep the rules the same so every trade counts as evidence. Change the rules and the count goes back to zero."])],
  ],
  practice: [
    ["Which side of the line?", drill("line", ["luck_line"], "Square root, times two. Is the result past it?", 10)],
    ["Slide the count", lab("slide", "Watch the range close in", "Keep the win rate at 55%. Slide the trades from 10 to 1,000. When does the bottom of the range pass 50%?", "certainty", { win: 55, n: 10, reward: 1 }, "It takes nearly 400 trades. Now try 65%. Bigger edges show up much sooner."), quiz("count", "Quick check", [q("You double your trades from 100 to 200. The luck line goes up by…", ["100%", "about 41%", "nothing"], 1, "The square root of 2 is 1.41."), q("You change your stop rule after 80 trades. How many trades of evidence do you have for the new version?", ["80", "0", "40"], 1, "It’s a new system."), q("Which can be proven sooner?", ["A +0.05R edge", "A +0.4R edge"], 1, "It climbs out of the fog faster.")])],
  ],
  challenge: ["Guess, then check", guess("g1", "An honest system wins 50% and pays 1.2R, so it averages +0.1R. About how many trades until the edge is bigger than the usual luck?", ["40", "150", "450"], 2, "The luck line is about 2.2 × √n for this payoff, and the edge is 0.1 × n. They meet near 480."), guess("g2", "Your setup gives three trades a week. How long to collect 450?", ["3 months", "1 year", "Nearly 3 years"], 2, "150 weeks. That’s why people test on old data as well. It’s what next week is about."), lab("mine", "Yours", "Put in your own win rate and average win from week 6. How many trades until the bottom of the range beats break-even?", "certainty"), write("count-mine", "Write it down", "You’ll use it on Saturday.", ["My trades so far with this version of my rules", "Roughly how many I’d need"])],
  reveal: ["It isn’t one number", explain("next", "Your win rate is a range", ["You’ve been saying “my win rate is 45%”. Tomorrow you’ll say it properly."])],
  journal: ["Does it change how you feel about your last 20 trades?"],
  tutor: ["sample size: luck grows with the square root of trades (about 2√n R for 1R trades) while an edge grows with every trade; small edges need hundreds of trades; changing the rules restarts the count.", "Why does it take so many trades?", "Why can’t you speed it up by trading more often?", "What happens to your evidence when you change a rule?"],
});
