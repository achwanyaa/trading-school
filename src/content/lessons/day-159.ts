import { explain, lesson, q, replay, results, rounds } from "./build";

export const day159 = lesson(159, {
  open: ["Scalp-off", explain("rules", "One hour, small targets", ["Everyone trades the same simulated market with a spread of 0.8 pips. The practice rule counts, so the score is about decisions first.", "Your second score: profit after costs, divided by the costs you paid. Above 1, you beat the toll."])],
  recall: [
    q("A limit order at 1.1000, and price touches 1.1000 once. Filled?", ["Certainly", "Maybe not. There’s a queue"], 1, "Count it when price goes through."),
    q("A firm voids trades under 60 seconds. You hold for 61 to get round it. That’s…", ["clever", "letting a clock run your trade"], 1, "Your exit rule should decide."),
    q("40 trades with a 0.8-pip spread at $1 a pip cost…", ["$32", "$3.20"], 0, "40 × 0.8."),
  ],
  practice: [["Fast hands, slow head", rounds("fast", "Eight quick calls", "You have five seconds each. Say buy, sell or stay out.", "rule_call", 15959, 8)]],
  challenge: ["Two halves", replay("one", "First half: normal pace", ["Fifteen trades. M1 candles, small moves, small targets. The size needs care: a 6-pip stop allows a bigger lot than you’re used to."], { seed: 15961, trades: 15, minutes: 1, volPips: 1.6, spreadPips: 0.8, same: true }), replay("two", "Second half: a worse spread", ["The same kind of market, but the spread is 1.8 pips. Fifteen more. Does your choice of trade change?"], { seed: 15967, trades: 15, minutes: 1, volPips: 1.6, spreadPips: 1.8, same: true })],
  reveal: ["Who beat their own costs?", results("one-r", "one", ["Result before costs, then costs. How much of your work went to the toll?"]), results("two-r", "two", ["One extra pip of spread. What did it do to you?", "Count how many trades you took in the last ten minutes. Were they your setup, or the clock?"])],
  journal: ["Is scalping for you? What does the evidence say?"],
  tutor: ["an hour of scalping scored after costs, how one more pip of spread changes everything, and overtrading against the clock.", "Did you beat your costs?", "What changed with the wider spread?", "When did you start rushing?"],
});
