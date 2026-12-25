import { exam, explain, lesson, q, todo, write } from "./build";

export const day153 = lesson(153, {
  recall: [
    q("Three to five bots, two weeks, and one unexplained trade. Test 5 is…", ["passed", "not passed"], 1, "No unexplained trades."),
    q("If the two weeks aren’t up yet, you…", ["take the test anyway", "wait and take it when they are"], 1, "Dates move, tests don’t."),
  ],
  challenge: ["Test 5", exam("test", "Stage 5 test", ["The questions cover weeks 18 to 22. On your own, no notes."], 120, 153, { signs: ["3 to 5 EAs have run on demo for two full weeks with the same rules.", "My partner picked trades from the log, and every one was explained.", "The kill switch closed everything in front of a witness this week."] }), todo("pick", "Point at a trade", ["Your partner opens the log and picks any five trades from any bot. For each: why did it enter, why that size, why did it leave, and which limits did it check?", "You may read the log. You may not guess.", "Then five moments when it did not trade. Why not?", "Finish by pressing the kill switch, with something open."]), write("record", "The record", "You’ll need this for the rehearsal that starts on Monday.", ["Bots, number of trades, worst fall", "Trades I couldn’t explain", "Seconds for the kill switch", "Which bots go on to the rehearsal"])],
  reveal: ["Sign for each other", explain("sign", "You’ve built something real", ["In January you didn’t know what a pip was. Now you’ve got machines that trade, stop and tell you why.", "On Monday, two things start: the last stage, about how the market works underneath, and a four-week rehearsal of a prop challenge, on demo."])],
  journal: ["Which trade was hardest to explain?"],
  tutor: ["everything in stage 5, for anyone who wants to go over a question they missed.", "Explain one trade from entry to exit.", "Why did the bot refuse a trade?", "What would make you switch it off?"],
});
