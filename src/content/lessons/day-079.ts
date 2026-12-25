import { card, cards, drill, explain, guess, lesson, q, quiz, replay, results, todo } from "./build";

export const day079 = lesson(79, {
  open: ["A shiny rock that pays nothing", guess("open", "Gold pays no interest. When savings accounts pay more, what happens to the appeal of gold?", ["It grows", "It shrinks", "No change"], 1, "Holding gold means giving up the interest you could have earned.", "But that’s only one of three things that move it.")],
  recall: [
    q("Which currency makes up most of the dollar index?", ["Yen", "Euro", "Pound"], 1, "More than half."),
    q("EUR/GBP, EUR/USD and EUR/JPY all fall. What moved?", ["The dollar", "The euro"], 1, "It fell against everybody."),
    q("Gold rises $8 and you hold 0.05 lots. You bought. What did you make?", ["$4", "$40", "$400"], 1, "5 ounces × $8."),
  ],
  learn: [
    ["Real interest rates", explain("real", "What’s left after inflation", ["If a bond pays 4% and prices rise 3%, you’re really 1% better off. That 1% is the real rate.", "When real rates rise, gold tends to struggle, because holding it costs you more. When real rates are low or below zero, gold looks better."], { after: "In August 2020 real rates in America were well below zero and gold reached what was then a record, above $2,000." })],
    ["Fear, and big buyers", explain("fear", "The other two", ["When people are afraid of war, bank failures or falling money, some of them buy gold. Those moves are often quick, and many fade.", "Central banks buy too. In 2022 and 2023 they bought over 1,000 tonnes each year. They don’t much care about the price that week, so they can hold gold up even when real rates are high."], { table: [["Driver", "Pushes gold up when", "Usual speed"], ["Real rates", "They fall", "Weeks to months"], ["Fear", "Something scary happens", "Hours to days"], ["Central banks", "They buy steadily", "Years"], ["The dollar", "It weakens", "Every day"]] })],
  ],
  practice: [
    ["Which driver?", cards("driver", "Eight headlines about gold", "What’s the main reason?", ["Real rates", "Fear", "Central banks", "The dollar"], [
      card("“Gold jumps 3% overnight after an attack.”", 1, "Sudden, and about safety."),
      card("“Gold slips as inflation-adjusted yields reach a ten-year high.”", 0, "Inflation-adjusted yields are real rates."),
      card("“Reserve managers added gold for the fourteenth month running.”", 2, "Slow, steady buying."),
      card("“Gold rises in dollars, but is flat in euros.”", 3, "Only the dollar changed."),
      card("“Rate cuts expected while inflation stays high. Gold climbs.”", 0, "Lower rates with the same inflation means lower real rates."),
      card("“Bank shares collapse. Gold and the franc surge.”", 1, "People are looking for somewhere to hide."),
      card("“Gold and the dollar both rise on war fears.”", 1, "Fear can lift both at once."),
      card("“Gold rises all year, even though real rates rose too.”", 2, "Something else was buying. Steady official buying is a common explanation."),
    ])],
    ["Size it properly", drill("gold", ["gold_move"], "Gold moves a lot. Know your dollars.", 8), quiz("gq", "Quick check", [q("A bond pays 5% and inflation is 6%. The real rate is…", ["+11%", "−1%", "+1%"], 1, "You’re losing 1% in what your money can buy."), q("Gold’s daily range is $40. You trade 0.01 lots. A normal day is worth…", ["$4", "$40", "$400"], 1, "0.01 lots is one ounce."), q("Your EUR/USD stop is 20 pips. Can you use 20 “pips” on gold too?", ["Yes", "No. Look at gold’s own ATR"], 1, "It’s a different animal.")])],
  ],
  challenge: ["Five big moves", todo("five", "Name the driver", ["Open XAUUSD on the weekly chart in MT5. Go back as far as it lets you.", "Find the five biggest moves, up or down. Write down the dates.", "For each: what were real rates, fear, central banks and the dollar doing? Search the news from that month.", "Be ready to write “I don’t know” for at least one."]), replay("trade", "Trade gold with room to breathe", ["Four trades with the practice rule. In this app a gold pip is $0.10, so a 50-pip stop is $5.", "0.01 lots with a $5 stop is exactly 0.5% of this account."], { seed: 7979, trades: 4, symbol: "XAUUSD", volPips: 10 })],
  reveal: ["Two charts, one shape", results("results", "trade", ["Were your stops outside normal noise? Gold punishes small ones.", "Tomorrow you’ll see charts with the names removed, and find out which ones are really the same."])],
  journal: ["Which of the three drivers do you think matters most right now? What makes you say so?"],
  tutor: ["what moves gold: real interest rates (interest minus inflation), fear, steady central bank buying and the dollar; gold’s bigger daily range needs its own stops. Never predict the gold price.", "What’s a real interest rate?", "Why can gold rise while the dollar rises?", "Which driver is slowest and which is fastest?"],
});
