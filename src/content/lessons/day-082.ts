import { checklist, explain, lesson, q, todo, write } from "./build";

export const day082 = lesson(82, {
  open: ["The macro desk", explain("rules", "One page, one voice", ["Together you’ll build a one-page outlook, then defend it to an AI judge who only asks hard questions. With no AI key, one of you plays the judge.", "To pass, every person must answer at least one question without help."])],
  recall: [
    q("Buy EUR/USD and buy EUR/JPY. Which currency are you betting on twice?", ["The dollar", "The euro", "The yen"], 1, "Long euro in both."),
    q("The Fed holds rates, as expected, but sounds softer. The dollar tends to…", ["rise", "fall"], 1, "The words were the surprise."),
    q("Real rates fall and the dollar weakens. Gold tends to…", ["rise", "fall"], 0, "Two of its drivers agree."),
    q("What happens to links between markets in a panic?", ["They often get stronger", "They disappear"], 0, "People sell everything at once."),
  ],
  challenge: ["Build it, then defend it", todo("divide", "Split the work (25 minutes)", ["One takes interest rates: what the two banks last said and what’s expected next.", "One takes mood and positions: risk-on or risk-off, the COT report, what gold and the dollar are doing.", "One takes the calendar and the chart: big releases next week, the trend and the zones.", "If there are only two of you, share the third one."]), write("page", "The page", "Write it together. Each of you saves it in your own profile.", ["Pair, direction and why, in two sentences", "Three facts that support it, with where we found them", "The strongest argument against it", "What would prove us wrong: a price and an event", "How sure we are, out of 100", "How we’d cap the risk if we traded it"]), todo("judge", "Face the judge (20 minutes)", ["Open the AI tutor. Paste your page and write: “Ask us one hard question at a time. Don’t tell us what you think will happen.”", "Take turns answering. Nobody may help until the person says “pass”.", "It’ll ask what would prove you wrong. Have a number ready.", "If a fact on your page turns out to be unsupported, cross it out."]), checklist("pass", "Did you pass?", "Be strict.", ["Everyone answered at least one question alone", "Every fact has a source and a date", "The page says what would prove it wrong", "Nobody said “definitely”"])],
  reveal: ["Which question hurt?", explain("hurt", "The one you couldn’t answer", ["That’s what to read about tonight. Tomorrow is Test 3, and it’s about your own three outlooks."])],
  journal: ["Which question did you answer worst, and what’s the better answer?"],
  tutor: ["everything in stage 3. Act as a fair, tough judge: ask one hard question at a time about their outlook, such as what would prove it wrong and where a fact came from. Never say which way a market will go.", "What would prove your outlook wrong?", "Which of your facts is weakest?", "What’s already priced in?"],
});
