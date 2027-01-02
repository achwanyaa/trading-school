import { explain, lesson, q, rounds, todo } from "./build";

export const day110 = lesson(110, {
  open: ["Did a human beat it?", explain("rules", "The range duel", ["You forecast the size of tomorrow’s candle, and so does a simple model that only knows recent days. Take turns on the charts. The model does all of them, so compare the share you got right.", "The model never gets tired and never has a feeling."])],
  recall: [
    q("ATR doubles. To keep the same risk, your size…", ["halves", "doubles"], 0, "Bigger moves, smaller size."),
    q("Volatility sizing turns a losing system into…", ["a winner", "a smoother loser"], 1, "It isn’t an edge."),
    q("What’s the simplest good forecast of tomorrow’s range?", ["About what it’s been lately", "The opposite of today"], 0, "Waves."),
  ],
  practice: [["Warm up", rounds("warm", "Calm or stormy?", "Six quick ones.", "calm_storm", 1101, 6)]],
  challenge: ["Range duel", rounds("five", "Round 1: five days", "Under 60, 60 to 100, or over 100 pips?", "range", 1107, 5), rounds("ten", "Round 2: ten more", "By now you may have a method. Say it out loud before you start, and stick to it.", "range", 1111, 10, "Over 15 days, a steady simple method usually beats clever feelings. Did it beat all of you?"), todo("real", "Round 3: five real markets", ["Pick five markets you can see in MT5. For each, look at the last ten daily candles and nothing else.", "Everyone writes down a range for the next trading day. Each range must be one you’re 80% sure of.", "The model is the average of the last ten days, plus and minus 40%.", "Check them on Monday evening. Closest and narrowest wins."])],
  reveal: ["Where did you lose to it?", explain("lose", "Look at your misses", ["Did you jump too far after one big candle? Most people do. The model reacts less, and it’s usually right to.", "Where did you beat it? If you can’t say why, it was probably luck."])],
  journal: ["Did the model beat you? What does it do that you don’t?"],
  tutor: ["forecasting ranges against a simple model; people overreact to the last big candle; a steady method beats feelings.", "What was your method?", "Why does the simple model do well?", "Where can a person add something?"],
});
