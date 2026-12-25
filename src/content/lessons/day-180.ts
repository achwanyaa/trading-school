import { checklist, explain, lesson, q, todo, write } from "./build";

export const day180 = lesson(180, {
  open: ["The last boss", explain("rules", "Finish, then explain", ["First you close the rehearsal: today is its last trading day. Then you explain your whole system to an examiner, from what a pip is to when you’d shut everything down.", "The examiner is the AI tutor, or the others if there’s no key. All of you must pass."])],
  recall: [
    q("Which goal is in your hands?", ["“95% rules kept”", "“$500 a month”"], 0, "The rest is the market’s."),
    q("You’re 0.4% short of the target, and there’s an hour left. You…", ["trade only if your setup comes", "take one bigger trade"], 0, "As on any other day."),
    q("Why do you count your tries?", ["The best of many looks good by luck", "For the tax office"], 0, "The bar goes up."),
    q("A 20% fall needs a gain of…", ["20%", "25%"], 1, "20 ÷ 80."),
  ],
  challenge: ["Close it, then defend it", write("final", "The rehearsal, closed", "The final numbers. Nothing can be changed after this.", ["Result, and against the target", "Worst day on equity, against the daily limit", "Deepest fall, against the total limit", "Trades, rules kept in %, unexplained bot trades", "Inside every limit? Yes or no"]), todo("exam", "The examiner (15 minutes each)", ["Paste your final numbers and write: “You are my examiner. Ask me one question at a time about my whole trading system: how it makes money and who’s losing, costs, size, worst case, proof, bots, limits, and when I’d stop. Follow up when I’m vague. No tips and no predictions. After ten questions, tell me the three weakest answers.”", "Answer out loud first, then type a short version.", "The others listen. They may not help. They write down each moment you’re vague."]), checklist("pass", "The panel votes", "Each box needs everyone’s agreement.", ["Explained the edge, and who’s on the other side", "Knew the costs and the size without looking", "Knew the worst case, and what happens then", "Said “I don’t know” at least once, honestly", "Could say when they’d stop"])],
  reveal: ["The three weakest answers", write("weak", "For next year", "These are your first three jobs in July.", ["Weak answer 1, and how I’ll fix it", "Weak answer 2", "Weak answer 3"]), explain("next", "One decision left", ["Tomorrow: go or no-go. Only the evidence gets a vote."])],
  journal: ["Which question do you wish nobody had asked?"],
  tutor: ["all six stages. Act as a fair, persistent examiner: ask one question at a time about their edge, costs, size, worst case, proof, bots, limits and stopping; follow up on vague answers; then name the three weakest. No tips and no predictions.", "How does your system make money, and from whom?", "What’s your worst case, and what do you do then?", "When would you stop?"],
});
