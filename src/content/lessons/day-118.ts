import { exam, explain, lesson, lookBack, q, write } from "./build";

export const day118 = lesson(118, {
  recall: [
    q("Real money starts when…", ["it’s week 18", "Test 4 is passed"], 1, "Dates move. Tests don’t."),
    q("“Not enough trades” means…", ["guilty", "keep collecting on demo"], 1, "Same rules, same size."),
  ],
  challenge: ["Test 4", exam("test", "Stage 4 test", ["The questions cover weeks 13 to 17. On your own, no notes.", "This part checks that you understand it. Whether your strategy passes comes right after, and that’s about evidence."], 85, 118), lookBack("ruling", "Yesterday’s ruling", "Does it agree with what you’re about to write?", "d117-ruling"), write("evidence", "Does your strategy pass?", "One answer each, with a number. All three have to be yes.", ["At least 100 clean trades of one version of my rules, on data it wasn’t built on? How many?", "Positive after spread, commission and slippage? By how much?", "Who checked my trade table, and do they agree?"]), write("decide", "Cent account, or fix and test again", "If you couldn’t say yes to all three, the answer is demo. That isn’t failing. Most people should be on demo for longer than this.", ["My decision", "The evidence it rests on", "If demo: what I’m fixing, and when I test again", "If cent: the most I’m prepared to lose completely"])],
  reveal: ["Each at your own pace", explain("pace", "You don’t have to match", ["One of you may go to a cent account while another stays on demo. Every lesson from here works on either. Nobody is behind.", "If you’re going live: the amount should be money you could lose tomorrow without telling anyone. Never rent, never school fees, never borrowed."])],
  journal: ["How do you feel about your decision? Who’d be worried about it, and are they right?"],
  tutor: ["everything in stage 4, for anyone who wants to go over a question they missed, and why staying on demo is a sound decision.", "What evidence does your decision rest on?", "Why don’t you all have to make the same choice?", "How much could you lose without it mattering?"],
});
