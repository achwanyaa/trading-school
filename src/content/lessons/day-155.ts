import { card, cards, explain, guess, lab, lesson, q, quiz, todo, write } from "./build";

export const day155 = lesson(155, {
  open: ["Sell me your phone", guess("open", "Someone wants to buy your phone right now, or sell you the same model. You must name both prices before you know which. What do you do?", ["Name one fair price", "Buy a little low, sell a little high", "Refuse"], 1, "You’ve just made a market. The gap pays you for the risk.", "That’s what’s behind every spread you’ve ever paid.")],
  recall: [
    q("An order arrives and the answer is lost. Best next step?", ["Look at the account", "Order again"], 0, "Always the account."),
    q("Which bots go into a rehearsal?", ["All of them", "The ones whose every trade you can explain"], 1, "Test 5 again."),
    q("In a prop challenge, equity includes…", ["only closed trades", "open trades too"], 1, "A dip can end it."),
  ],
  learn: [
    ["The order book", explain("book", "Everyone who’s waiting", ["An order book lists everyone willing to buy, from the highest price down, and everyone willing to sell, from the lowest price up. The gap in the middle is the spread.", "A limit order joins the queue. A market order takes whoever is first in it, and if you’re big, the next, and the next."], { table: [["Sellers want", "Size"], ["1.10015", "12 lots"], ["1.10012", "5 lots"], ["1.10010", "2 lots"], ["— the spread —", ""], ["1.10008", "3 lots"], ["1.10006", "8 lots"], ["1.10003", "15 lots"]], after: "Buy 7 lots at market here and you get 2 at 1.10010 and 5 at 1.10012. That’s where slippage comes from. Your MT5 won’t show the whole forex market’s book, because there’s no single one." })],
    ["Market makers", explain("maker", "Paid to stand there", ["A market maker always offers both prices. They earn a little each time a buyer and a seller pass through.", "Their fear is someone who knows more. If a well-informed trader buys from them just before a jump, they lose far more than the spread. So when they’re nervous, they widen it. You’ve seen that at news time."])],
  ],
  practice: [
    ["Read the book", quiz("read", "Use the table above", [q("You sell 3 lots at market. Your price?", ["1.10008", "1.10010", "1.10003"], 0, "The highest buyer, and there’s just enough."), q("You sell 11 lots at market. How many go at 1.10006?", ["11", "8", "3"], 1, "3 at 1.10008, then 8 at 1.10006."), q("What’s the spread?", ["0.2 pips", "2 pips", "20 pips"], 0, "1.10010 minus 1.10008."), q("You place a limit to buy at 1.10007. What are you?", ["Taking", "Waiting, and now the best buyer"], 1, "You’ve made the market a little better.")]), cards("nervous", "Wider or tighter?", "You’re the market maker. What do you do with your spread?", ["Wider", "Tighter", "Leave it"], [
      card("US CPI in 30 seconds.", 0, "Someone will know before you can move."),
      card("London and New York are both open, on a quiet Tuesday.", 1, "Lots of competition, and little to fear."),
      card("Three large buyers in a row have just taken your price.", 0, "Maybe they know something."),
      card("It’s midnight in Nairobi. New York has just closed.", 0, "Hardly anyone to pass your trades on to."),
      card("Nothing has changed since your last price.", 2, "Then neither do you."),
    ])],
    ["The rehearsal starts today", write("rehearsal", "Four weeks, demo, real limits", "Use the rules of the firm you read about in week 9. Test them against its page today, as they may have changed.", ["Starting balance and target", "Daily loss limit, and is it on balance or equity?", "Total loss limit, fixed or trailing", "My risk per trade, and my own tighter daily limit", "What’s trading: me, which bots, or both", "Who checks my numbers every Saturday"])],
  ],
  challenge: ["Be the market maker", lab("hundred", "100 trades on the other side", ["First: set the well-informed traders to 0 and enjoy yourself.", "Then set them to 20% and look for the spread that lets you survive. What would you do just before news?"], "maker", { spread: 1, sharp: 0 }), todo("live", "Now play it for real", ["One of you is the market maker with a coin and a secret-price envelope. Name two prices for “the number of beans in this jar”, or anything else you can count.", "The others buy or sell. One of them has secretly been told the right answer.", "After ten trades, count and settle up. Did you work out who knew?"])],
  reveal: ["Big orders leave footprints", explain("next", "Tomorrow", ["You noticed when someone kept buying. So does the market. Tomorrow you’ll look for the footprints."])],
  journal: ["Whose side of the trade are you usually on, and what do they know that you don’t?"],
  tutor: ["order books, limit and market orders, market makers and why spreads exist and widen: the fear of trading with someone who knows more.", "Why does a spread exist?", "Why does it widen before news?", "How does a big market order cause slippage?"],
});
