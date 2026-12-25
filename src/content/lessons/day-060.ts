import { explain, guess, lab, lesson, q, quiz, write } from "./build";

export const day060 = lesson(60, {
  open: ["Bigger or smaller?", guess("open", "You must make 8% before you lose 10%. You have a small edge. How much should you risk on each trade to have the best chance?", ["As little as possible", "Somewhere in the middle", "As much as possible"], 1, "Very small risk can take months, and big risk hits the daily limit. The best is usually on the small side of the middle.", "But without an edge, no risk level saves you.")],
  recall: [
    q("Your open trade dips to the daily limit, then wins. The limit is on equity. What happened?", ["You passed the day", "The challenge ended at the dip"], 1, "Equity counts open trades."),
    q("What does a trailing drawdown do when you win?", ["Moves the limit up behind you", "Nothing", "Gives you more room"], 0, "It follows your highest balance."),
    q("Where do you check a firm’s rules?", ["A video", "The firm’s own rules page, today", "A friend"], 1, "Rules change without much notice."),
  ],
  learn: [
    ["The chance of passing", explain("chance", "Two walls, one door", ["Think of a corridor. The target is the door at one end. The loss limits are walls at the other. Each trade is a step, partly random.", "Big steps get you to the door faster, and to the walls faster. An edge tilts the floor slightly towards the door."])],
    ["What a pass really costs", explain("cost", "Count the failed tries", ["If your chance is 25% and the fee is $80, then on average you’ll pay for four attempts: $320.", "And that’s one phase. If there are two, multiply the chances. 40% × 60% is 24%."], { table: [["Chance of passing", "Average number of tries", "With an $80 fee"], ["50%", "2", "$160"], ["25%", "4", "$320"], ["10%", "10", "$800"]], after: "Some firms refund the fee with your first payout. Check, and don’t count on it." })],
  ],
  practice: [
    ["Move the walls", lab("prop", "Your chances", "Start with 45% wins at 1.5R. Slide only the risk. Where’s the top of the curve?", "prop", { risk: 1, win: 45, reward: 1.5 }, "Now set the win rate to 40%, so there’s no edge. Look what happens to the whole curve.")],
    ["Use your own numbers", lab("mine", "Be honest", "Put in your real win rate and average win from week 6, and the fee from yesterday’s firm.", "prop"), quiz("sums", "Quick check", [q("Phase one: 40%. Phase two: 50%. What’s the chance of passing both?", ["90%", "45%", "20%"], 2, "0.4 × 0.5."), q("A 20% chance of passing and a $100 fee. What’s the average cost of one pass?", ["$100", "$200", "$500"], 2, "Five tries on average."), q("Your system has no edge. What’s the best risk?", ["1%", "0.5%", "Don’t pay the fee"], 2, "There’s nothing to make bigger.")])],
  ],
  challenge: ["Find the best risk", lab("best", "Three questions", ["Which risk gives you the best chance, using your own numbers?", "How many fees would that be, on average?", "Is that money you could lose without noticing? If not, stop there."], "prop"), write("plan", "Your answer", "You’ll use this tomorrow.", ["The risk I’d use, and my chance of passing"])],
  reveal: ["Friday has real limits", explain("next", "In here, it’s free", ["Tomorrow you take on a challenge with real limits and no fee. Use the risk you just wrote down."])],
  journal: ["Would you pay for a challenge today, with your numbers? Why, or why not?"],
  tutor: ["prop maths: chance of passing depends on edge and risk, the best risk is in the middle, phases multiply, and the average cost is the fee divided by the chance of passing.", "Why isn’t the smallest risk always best here?", "How do you work out what a pass really costs?", "What should someone with no edge do?"],
});
