import { contest, drill, explain, guess, lab, lesson, q } from "./build";

export const day101 = lesson(101, {
  open: ["How much on a good bet?", guess("open", "A coin lands on your side 60% of the time, and pays the same as you bet. You can play all night. What share of your money should you bet each time to grow fastest?", ["100%", "50%", "20%"], 2, "Bet everything and one loss ends it. The best share turns out to be 20%.", "The rule behind it is named after John Kelly, who worked it out in 1956.")],
  recall: [
    q("+20% then −20% leaves you…", ["level", "down 4%"], 1, "1.2 × 0.8 is 0.96."),
    q("Two accounts have the same average. The one with smaller swings…", ["grows more", "grows less"], 0, "Swings are a brake."),
    q("What does compounding need most?", ["Not being knocked out", "A big win"], 0, "You have to still be there."),
  ],
  learn: [
    ["The sum", explain("sum", "Win rate minus (loss rate ÷ payoff)", ["If you win 50% and wins pay 1.5R, Kelly is 0.5 − 0.5 ÷ 1.5, which is about 17%. If the answer is zero or less, there’s no edge, so bet nothing."], { table: [["Win rate", "Wins pay", "Full Kelly"], ["60%", "1R", "20%"], ["50%", "1.5R", "16.7%"], ["40%", "2R", "10%"], ["40%", "1.5R", "0%"]] })],
    ["Why nobody sane uses all of it", explain("why", "Full Kelly hurts", ["At full Kelly, expect to see your account cut in half at some point. Every time. And that’s when you know your win rate exactly.", "You don’t. You have a range. If the real number is a little lower than you think, “full” Kelly is too much, and too much means shrinking."], { table: [["Bet", "Growth", "Pain"], ["Full Kelly", "Fastest, on paper", "Unbearable"], ["Half", "About three quarters as fast", "Still very big falls"], ["A tenth", "About a fifth as fast", "Something you can live with"], ["Double Kelly", "None", "All of it"]], after: "Most traders end up between 0.25% and 1% a trade, far below Kelly. That’s not timid. It’s what not knowing looks like." })],
  ],
  practice: [
    ["Work it out", drill("kelly", ["kelly_sum"], "Loss rate ÷ payoff, then take that from the win rate.", 8)],
    ["Slide the share", lab("share", "Full, half, a tenth, double", "Try 100%, 50%, 10% and 200%. Look at the usual worst fall each time.", "kelly", { win: 50, reward: 1.5, part: 100 }, "Now lower the win rate to 45% and keep the bet you’d chosen. That’s what being slightly wrong about yourself costs.")],
  ],
  challenge: ["Trade all three", contest("three", "Full, half and a tenth", "Same system, same luck: 50% wins at 1.5R, 200 trades. Choose as if it were your own money.", { q: "Which one do you take?", seed: 1013, trades: 200, options: [{ name: "Full Kelly", detail: "Risks 16.7% each time", win: 0.5, reward: 1.5, risk: 16.7 }, { name: "Half", detail: "Risks 8.3%", win: 0.5, reward: 1.5, risk: 8.3 }, { name: "A tenth", detail: "Risks 1.7%", win: 0.5, reward: 1.5, risk: 1.7 }, { name: "Double", detail: "Risks 33%", win: 0.5, reward: 1.5, risk: 33 }] }, ["The big ones may end far ahead or nearly dead. Look at the worst falls. Would you really have kept going?", "An average of +0.25R after costs is also a very generous system. Yours may be a quarter of that."]), contest("wrong", "Now you’re wrong about yourself", "Everyone believes they win 50%. The truth is 42%.", { q: "Same choice again.", seed: 1019, trades: 200, options: [{ name: "Full Kelly", detail: "Risks 16.7%", win: 0.42, reward: 1.5, risk: 16.7 }, { name: "Half", detail: "Risks 8.3%", win: 0.42, reward: 1.5, risk: 8.3 }, { name: "A tenth", detail: "Risks 1.7%", win: 0.42, reward: 1.5, risk: 1.7 }] }, "At 42% there’s still a tiny edge of +0.05R. Full Kelly for that would be about 3%. Everybody who bet more was betting too much.")],
  reveal: ["Full Kelly hurt", explain("next", "What’s your number?", ["Tomorrow you’ll choose it, using your own results and the worst path you found on Monday."])],
  journal: ["What share of Kelly could you live with, and what does that come to for each trade?"],
  tutor: ["Kelly: win rate − loss rate ÷ payoff; full Kelly grows fastest on paper but brings huge falls; you don’t know your true win rate, so traders use a small fraction; no edge means bet nothing.", "What does Kelly tell you?", "Why do traders use only a small part of it?", "What happens if your win rate is lower than you think?"],
});
