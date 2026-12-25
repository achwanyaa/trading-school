import { card, cards, catchAi, drill, explain, guess, lesson, q, quiz } from "./build";

export const day064 = lesson(64, {
  open: ["Two savings accounts", guess("open", "One bank pays 1% interest. Another pays 5%, and it’s just as safe. Where does the money go?", ["To the 1% bank", "To the 5% bank", "It stays where it is"], 1, "Money moves to where it earns more. Countries work like that too.", "When a country’s interest rate rises, big investors often want more of its money. That can lift the currency.")],
  recall: [
    q("Test 2 looked at your latest 50 trades. What did it count?", ["Profit", "Whether every rule was kept", "The number of wins"], 1, "The decision is what you control."),
    q("Which side of a pair earns or pays swap?", ["Whichever you hold overnight", "Only the buyer", "Only on weekends"], 0, "You earn on the money you hold and pay on the money you owe."),
    q("The dollar gets stronger against everything. What does EUR/USD do?", ["Goes up", "Goes down"], 1, "The dollar is second in the pair, so the price falls."),
  ],
  learn: [
    ["Who sets the rate", explain("who", "One committee, millions of people affected", ["Each country’s central bank sets a main interest rate. In America it’s the Federal Reserve, or Fed. In Kenya it’s the Central Bank of Kenya, the CBK.", "They raise it to slow down rising prices, called inflation. They cut it to help a weak economy."], { after: "In March 2022 the Fed’s rate was close to zero. By July 2023 it was above 5%. The dollar rose strongly through most of 2022, as traders saw what was coming." })],
    ["Money follows the gap", explain("gap", "It’s the difference that counts", ["If America pays 5% and Japan pays close to nothing, big investors borrow yen and hold dollars. That means selling yen and buying dollars, so USD/JPY tends to rise.", "What matters isn’t one rate. It’s the gap between two, and which way the gap is moving."], { table: [["What changes", "What often happens"], ["US rate up, euro rate unchanged", "EUR/USD tends to fall"], ["Both up by the same", "Not much, because the gap hasn’t moved"], ["Japan raises, US holds", "USD/JPY tends to fall"], ["US cuts sooner than expected", "The dollar tends to weaken"]], after: "“Tends to” is doing a lot of work here. Rates are one push among several." })],
  ],
  practice: [
    ["Up or down?", drill("moves", ["dollar_moves"], "First find the dollar in the pair. Is it first or second?", 8), quiz("gap-q", "The gap", [q("The US pays 4% and Europe pays 2%. Europe raises to 3%. What happens to the gap?", ["It widens", "It narrows", "No change"], 1, "It went from 2 points to 1, in the euro’s favour."), q("Why do central banks raise rates?", ["To help exporters", "To slow rising prices", "To earn more"], 1, "Borrowing costs more, so people spend less."), q("Both countries raise by half a point. What do you expect?", ["A big move", "Not much from rates alone"], 1, "The gap is the same.")])],
    ["Follow the chain", catchAi("catch", "The Bank of Japan raises its rate and nobody expected it. What does USD/JPY tend to do?", 0, [["Fall", "Yen now pays more than traders thought, so people want yen. The yen is second in the pair, so the price drops.", "Both steps are right: which currency gets stronger, then where it sits in the pair."], ["Rise", "Higher Japanese rates make the yen stronger, so USD/JPY goes up.", "The first half is right. But a stronger yen pushes USD/JPY down, not up."], ["Nothing", "Only American rates move USD/JPY.", "The gap has two sides."]])],
  ],
  challenge: ["Match the change to the chart", cards("match", "Five rate stories", "All simulated situations. Which way did the pair most likely go at first?", ["Up", "Down"], [
    card("EUR/USD. The Fed raises half a point. Everyone expected a quarter.", 1, "A stronger dollar, and it’s second in the pair."),
    card("USD/KES. The CBK raises sharply to defend the shilling.", 1, "Shillings pay more. In February 2024 the CBK raised to 13%, and the shilling strengthened a lot in the weeks around it, with other causes helping too."),
    card("GBP/USD. The Bank of England raises when nobody expected it.", 0, "The pound is first, so a stronger pound lifts the price."),
    card("USD/JPY. The Fed says rates will stay high for longer.", 0, "The gap stays wide, so dollars stay attractive."),
    card("AUD/USD. Australia cuts, America holds.", 1, "Holding Australian dollars now pays less."),
  ])],
  reveal: ["Rates went up and the currency fell", explain("next", "Explain that", ["It happens all the time. The bank raises, and the currency drops within a minute. Nobody made a mistake.", "Tomorrow you’ll find out why."])],
  journal: ["Explain to a friend, in two sentences, why interest rates move currencies."],
  tutor: ["interest rates and currencies: money tends to move to where it earns more, it’s the gap between two countries that counts, and central banks raise rates to slow inflation.", "Why would a higher rate lift a currency?", "Why does the gap matter more than one rate?", "Which way does USD/JPY tend to go if Japan raises, and why?"],
});
