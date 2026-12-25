import { explain, lab, lesson, lookBack, q, quiz, todo, write } from "./build";

export const day102 = lesson(102, {
  open: ["Two numbers", explain("open", "Fast enough, and still here", ["Today you’ll write down two numbers: how much you risk, and how far you’re willing to fall.", "Everyone guess both now, before the sums. Then see how close you were."])],
  recall: [
    q("Win 40%, wins pay 2R. Full Kelly?", ["0%", "10%", "20%"], 1, "0.4 − 0.6 ÷ 2."),
    q("Your Kelly sum comes out negative. You should…", ["bet the other way", "not trade it"], 1, "No edge, no bet."),
    q("Betting double Kelly gives you…", ["double growth", "no growth and all the pain"], 1, "Past the top it only goes down."),
  ],
  learn: [
    ["Start from the fall", explain("fall", "Work backwards", ["Begin with the fall you’d accept. Say 15%. Monday’s shuffle said your 95th worst fall is 24% at 1% risk.", "Falls grow roughly in step with risk while they’re small. So 15 ÷ 24 × 1% is about 0.6%. That’s your risk."], { table: [["My 95th worst fall at 1%", "Fall I accept", "My risk"], ["24%", "15%", "0.6%"], ["12%", "10%", "0.8%"], ["30%", "10%", "0.3%"]] })],
    ["When to change it", explain("change", "Up slowly, down quickly", ["Write now when you’d raise it. For example: after 100 more clean trades, with the range still above break-even, by a quarter.", "And when you’d cut it: at half of your accepted fall, cut risk in half. Don’t wait for the full fall."], { after: "Never raise it because of a good week, and never to get back what you lost." })],
  ],
  practice: [
    ["Gather your numbers", lookBack("path", "Your worst path", "From Monday.", "d99-path"), lookBack("verdict", "Your verdict", "Edge, no edge or not enough trades?", "d88-verdict"), lookBack("card", "Your first risk card", "Written in February. Still right?", "d32-card")],
    ["Try the number", lab("try", "Live with it", "Put in your win rate, average win and the risk you’re thinking of. Look at the ugliest fall. Lower the risk until you can honestly live with it.", "futures"), quiz("when", "Raise, keep or cut?", [q("Five wins in a row.", ["Raise", "Keep", "Cut"], 1, "Five trades say nothing."), q("You’re at half of the fall you accept.", ["Raise", "Keep", "Cut"], 2, "That’s what your plan says."), q("100 more clean trades, range above break-even.", ["Raise a little", "Double it", "Cut"], 0, "Slowly, as you wrote.")])],
  ],
  challenge: ["Your growth plan", write("plan", "In writing", "If you don’t have an edge yet, the right number is demo only. Write that.", ["Risk per trade, and how I worked it out", "The fall I accept, and what I do when I reach half of it", "When I may raise it, and by how much", "What would make me stop completely"]), todo("sign", "Swap and sign", ["Read someone else’s plan. Would you be worried for them? Say so.", "Sign each other’s on paper and take a photo. They’re now the person who’s allowed to remind you."])],
  reveal: ["The fastest often crash", explain("next", "Friday’s race", ["Tomorrow you’ll set a risk once and watch 200 trades go by. Will you use the number you’ve just written?"])],
  journal: ["How far was your first guess from the number you ended up with?"],
  tutor: ["choosing risk from an accepted drawdown and your own worst path, cutting at half of it, raising slowly after 100 clean trades; without an edge, stay on demo.", "How did you get your risk number?", "When will you cut it?", "Who’s allowed to remind you, and what will they say?"],
});
