import { guess, card, cards, catchAi, drill, explain, lesson, q, quiz } from "./build";

export const day029 = lesson(29, {
  open: ["Two traders, one trade", guess("open", "Two people take exactly the same trade, and it loses 25 pips. One loses $2.50 and the other loses $250. What was different?", ["Their entry", "Their size", "Their broker"], 1, "Same chart, same idea, same mistake. Only one of them can carry on tomorrow.", "Today you learn the sum that decides which one you are.")],
  recall: [
    q("Your stop is 25 pips away on EUR/USD and you trade 0.04 lots. What’s at risk?", ["$1", "$10", "$100"], 1, "0.04 lots is $0.40 a pip, and 25 of those is $10."),
    q("Where should a stop go?", ["Where the idea is proven wrong", "Where the loss looks small", "10 pips away, always"], 0, "Place it first, then size the trade to fit."),
    q("A close below the last higher low in an uptrend tells you…", ["to sell", "the reason to be a buyer has gone", "nothing"], 1, "It doesn’t tell you what comes next."),
  ],
  learn: [
    ["The only sum that keeps you alive", explain("sum", "Size comes last", ["Most beginners choose a size, then look for a stop. Turn it round. Choose what you can afford to lose, find where the stop belongs, and let those two decide the size."], { table: [["Step", "Example", "Result"], ["1. Risk", "0.5% of $2,000", "$10"], ["2. Stop", "Behind the last low", "25 pips"], ["3. What 1 lot would lose", "25 × $10", "$250"], ["4. Size", "$10 ÷ $250", "0.04 lots"]], after: ["Always round down. If the answer is 0.047 lots, you trade 0.04. Rounding up breaks your own limit.", "A wider stop doesn’t mean more risk. It means a smaller size."] })],
    ["When it doesn’t fit", explain("small", "Sometimes the answer is no trade", ["The smallest size is usually 0.01 lots. On a $200 account, 0.5% is $1. With a 25-pip stop, 0.01 lots would lose $2.50. That’s too much, so there’s no trade.", "Don’t squeeze the stop to make it fit. The market doesn’t know how much money you have."], { after: "This is why cent accounts exist. On one of those, 0.01 lots is a hundred times smaller." })],
  ],
  practice: [
    ["Work out the size", drill("size", ["lot_size"], "Risk in dollars, divided by what one lot would lose. Round down.", 10)],
    ["Check the machine", catchAi("catch", "$5,000 account, 1% risk, 40-pip stop on EUR/USD. What size?", 0, [["0.12 lots", "You may lose $50. One lot would lose $400. $50 ÷ $400 is 0.125, rounded down.", "Rounding down keeps you inside your limit."], ["0.13 lots", "0.125 is closer to 0.13, so I rounded.", "That would lose $52, which is over your limit. Always round down."], ["1.25 lots", "$50 divided by 40 pips is 1.25.", "That’s $1.25 a pip, not lots. One lot is $10 a pip, so this is ten times too big."]]), quiz("odd", "Awkward ones", [q("Same risk, stop twice as far away. What happens to the size?", ["It halves", "It doubles", "It stays the same"], 0, "The loss at the stop has to stay the same."), q("The smallest size risks more than your limit. What do you do?", ["Take it anyway", "Move the stop closer", "Don’t take the trade"], 2, "The stop belongs where the idea is wrong."), q("You sized a gold trade as if it were EUR/USD. What’s the danger?", ["None", "The money for each move is different, so the risk is wrong", "MT5 will fix it"], 1, "Check the contract size for each market.")])],
  ],
  challenge: ["Fifteen trades to size", cards("fifteen", "The AI sized fifteen trades. Which are wrong?", ["Work each one out before you vote. One lot of EUR/USD is $10 a pip, one lot of gold is $100 for each $1.", "At least one of them is badly wrong."], ["Right size", "Wrong size"], [
    card("$1,000, 1% risk, 20-pip stop, EUR/USD: 0.05 lots", 0, "$10 ÷ $200 is 0.05."),
    card("$2,000, 0.5%, 20 pips, EUR/USD: 0.05 lots", 0, "$10 ÷ $200."),
    card("$10,000, 1%, 50 pips, EUR/USD: 0.20 lots", 0, "$100 ÷ $500."),
    card("$500, 1%, 25 pips, EUR/USD: 0.02 lots", 0, "$5 ÷ $250."),
    card("$1,000, 1%, $5 stop, gold: 0.20 lots", 1, "One lot loses $500 on a $5 stop. $10 ÷ $500 is 0.02. This one is ten times too big."),
    card("$5,000, 0.5%, 10 pips, EUR/USD: 0.25 lots", 0, "$25 ÷ $100."),
    card("$3,000, 1%, 30 pips, EUR/USD: 0.10 lots", 0, "$30 ÷ $300."),
    card("$1,000, 0.5%, $5 stop, gold: 0.01 lots", 0, "0.01 lots loses $5, which is exactly 0.5%."),
    card("$4,000, 1%, 40 pips, EUR/USD: 0.10 lots", 0, "$40 ÷ $400."),
    card("$2,000, 1%, 15 pips, EUR/USD: 0.13 lots", 0, "$20 ÷ $150 is 0.133, rounded down."),
    card("$8,000, 0.5%, 80 pips, EUR/USD: 0.05 lots", 0, "$40 ÷ $800."),
    card("$1,500, 1%, 35 pips, EUR/USD: 0.05 lots", 1, "$15 ÷ $350 is 0.0428, so 0.04. It was rounded up."),
    card("$6,000, 0.5%, $10 stop, gold: 0.03 lots", 0, "$30 ÷ $1,000."),
    card("$10,000, 0.5%, 25 pips, EUR/USD: 0.20 lots", 0, "$50 ÷ $250."),
    card("$2,500, 1%, 50 pips, EUR/USD: 0.05 lots", 0, "$25 ÷ $500."),
  ], "Two were wrong. One was a disaster and one was a small rounding error. You need to catch both kinds.")],
  reveal: ["Ten losses in a row", explain("next", "Are you still alive?", ["At 1% each, ten losses in a row leave you with about 90% of your money. At 10% each, you’d have about 35%.", "Tomorrow you’ll live through it."])],
  journal: ["Say the four steps in your own words."],
  tutor: ["position size: risk in dollars divided by what one lot would lose at the stop, always rounded down; stop first, size last; if the smallest size risks too much, no trade.", "Why does the size come last?", "Why do we always round down?", "What do you do when 0.01 lots is too much?"],
});
