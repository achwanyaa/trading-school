import { exam, lesson, lookBack, q, replay, results } from "./build";

export const day027 = lesson(27, {
  recall: [
    q("What do you check before every order?", ["Side, size, order type and time", "The news, a friend and the weather", "Only the target"], 0, "Four checks, every time."),
    q("A demo trade loses, but every rule was kept. How do you mark it?", ["Good decision", "Bad decision"], 0, "The decision is what you control."),
  ],
  challenge: ["Test 1", exam("test", "Stage 1 quiz", ["On your own, no notes, no talking.", "If you don’t pass, you’ll see which days to go back to. You can take it again, with different questions, before the next lesson. That’s how it’s meant to work."], 1, 27, { signs: ["I’ve made at least 20 demo trades in MT5, and every one had a stop.", "Someone else has looked through my trade history with me."] }), replay("first", "While the others finish: your first ever chart", ["This is day 1 again. The first time, some of you emptied the account in minutes.", "Trade it now the way you’d trade it today."], { seed: 1973, trades: 8, balance: 200, volPips: 2.6 })],
  reveal: ["Where you were, where you are", lookBack("then", "Your words from day 1", "Read them again. Be kind.", "d1-guess"), results("results", "first", ["Compare the scores with how you traded on day 1. That difference is yours."])],
  journal: ["What can you do now that you couldn’t do on 1 January?"],
  tutor: ["everything in stage 1, for anyone who wants to go over a question they missed.", "Explain the question you got wrong.", "Which week do you want to repeat, and why?", "What does it mean to pass on skill and not on luck?"],
});
