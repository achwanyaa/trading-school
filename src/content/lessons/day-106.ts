import { card, cards, explain, guess, lesson, q, rounds, todo, write } from "./build";

export const day106 = lesson(106, {
  open: ["Rainy weeks", guess("open", "It has rained hard for three days. What’s the best simple guess for tomorrow?", ["Dry", "More rain"], 1, "Wet days come in groups. Markets do the same with big moves.", "You can’t say which way price will go. But you can often say how wild it’ll be.")],
  recall: [
    q("Which part of a system does shuffling test?", ["The falls", "The entry"], 0, "The road, not the rules."),
    q("What does ATR measure?", ["Direction", "The usual size of moves"], 1, "Today that becomes the main character."),
    q("At half of your accepted fall you…", ["cut risk", "wait and see"], 0, "It’s in your plan."),
  ],
  learn: [
    ["Volatility", explain("vol", "How far, not which way", ["Volatility is how much price moves around. A day that goes up 80 pips and a day that goes down 80 pips are equally volatile.", "Every market has its own usual level, and it drifts back towards it after a while."])],
    ["It comes in waves", explain("waves", "Quiet follows quiet", ["Big days tend to come after big days. Small ones follow small ones. It’s called volatility clustering, and it’s one of the most dependable things ever found in markets.", "Direction isn’t like that. Yesterday’s up says almost nothing about today."], { art: { points: [0, 1, -1, 2, 0, 1, 14, -9, 12, -14, 6, 4, 5, 3, 4], seed: 1062, perLeg: 7, noise: 1, caption: "Quiet, then wild for a while, then quiet again." } })],
  ],
  practice: [
    ["Calm or stormy next?", rounds("next", "Ten charts", "You see 60 candles. Will the next 40 be calm or stormy? Use the simplest rule there is: more of the same.", "calm_storm", 1066, 10, "“More of the same” is right most of the time. That’s a better record than you’ll ever have on direction.")],
    ["What can you say?", cards("say", "Six statements", "Is that something volatility can tell you?", ["Yes", "No"], [
      card("“Tomorrow will probably be a big day.”", 0, "If today was, that’s a fair guess."),
      card("“Tomorrow will be down.”", 1, "Volatility has no direction."),
      card("“My usual stop is too tight this week.”", 0, "Exactly what it’s good for."),
      card("“It’s been quiet for a month, so it must explode soon.”", 1, "Quiet can stay quiet for a long time."),
      card("“Spreads and slippage may be worse than usual.”", 0, "They often go together."),
      card("“The trend is about to end.”", 1, "It may, or it may not."),
    ])],
  ],
  challenge: ["Five years of calm and storm", todo("five", "Mark them on a real chart", ["Open EURUSD on the daily chart in MT5 and zoom out to about five years. Add the ATR indicator with 14 days.", "Mark three calm stretches and three stormy ones. Write down the dates and the ATR.", "Look up what was happening in each storm. Rates, war, elections, a bank?", "How long did each storm last? Did it end suddenly or fade?"]), write("waves-note", "What you saw", "These are the numbers your model has to beat on Thursday.", ["My market’s usual daily range in pips", "Its range in a calm stretch and in a storm", "How long storms usually lasted"])],
  reveal: ["There’s a model for this", explain("model", "Tomorrow, three sliders", ["Somebody won a Nobel prize for work on this. The idea behind it fits in one sentence, and you’ve already used it."])],
  journal: ["What would you change about your trading during a stormy month?"],
  tutor: ["volatility (size of moves, not direction) and clustering: quiet follows quiet and wild follows wild, drifting back to a usual level.", "What’s volatility?", "Why is it easier to forecast than direction?", "What would you change in a storm?"],
});
