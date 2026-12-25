import { card, cards, drill, explain, lesson, q, replay, results } from "./build";

export const day012 = lesson(12, {
  open: ["Speed counts, but only second", explain("rules", "Accuracy first", ["Twelve situations. Pick the right order for each. One point for each right answer.", "If you finish level, whoever locked in first more often wins. Watch each other. But a fast wrong order is just a fast mistake."])],
  recall: [
    q("Where do you look up a broker’s licence?", ["On the broker’s own website", "On the regulator’s own list", "In the MT5 Journal"], 1, "Anyone can print a number on a website."),
    q("What’s the clearest sign of a scam?", ["A risk warning", "A guaranteed profit", "A commission"], 1, "Nobody can guarantee a return."),
    q("Which part of MT5 tells you why an order was refused?", ["The Journal", "Market Watch", "The chart"], 0, "It records every request and its answer."),
  ],
  practice: [["Warm up", drill("warm", ["order_type", "stop_side"], "Fast hands.", 12)]],
  challenge: ["Order race", cards("race", "Twelve situations", "Pick the order that fits the plan. Not the one that would have made money.", ["Market order", "Limit order", "Stop order", "No order"], [
    card("EUR/USD is 1.1000. You’d love to buy, but only if it dips to 1.0980.", 1, "A better price than now is a limit."),
    card("Gold is $2,600. You’ll buy only if it breaks above $2,615.", 2, "You want proof first, so it’s a buy stop."),
    card("Your setup is here right now, the spread is normal, and your plan says enter at once.", 0, "The plan says now."),
    card("It’s 1 am in Nairobi, the spread is 4 pips and you’re bored.", 3, "Boredom isn’t a setup, and the cost is four times normal."),
    card("USD/JPY is 150.00. You want to sell if it climbs to 150.60 and looks tired.", 1, "Selling higher than now is a sell limit."),
    card("Price is sitting on the bottom of its range. If it closes below, you want to be selling. You have to go out.", 2, "A sell stop below the range works while you’re away."),
    card("You already have a losing buy, and want to buy again “to improve the average”.", 3, "That’s adding risk to a trade that’s going wrong."),
    card("You want to be filled for sure, and a pip or two doesn’t matter.", 0, "A market order puts being filled ahead of the price."),
    card("You want a certain price or nothing at all.", 1, "A limit fills at your price or better, or not at all."),
    card("You can’t say where your stop would go.", 3, "No stop means no plan, so there’s no trade yet."),
    card("Price is 1.2500. Your rule says sell only after 1.2470 breaks.", 2, "Selling lower than now, as proof, is a sell stop."),
    card("Big news in two minutes, and your rulebook says nothing about news.", 3, "Outside the rulebook means no trade."),
  ], "Whoever came last explains the trickiest one to the others."),
    replay("mixed", "Now place them", ["Six trades on the same chart for everyone. Use at least one limit and one stop order."], { seed: 1212, trades: 6, waiting: true, same: true, count: 700 })],
  reveal: ["The trickiest one", results("results", "mixed", ["Look at the same moment on each of your charts. Who waited for a better price, and who waited for proof?", "Pick the question that split you. Whoever got it wrong explains it now."])],
  journal: ["Which situation still makes you hesitate?"],
  tutor: ["choosing between market, limit and stop orders, and when no order is the right one: no stop, no setup, wide spread, news outside the rulebook, or adding to a loser.", "When is no order the best order?", "When would you give up a better price for certainty?", "What’s wrong with buying more of a losing trade?"],
});
