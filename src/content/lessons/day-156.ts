import { card, cards, explain, guess, lesson, q, quiz, todo, write } from "./build";

export const day156 = lesson(156, {
  open: ["The quiet elephant", guess("open", "Someone needs to buy 10,000 contracts without anyone noticing. How do they do it?", ["All at once", "In small pieces, waiting for sellers to come to them"], 1, "But an elephant leaves footprints, however quietly it walks.", "Today, you’ll learn to see three of them. You’ll also learn how often they fool people.")],
  recall: [
    q("Why does a market maker widen the spread?", ["Greed", "Fear of someone who knows more"], 1, "They lose more than they earn on those trades."),
    q("A market order…", ["waits in the queue", "takes the best price that’s waiting"], 1, "And the next, if it’s big."),
    q("Is there one order book for all of spot forex?", ["Yes", "No"], 1, "Trading is spread over many banks and brokers."),
  ],
  learn: [
    ["Three footprints", explain("three", "Real volume only", ["Futures and crypto exchanges publish every trade. Spot forex doesn’t have a single exchange, so the “volume” in MT5 is only the number of price changes at your broker. For order flow, people look at currency futures, gold futures or crypto."], { table: [["Word", "Meaning"], ["Volume node", "A price where a lot was traded. Both sides agreed there"], ["Delta", "Bought at market minus sold at market"], ["CVD", "Delta added up over time. Cumulative volume delta"], ["Absorption", "Heavy selling, but price doesn’t fall. Someone’s taking it all"]] })],
    ["When they disagree", explain("clash", "Effort and result", ["If CVD drops hard, sellers are being aggressive. You’d expect the price to fall. If it doesn’t, a big patient buyer may be standing there with limit orders.", "“May be.” It could also be several small ones, or a market maker who’s selling again elsewhere. The footprint is a clue, not a fact."], { after: "There’s far more selling of order flow courses than evidence that they work. Treat it like any other idea: write rules, count, test." })],
  ],
  practice: [
    ["What are you looking at?", cards("what", "Seven snapshots", "Which word fits best?", ["Absorption", "Aggressive buyers winning", "Aggressive sellers winning", "Nothing special"], [
      card("Delta −4,200. Price fell 0.1%.", 0, "Lots of selling, hardly any result."),
      card("Delta +3,900. Price rose 0.8%.", 1, "Effort and result agree."),
      card("Delta −3,500. Price fell 0.9%.", 2, "Sellers push, and price goes."),
      card("Delta +150. Price flat.", 3, "A quiet moment."),
      card("Delta +5,000. Price hasn’t moved for ten minutes.", 0, "This time a big seller may be taking it all."),
      card("Volume is ten times normal at one price, delta near zero.", 3, "A volume node. Lots of agreement, but no clue about direction."),
      card("CVD makes a new low. Price makes a higher low.", 0, "Selling isn’t getting anywhere."),
    ])],
    ["Honest or oversold?", quiz("honest", "Quick check", [q("Someone shows you “order flow” on spot EUR/USD from one broker. What’s the problem?", ["It’s one broker’s ticks, not the market’s volume", "Nothing"], 0, "It may still be loosely related, but it isn’t what they say it is."), q("Absorption means price will rise.", ["True", "It’s a clue, and it often fails"], 1, "The big buyer can give up."), q("How would you find out if absorption works?", ["Watch videos about it", "Write a rule, count every case, compare with random moments"], 1, "Same as in week 14.")]), todo("data", "Real footprints", ["Open a free chart of BTC/USDT from a large exchange on TradingView. We’re only looking. Nobody’s trading crypto.", "Add a cumulative volume delta indicator, and a volume profile if your plan has one.", "Find one place where CVD fell hard and price didn’t. What happened in the hour after?"])],
  ],
  challenge: ["Where was the buyer hiding?", explain("tape", "Two hours, ten minutes at a time", "A simulated gold future. The delta is in contracts.", { table: [["Time", "Price", "Delta", "Volume"], ["10:00", "2,612", "−300", "2,100"], ["10:10", "2,608", "−900", "3,000"], ["10:20", "2,604", "−1,100", "3,400"], ["10:30", "2,601", "−1,400", "5,200"], ["10:40", "2,600", "−2,600", "9,800"], ["10:50", "2,600", "−2,900", "11,500"], ["11:00", "2,601", "−1,700", "8,300"], ["11:10", "2,604", "+800", "4,100"], ["11:20", "2,609", "+1,900", "4,600"], ["11:30", "2,611", "+700", "2,900"]] }), quiz("hiding", "Mark it", [q("At which price was the big buyer probably waiting?", ["2,612", "2,600", "2,609"], 1, "The most selling and the most volume, and price stopped falling."), q("What was the clue?", ["Delta was very negative, but price didn’t fall", "Price was a round number"], 0, "Round numbers help, but the clue is effort without result."), q("Between 10:00 and 10:30, was that absorption?", ["Yes", "No, price fell along with the selling"], 1, "The sellers were getting what they wanted."), q("Could you have known at 10:50 that it would rise?", ["Yes", "No. It could still have broken"], 1, "It only looks certain afterwards.")]), write("mark", "Your real example", "From the chart you opened.", ["Date, time and price", "What delta and price did", "What happened next, and how many others I’d need to check"])],
  reveal: ["One pip of cost, five pips of target", explain("next", "Tomorrow, the bill", ["Many people use order flow for very quick trades. Tomorrow you’ll see what quick trades cost."])],
  journal: ["How convinced are you by footprints, out of 100? What would change it?"],
  tutor: ["order flow on futures or crypto: volume nodes, delta, CVD and absorption; why spot forex has no central volume; clues, not certainties, and testing them like anything else.", "What’s absorption?", "Why can’t you do this properly on spot forex?", "How would you test if it works?"],
});
