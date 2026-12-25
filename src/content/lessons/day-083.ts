import { exam, explain, lesson, lookBack, q, write } from "./build";

export const day083 = lesson(83, {
  recall: [
    q("What’s the difference between a forecast and a fact?", ["A fact has a source and a date", "A forecast is always wrong"], 0, "Keep them apart on the page."),
    q("Five trades with almost no link risk about…", ["5%", "2.2%", "0%"], 1, "The square root of 5."),
  ],
  challenge: ["Test 3", exam("test", "Stage 3 test", ["The questions cover weeks 10 to 12. On your own, no notes."], 64, 83, { signs: ["I’ve written three outlooks, and each one said what would prove it wrong.", "Someone else has scored my outlooks against what really happened."] }), lookBack("first", "Outlook 1", "Swap screens. Read your partner’s outlooks, not your own.", "d69-outlook"), lookBack("second", "Outlook 2", "Did the second one improve?", "d76-outlook"), lookBack("third", "The desk’s page", "And the one you wrote together.", "d82-page"), write("score", "Score your partner", "Open the charts for those weeks. Two points for direction, two for the driver, one for a clear “wrong” price. Out of five each.", ["Whose outlooks I scored, and the points for each", "What they do well", "One thing that would make them better"])],
  reveal: ["Good, or just lucky?", explain("next", "Three isn’t many", ["Say your scores out loud. Then ask: with three outlooks, could a coin have done as well?", "It could. From Monday you’ll learn how to tell skill from luck, including your own."])],
  journal: ["What do you understand now about why prices move that you didn’t in February?"],
  tutor: ["everything in stage 3, for anyone who wants to go over a question they missed.", "Which outlook are you proudest of, and why?", "How sure should you be after three outlooks?", "What moves your pair most?"],
});
