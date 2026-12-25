import { card, cards, catchAi, drill, explain, guess, lesson, q, quiz } from "./build";

export const day066 = lesson(66, {
  open: ["The scary number", guess("open", "At exactly 8:30 in the morning in Washington, one number comes out. EUR/USD jumps 60 pips in seconds. What was it, most likely?", ["The price of oil", "US inflation or jobs", "A football score"], 1, "Those two shape what the Fed does next, and the Fed shapes the dollar.", "In Nairobi that’s 4:30 pm in winter and 3:30 pm in summer.")],
  recall: [
    q("A bank raises by less than expected. The currency tends to…", ["rise", "fall", "do nothing"], 1, "It’s a disappointment against what was priced in."),
    q("“Dovish” means leaning to…", ["higher rates", "lower rates"], 1, "Soft."),
    q("On a calendar, which two numbers do you compare?", ["Previous and actual", "Forecast and actual", "Previous and forecast"], 1, "The difference is the surprise."),
  ],
  learn: [
    ["Inflation: CPI", explain("cpi", "How fast prices are rising", ["CPI is the consumer price index. It follows the price of a basket of everyday things. If it’s 3%, the basket costs 3% more than a year ago.", "Higher than expected makes high rates more likely, so the currency tends to rise. Lower than expected does the opposite."], { after: ["In November 2022, US inflation came out at 7.7% when about 7.9% was expected. That’s still very high. But it was lower than feared, and the dollar dropped sharply that day.", "Traders also watch “core” CPI, which leaves out food and energy because they jump around."] })],
    ["Jobs", explain("nfp", "The first Friday of most months", ["The US jobs report shows how many jobs were added, the unemployment rate and how fast pay is rising. The jobs number is often called NFP, for non-farm payrolls.", "Strong jobs and rising pay can push prices up, so the Fed may keep rates high. Weak jobs do the opposite."], { table: [["Number", "Higher than expected", "Lower than expected"], ["New jobs", "Dollar tends to rise", "Dollar tends to fall"], ["Pay growth", "Dollar tends to rise", "Dollar tends to fall"], ["Unemployment rate", "Dollar tends to fall", "Dollar tends to rise"]], after: "Unemployment is the odd one out. A higher number there is bad news." })],
  ],
  practice: [
    ["Read the surprise", drill("read", ["surprise"], "Forecast against actual. Nothing else.", 10)],
    ["When they disagree", catchAi("catch", "US jobs beat expectations, but unemployment rose and pay growth was weak. What will the dollar do?", 2, [["Rise", "More jobs than expected is good for the dollar.", "That’s one of three numbers, and the other two say the opposite."], ["Fall", "Two against one, so it falls.", "It isn’t a vote. Traders may care most about any one of them that day."], ["Nobody can say", "The parts disagree, so expect a jump both ways. It’s a good moment to have no trade.", "Mixed reports often go one way and then reverse. Staying out is a real answer."]]), quiz("nums", "Quick check", [q("Inflation is 7%, and 7.4% was expected. The currency tends to…", ["rise, because 7% is high", "fall, because it’s lower than expected"], 1, "The surprise matters, not the size."), q("Unemployment comes out higher than expected. The dollar tends to…", ["rise", "fall"], 1, "A weaker economy makes rate cuts more likely."), q("What’s core inflation?", ["Inflation without food and energy", "Inflation in the capital", "The highest number of the year"], 0, "Those two jump around a lot.")])],
  ],
  challenge: ["Ten releases to sort", cards("sort", "Good, bad or no surprise for the dollar?", "Made-up numbers in the style of real ones.", ["Good for the dollar", "Bad for the dollar", "No real surprise"], [
    card("CPI: forecast 3.1%, actual 3.5%", 0, "Hotter than expected, so rates may stay high."),
    card("New jobs: forecast 180k, actual 90k", 1, "Half of what was expected."),
    card("Unemployment: forecast 4.1%, actual 4.1%", 2, "Exactly as expected."),
    card("Core CPI: forecast 0.3%, actual 0.1%", 1, "Prices are cooling faster."),
    card("Pay growth: forecast 0.3%, actual 0.5%", 0, "Faster pay can mean faster prices."),
    card("Unemployment: forecast 4.0%, actual 4.4%", 1, "A higher number is worse here."),
    card("CPI: forecast 2.4%, actual 2.4%", 2, "Priced in."),
    card("New jobs: forecast 150k, actual 260k", 0, "Much stronger."),
    card("CPI: forecast 6.0%, actual 5.6%", 1, "Still high, but lower than expected."),
    card("New jobs: forecast 170k, actual 174k", 2, "Close enough that nobody cares."),
  ])],
  reveal: ["One word moved the market", explain("next", "Which one?", ["Central banks choose every word. Changing “patient” to “ready to act” can move a currency more than a release.", "Tomorrow you’ll learn to read them."])],
  journal: ["Which release will you be most careful around, and what time is it in Nairobi?"],
  tutor: ["CPI and US jobs data: compare the actual number with the forecast; hotter inflation or stronger jobs tend to lift the dollar; higher unemployment does the opposite; mixed reports are unpredictable.", "Why can 7.7% inflation make the dollar fall?", "Why is the unemployment number the odd one out?", "What do you do when the numbers disagree?"],
});
