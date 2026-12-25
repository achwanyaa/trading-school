import { card, cards, explain, lesson, q, rounds, todo, write } from "./build";

export const day108 = lesson(108, {
  open: ["How far tomorrow?", explain("open", "Three guesses on paper", ["Tomorrow, how many pips will there be between the high and the low of your market? Write a number. Don’t show anyone.", "By the end of the evening you’ll have a second number from a model. Tomorrow night you’ll find out which was closer."])],
  recall: [
    q("What comes out of GARCH?", ["A direction", "An expected size of move"], 1, "How far, not which way."),
    q("Which dial makes storms fade slowly?", ["Reaction", "Memory"], 1, "It remembers longer."),
    q("A typical day of 70 pips means…", ["never more than 70", "often around 70, sometimes double"], 1, "It’s not a limit."),
  ],
  learn: [
    ["A forecast you can check", explain("check", "Give a range, not a point", ["“83 pips” will nearly always be wrong. “60 to 110 pips” can be right or wrong, and tells people how sure you are.", "A good forecaster’s 80% ranges are right about 8 times in 10. Not 10 in 10. That would mean they’re too wide to be useful."])],
    ["What the model misses", explain("miss", "Add what you know", ["The model has seen every past day. You’ve seen the calendar. If there’s a Fed decision tomorrow, go above it. If there’s a holiday in London and New York, go below.", "Adjust once, with a reason, and write it down. Otherwise you’ll never know if you’re helping."])],
  ],
  practice: [
    ["You against the average", rounds("sim", "Six simulated days", "You see 45 days. How big will the next one be? Afterwards, compare yourself with a simple model that averages recent days.", "range", 1088, 6)],
    ["Up or down from the model?", cards("adjust", "Six tomorrows", "The model says 70 pips. Where do you go?", ["Higher", "Leave it", "Lower"], [
      card("US CPI tomorrow.", 0, "The model can’t see the calendar."),
      card("Christmas Eve.", 2, "Few people are trading."),
      card("Nothing on the calendar.", 1, "You’ve no reason to change it."),
      card("You feel something big is coming.", 1, "A feeling isn’t a reason."),
      card("The ECB and the Fed both decide tomorrow.", 0, "Two reasons."),
      card("A bank holiday in Britain and America.", 2, "Both big centres are closed."),
    ])],
  ],
  challenge: ["Forecast a real day", todo("model", "Get the model’s number", ["In MT5, export about two years of daily candles for your market.", "Give the file to an AI that can run code. Ask: “Fit a GARCH(1,1) to the daily returns. Give me tomorrow’s expected range in pips, and an 80% range.”", "Ask it what it assumed when turning volatility into a high-to-low range.", "No AI? Use the average range of the last 10 days, and give the newest days double weight."]), write("forecast", "Lock it in", "Check it tomorrow after the close.", ["My own guess from before", "The model’s number and range", "My final range, and why it differs", "What’s on the calendar tomorrow"])],
  reveal: ["Check back after the close", explain("next", "Be patient", ["You’ll know tomorrow night. One day proves nothing about you or the model, so keep a list. After twenty, it starts to be interesting."])],
  journal: ["What made you move away from the model’s number, if you did?"],
  tutor: ["forecasting tomorrow’s range: give a range, combine the model with the calendar, adjust once with a reason, and keep score over many days. Never say which way price will go.", "Why is a range better than one number?", "What do you know that the model doesn’t?", "How would you find out if your adjustments help?"],
});
