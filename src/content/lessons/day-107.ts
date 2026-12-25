import { catchAi, explain, guess, lab, lesson, q, quiz, write } from "./build";

export const day107 = lesson(107, {
  open: ["Three questions about tomorrow", guess("open", "To guess how wild tomorrow will be, which three things would help most?", ["The usual level, how wild today was, and how wild lately", "The trend, the news and your mood", "RSI, ATR and the moon"], 0, "That’s really all there is to it.", "The model with the frightening name, GARCH, mixes those three together.")],
  recall: [
    q("A day up 90 pips and a day down 90 pips are…", ["equally volatile", "opposites in volatility"], 0, "Size only."),
    q("After a wild week, next week will most likely be…", ["wilder than usual", "calm"], 0, "It comes in waves."),
    q("Long quiet periods…", ["must end soon", "can last a long time"], 1, "There’s no timer."),
  ],
  learn: [
    ["In", explain("in", "Three ingredients", ["GARCH says: tomorrow’s volatility is a mix of the long-run usual level, how big today’s move was, and what we expected for today.", "Two dials control the mix. One is how strongly it reacts to today’s shock. The other is how long it remembers."], { table: [["Dial", "Turned up", "Turned down"], ["Reaction", "Jumps after one big day", "Barely notices"], ["Memory", "Storms fade slowly", "Back to normal in days"]], after: "The letters stand for generalised autoregressive conditional heteroskedasticity. You never need to say that. Robert Engle won the Nobel prize in 2003 for the idea it grew from." })],
    ["Out", explain("out", "One number", ["What comes out is one number: about how big tomorrow’s move will be. Say, 72 pips. It means a typical day, not a limit. Some days will be twice that.", "It says nothing about up or down. And it can’t see news coming. It only knows after the first shock."], { after: "It’s a bit like a weather forecast that can only look at the last few days. Often useful. Sometimes badly surprised." })],
  ],
  practice: [
    ["Move the dials", lab("dials", "Three sliders", ["Give it a shock of 250 pips and watch the forecast fade.", "Then set the shock to 0. A very quiet day pulls the forecast below normal."], "garch", { shock: 250 })],
    ["What will it do?", quiz("do", "Quick check", [q("High memory, one big shock. The forecast…", ["is back to normal tomorrow", "stays raised for weeks"], 1, "Memory makes storms fade slowly."), q("A 150-pip fall and a 150-pip rise change this forecast…", ["by the same amount", "in opposite directions"], 0, "Only size goes in."), q("The Fed meets tomorrow. Does the model know?", ["Yes", "No"], 1, "It only sees past moves.")]), catchAi("catch", "GARCH says volatility will be high tomorrow. So I should…", 1, [["Buy, because big moves make money", "High volatility means a big opportunity to buy.", "It said nothing about direction."], ["Expect bigger moves, and size down", "Wider stops, smaller size, same risk.", "That’s exactly what it’s for."], ["Not trade at all", "High volatility means danger.", "Maybe, if that’s in your rules. But the forecast alone doesn’t say so."]])],
  ],
  challenge: ["Say it before you slide it", lab("predict", "Predict, then move", ["One person names a setting. The others say what the line will do before it’s moved.", "Try: strong reaction with a short memory. Then weak reaction with a long memory. Which is more like the storms you marked yesterday?"], "garch", { shock: 200, react: 0.3, memory: 0.4 }), write("words", "Explain GARCH to a friend", "No long words.", ["What goes in, what comes out, and what it can’t say"])],
  reveal: ["How far, never which way", explain("next", "On a live market", ["Tomorrow you’ll forecast a real day, with and without the model, and check it after the close."])],
  journal: ["What’s one thing this model can’t know that you do?"],
  tutor: ["GARCH in plain words: usual level + today’s shock + recent expectation gives an expected size for tomorrow; reaction and memory; no direction, and no knowledge of coming news.", "What goes in and what comes out?", "What does memory do?", "What can’t it tell you?"],
});
