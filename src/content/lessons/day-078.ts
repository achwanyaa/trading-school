import { card, cards, drill, explain, guess, lesson, q, todo } from "./build";

export const day078 = lesson(78, {
  open: ["Three trades, or one?", guess("open", "You’ve bought EUR/USD, bought GBP/USD and sold USD/JPY. The dollar jumps. How many of them lose?", ["One", "Two", "All three"], 2, "All three need a weaker dollar. It was one bet, written three times.", "Today: the currency behind nearly everything.")],
  recall: [
    q("Your outlook said 80% sure, and it was wrong. Was 80% a bad number?", ["Yes", "You can’t tell from one"], 1, "80% sure means wrong one time in five."),
    q("The dollar weakens. USD/CHF tends to…", ["rise", "fall"], 1, "The dollar is first."),
    q("In a panic, the dollar often…", ["rises", "falls"], 0, "People want the money that everyone accepts."),
  ],
  learn: [
    ["The dollar index", explain("dxy", "One number for the dollar", ["The dollar index, or DXY, compares the dollar with a basket of six other currencies. It started at 100 in 1973. At 105, the dollar is 5% stronger than it was then.", "More than half of the basket is the euro. So DXY and EUR/USD are almost mirror images."], { table: [["Currency", "Share of the basket"], ["Euro", "57.6%"], ["Japanese yen", "13.6%"], ["British pound", "11.9%"], ["Canadian dollar", "9.1%"], ["Swedish krona", "4.2%"], ["Swiss franc", "3.6%"]] })],
    ["Why it touches everything", explain("why", "The world’s spare money", ["Oil, gold and most loans between countries are priced in dollars. In about nine out of ten currency trades, one side is the dollar.", "So before any trade on a dollar pair, ask two questions. What’s the dollar doing? And is my pair doing something of its own?"], { after: "If EUR/USD is rising while the dollar is rising against everything else, something is happening in the euro. That’s interesting. If everything moves together, it’s a dollar day." })],
  ],
  practice: [
    ["First or second?", drill("side", ["dollar_moves"], "One question decides it: where’s the dollar in the pair?", 10)],
    ["Dollar day or not?", cards("day", "Six afternoons", "What moved?", ["The dollar", "The other currency"], [
      card("EUR/USD, GBP/USD and AUD/USD all fell. USD/JPY rose.", 0, "Everything points the same way."),
      card("GBP/USD fell 1%. Nothing else moved.", 1, "That’s a pound story."),
      card("USD/JPY fell 2%. EUR/USD flat. EUR/JPY also fell 2%.", 1, "The yen moved against everybody."),
      card("USD/KES rose, but the dollar was flat against the euro and the pound.", 1, "The shilling weakened."),
      card("Gold fell, EUR/USD fell, USD/CHF rose.", 0, "A stronger dollar explains all three."),
      card("EUR/USD, EUR/GBP and EUR/JPY all rose.", 1, "The euro moved against everybody."),
    ])],
  ],
  challenge: ["One dollar move, four pairs", cards("four", "Predict all of them", "You’ll get one story and one pair at a time. Up or down?", ["Up", "Down"], [
    card("US CPI is much hotter than expected. EUR/USD?", 1, "Stronger dollar, second in the pair."),
    card("Same story. USD/JPY?", 0, "Stronger dollar, first in the pair."),
    card("Same story. Gold in dollars?", 1, "A stronger dollar and higher rates both tend to push gold down."),
    card("Same story. USD/KES?", 0, "Though the shilling often moves on its own, and slowly."),
    card("The Fed cuts by more than expected. GBP/USD?", 0, "Weaker dollar."),
    card("Same story. USD/CAD?", 1, "Weaker dollar, first in the pair."),
    card("Same story. AUD/USD?", 0, "Weaker dollar, and usually a cheerful mood too."),
    card("Same story. USD/CHF?", 1, "Weaker dollar."),
  ]), todo("check", "Check a real one", ["In MT5, open M15 charts of EURUSD, GBPUSD, USDJPY and XAUUSD side by side.", "Find the biggest move of the last two days. Did all four move together?", "Was it a dollar move? What was on the calendar?"])],
  reveal: ["Gold ignored it", explain("next", "Not always", ["Sooner or later you’ll see the dollar rise and gold rise with it. That’s not a mistake in the data.", "Gold has reasons of its own. That’s tomorrow."])],
  journal: ["How will you check the dollar before each trade?"],
  tutor: ["the dollar index (six currencies, over half euro), why the dollar is on one side of about nine in ten trades, and how to tell a dollar move from a move in the other currency.", "What does DXY measure?", "How do you tell a dollar day from a pound day?", "Why were those three trades really one?"],
});
