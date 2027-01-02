// A second version of each quiz, so two people at one laptop never get the same questions. Same topics, different questions.
// The key is the id of the quiz. The star marks the right answer. Day 1 has none, because it was taught before this existed.
// Once a day has been taught, never reorder or remove a line: saved answers point to its place in the list. Add new ones at the end.

export type SecondQuestion = [text: string, options: string[], why: string];

export const SECOND: Record<string, SecondQuestion[]> = {
  "d2-recall": [
    ["EUR/USD shows 1.0950 / 1.0952. You press Sell. What price do you get?", ["*1.0950", "1.0952", "1.0951"], "You sell at the lower price, the bid."],
    ["What is one pip worth on 0.10 lots of EUR/USD?", ["$0.10", "*$1.00", "$10.00"], "0.10 lots is 10,000 units. Times 0.0001 is $1."],
    ["You buy EUR/USD at 1.1020 and price goes to 1.1005. What happened?", ["You gained 15 pips", "You lost 1.5 pips", "*You lost 15 pips"], "You bought, and it fell by 0.0015. That’s 15 pips."],
  ],
  "d3-recall": [
    ["0.10 lots of EUR/USD at 1.1000 with 1:500 leverage. What deposit is held?", ["*$22", "$220", "$2.20"], "The trade is worth $11,000. Divide by 500."],
    ["You keep the same leverage and double your size. What happens to a pip’s value?", ["Nothing", "*It doubles", "It halves"], "Size decides what a pip is worth."],
    ["Margin is $200 and equity is $300. What’s the margin level?", ["67%", "*150%", "500%"], "Equity divided by margin: 300 ÷ 200."],
  ],
  "d4-recall": [
    ["The spread is 2 pips. You trade 0.50 lots of EUR/USD. What does the spread cost?", ["$1", "$20", "*$10"], "0.50 lots is $5 a pip. Times 2."],
    ["Commission is $7 a lot. You trade 0.20 lots. What do you pay?", ["*$1.40", "$7", "$14"], "0.20 times $7."],
    ["You open and close a trade on the same afternoon. How much swap do you pay?", ["One night", "*None", "Three nights"], "Swap is only for holding overnight."],
  ],
  "d5-recall": [
    ["USD/JPY goes from 151.20 to 150.95. How many pips is that?", ["2.5 pips", "250 pips", "*25 pips"], "A yen pip is 0.01, and 0.25 is 25 of them."],
    ["You sold 0.05 lots of gold and it falls $4. What happened?", ["*You made $20", "You lost $20", "You made $2"], "0.05 lots is 5 ounces. Times $4, and you wanted it to fall."],
    ["Two brokers: one has a 1.2-pip spread and no commission. The other has 0.2 pips and $7 a lot. Which is cheaper on EUR/USD?", ["*The second, by a little", "The first, by a lot", "They cost the same"], "$7 a lot is 0.7 pips. Plus 0.2 is 0.9."],
    ["You use lower leverage and keep the same size. What changes?", ["Your profit on each pip", "*More deposit is held", "The spread"], "Leverage only changes the deposit."],
  ],
  "d8-where": [
    ["Price is 1.1000. Where does a sell limit go?", ["*Above 1.1000", "Below 1.1000", "Exactly at 1.1000"], "You want to sell at a better price, and for a seller that’s higher."],
    ["Price is 1.1000. Where does a buy stop go?", ["Below 1.1000", "*Above 1.1000", "Anywhere"], "You’re waiting for proof that price is rising."],
    ["You placed a limit order an hour ago. When do you start paying the spread?", ["When you place it", "*When it fills", "At midnight"], "A waiting order isn’t a trade yet."],
  ],
  "d9-trail-q": [
    ["You sell at 1.1000 with a 20-pip trailing stop. Price falls to 1.0950, then rises. Where are you closed?", ["1.0950", "*1.0970", "1.1020"], "20 pips above the lowest price it reached."],
    ["Your internet drops for an hour. What happens to an MT5 trailing stop?", ["It keeps following", "*It stays where it last was", "It closes the trade"], "The program moves it, and the program is offline."],
    ["Price never goes your way at all. What does a 20-pip trailing stop do?", ["*The same as a normal 20-pip stop", "It protects you better", "It moves further away"], "It only ever moves closer, and only when price goes your way."],
  ],
  "d10-hours": [
    ["It’s January. When are London and New York both open, in Nairobi time?", ["9 am to 1 pm", "*4 pm to 8 pm", "9 pm to 1 am"], "New York opens at 4 pm and London closes at 8 pm."],
    ["In July, London opens at 10 am in Nairobi, not 11. Why?", ["*Europe has moved its clocks forward", "Kenya has moved its clocks back", "Banks start early in summer"], "Kenya’s clocks never change."],
    ["Late on Friday evening the spread is wide. What’s the sensible thing to do?", ["Trade bigger to cover it", "*Leave it until Monday", "Use a market order quickly"], "Few people are trading, and the weekend is coming."],
  ],
  "d11-find": [
    ["You want to see all the prices you follow in one list. Where do you look?", ["*Market Watch", "The Journal", "History"], "It lists the symbols with their bid and ask."],
    ["You want to check what size you’re about to trade. Where is it?", ["The Specification", "History", "*The New Order window"], "Check the size there every time, before you press."],
    ["Where do you see a trade that’s open right now?", ["History", "*The Trade tab", "The Journal"], "It shows open trades and waiting orders."],
  ],
  "d13-wrap": [
    ["A sell limit goes…", ["*above the price now", "below the price now", "at the price now"], "A better price for a seller is a higher one."],
    ["You sold at 1.1000 with a stop at 1.1030 on 0.10 lots. What’s at risk?", ["$3", "*$30", "$300"], "30 pips at $1 each."],
    ["Your stop is at 1.0980. News comes out and price jumps from 1.0990 to 1.0960. Where are you closed?", ["At 1.0980", "*Around 1.0960", "You aren’t closed"], "A stop fills at the next price there is."],
    ["New York opens at about what time in Nairobi in January?", ["11 am", "8 pm", "*4 pm"], "That’s 8 am in New York."],
    ["Someone online promises 10% a week, guaranteed. What does that tell you?", ["They’re very good", "*It’s a scam", "You should start small with them"], "Nobody can guarantee a return in a market."],
  ],
  "d15-fit": [
    ["How many 5-minute candles fit in one hourly candle?", ["5", "*12", "60"], "60 ÷ 5."],
    ["A candle looks strong with ten minutes left. What should you do?", ["Act before it’s too late", "*Wait until it closes"], "Its shape can still change completely."],
    ["Your target is 5 pips and the spread is 1. On a 50-pip target the spread is also 1. Which trade pays more of its target in costs?", ["*The 5-pip one", "The 50-pip one", "Both the same"], "One fifth, against one fiftieth."],
  ],
  "d16-say": [
    ["Highs: 1.2090, 1.2060, 1.2035. Lows: 1.2050, 1.2020, 1.1990. What is it?", ["Up", "*Down", "Sideways"], "Lower highs and lower lows."],
    ["Highs: 1.0920, 1.0955, 1.0990. Lows: 1.0890, 1.0925, 1.0960. What is it?", ["*Up", "Down", "Sideways"], "Higher highs and higher lows."],
    ["Highs: 1.1050, 1.1030. Lows: 1.1000, 1.1015. What is it?", ["A clean downtrend", "A clean uptrend", "*Neither. The swings are getting smaller"], "Lower highs but higher lows. The two don’t agree."],
  ],
  "d17-flipq": [
    ["Support at 1.0900 breaks. Price closes at 1.0870, then climbs back to 1.0898. What might 1.0900 be now?", ["Still support", "*Resistance", "Nothing"], "A floor that breaks often becomes a ceiling."],
    ["A level has turned price four times. Can it still break?", ["No, it’s proven", "*Yes, any time"], "A level is a place to watch, not a wall."],
    ["Your chart has fourteen lines on it. What’s the problem?", ["*Price is always near one, so they tell you nothing", "You need a bigger screen", "There’s no problem"], "Keep the few that are clear."],
  ],
  "d18-order": [
    ["What is the daily chart for?", ["*Choosing the direction", "Timing the entry", "Checking the spread"], "Big picture first."],
    ["Daily is up. Hourly is up. The 5-minute is dipping. What is that?", ["A reason to sell", "*Possibly a good place to get in with the trend", "A broken trend"], "A small dip inside a bigger rise."],
    ["Daily is down and hourly is down. What should you be looking for?", ["Buys", "*Sells", "Either one"], "Trade with the bigger picture, not against it."],
  ],
  "d20-wrap": [
    ["A candle’s body runs between which two prices?", ["High and low", "*Open and close", "Bid and ask"], "The wicks show the high and the low."],
    ["Higher highs and higher lows is…", ["a downtrend", "a range", "*an uptrend"], "Each swing ends higher than the last."],
    ["Price closes 30 pips above resistance. What might that area be next?", ["*Support", "Resistance again", "Nothing changes"], "An old ceiling often becomes a floor."],
    ["Five green candles in a row. The next one is…", ["bound to be red", "bound to be green", "*still close to a coin flip"], "Candles don’t remember."],
    ["Your stop is exactly on the support line. What’s the risk?", ["*A small poke through the line takes you out", "It’s too far away", "There’s none"], "Put it just beyond the level, not on it."],
  ],
  "d22-name": [
    ["Downtrend. Price closes below the last swing low. What’s that called?", ["Change of character", "*Break of structure", "A false break"], "The trend carries on in its own direction."],
    ["Downtrend. Price closes above the last lower high. What has changed?", ["The market will now rise", "Nothing", "*The reason to be a seller has gone"], "It’s a warning, not a promise."],
    ["A candle closes two pips beyond the last higher low. Broken, by our rule?", ["*Yes, it closed beyond", "No, two pips is too little"], "The rule is a close beyond. It doesn’t ask how far."],
    ["In an uptrend, which level would show the first crack?", ["*The last higher low", "The last higher high", "The low of the day"], "A close below it ends the run of higher lows."],
  ],
  "d23-plan": [
    ["Price breaks a floor. What’s the patient way to sell?", ["*Wait for a close below, then for price to come back and fail", "Sell the first tick below it", "Buy at once"], "You miss some, but you skip many traps."],
    ["You waited for the retest and price never came back. What now?", ["Chase it", "*Let it go", "Double the size on the next one"], "No setup, no trade. There’ll be others."],
    ["Price pokes above yesterday’s high, hits lots of stops, then falls back inside. What was it?", ["*A false break", "A break of structure", "A new uptrend"], "It never closed beyond the level."],
  ],
  "d25-clear": [
    ["“Sell when buyers look tired.”", ["A rule", "*A feeling"], "Tired how? Two people would see two different things."],
    ["“Close every trade by 8 pm on Friday.”", ["*A rule", "A feeling"], "Anyone could follow it."],
    ["“Use a stop that’s big enough.”", ["A rule", "*A feeling"], "Big enough for what? Name the distance."],
    ["“Risk 0.5% on each trade, and stop after two losses in a day.”", ["*A rule", "A feeling"], "Numbers a stranger could check."],
  ],
  "d29-odd": [
    ["Same risk, stop half as far away. What happens to the size?", ["It halves", "*It doubles", "It stays the same"], "Half the distance allows twice the size for the same money."],
    ["The sum gives 0.0378 lots and the step is 0.01. What do you trade?", ["*0.03", "0.04", "0.05"], "Always round down, or you risk more than you said."],
    ["You sized with the balance from last month, before a losing run. What’s wrong?", ["Nothing", "*You’re risking a bigger share than you think", "You’re risking less"], "The account is smaller now, so the same money is a bigger percent."],
  ],
  "d30-three": [
    ["You risk 2% a trade and lose five in a row. About how far down are you?", ["2%", "*Nearly 10%", "50%"], "Each loss is 2% of what’s left, so a little under 10%."],
    ["The account went $1,000, $1,200, $900. What’s the drawdown?", ["10%", "*25%", "30%"], "From the highest point: 300 out of 1,200."],
    ["Why are big losses so much worse than small ones?", ["The broker charges more", "*The gain you need to get back grows faster than the loss", "They aren’t"], "Lose 10% and you need 11%. Lose 50% and you need 100%."],
  ],
  "d34-wrap": [
    ["You may lose $20 and your stop is 40 pips on EUR/USD. What size?", ["*0.05 lots", "0.20 lots", "0.50 lots"], "$20 ÷ 40 is $0.50 a pip, and that’s 0.05 lots."],
    ["A 20% fall needs a gain of about…", ["20%", "*25%", "40%"], "20 ÷ 80."],
    ["You risk 10% and lose seven in a row. About what’s left?", ["30%", "*48%", "70%"], "0.9 seven times over. Nearly half is gone."],
    ["Where should the stop come from?", ["Your lucky number", "*The chart", "The size you’d like to trade"], "Stop from the chart, then size from the stop."],
    ["Selling EUR/USD and buying USD/JPY are both mostly…", ["bets on a weaker dollar", "not related to the dollar", "*bets on a stronger dollar"], "In both, you end up holding dollars."],
  ],
  "d37-fix": [
    ["Costs are 2 pips. Which stop makes them hurt least?", ["5 pips", "*40 pips", "15 pips"], "2 ÷ 40 is 0.05R. On 5 pips it’s 0.4R."],
    ["You halve your lot size. What happens to the cost in R?", ["It halves", "It doubles", "*Nothing"], "The cost and the risk shrink together."],
    ["The average is +0.20R before costs, with a 10-pip stop. What total cost kills it?", ["*2 pips", "0.2 pips", "20 pips"], "0.20 × 10 pips."],
  ],
  "d38-broken": [
    ["A system wins half the time. Over 200 trades, is a run of six losses strange?", ["Yes, something’s broken", "*No, expect at least one", "It’s impossible"], "Long runs turn up in ordinary luck more than people think."],
    ["You’re down 9%. The worst fall in 100 futures was 14%. Every rule was kept. What now?", ["*Carry on as planned", "Change the system", "Double the risk"], "It’s inside what you expected."],
    ["After 15 trades you’re losing. What can you say about the system?", ["It doesn’t work", "*Not much yet", "It’s about to win"], "15 trades are mostly luck."],
  ],
  "d48-wrap": [
    ["Your partner follows your rule and finds a different trade. What needs to change?", ["Your partner", "*The words of the rule", "The market"], "If two people read it differently, it isn’t finished."],
    ["What’s the fairest way to collect examples of your setup?", ["Pick the clearest ones", "*Go through the chart from left to right and take every one", "Look for the winners"], "Skipping the ugly ones makes any rule look good."],
    ["Your setup is there, but the spread is over your limit. What do you do?", ["Take it, the setup is good", "*Stay out and note it down", "Take half the size"], "The rulebook has already decided."],
    ["You change one rule. What happens to your old results?", ["They still count", "*They belong to the old version", "They get better"], "A new version starts counting from zero."],
  ],
  "d50-read": [
    ["A trade won 1R. At its worst it was −0.8R. What do you write as its worst point?", ["+1R", "0", "*−0.8R"], "That’s how close it came to the stop."],
    ["Most of your winners never went worse than −0.3R. What might that tell you?", ["*Your stop may be wider than it needs to be", "You need a bigger size", "Your target is wrong"], "Worth testing. Don’t just change it."],
    ["Which line helps you most in three months?", ["“Bad trade”", "“Market was stupid”", "*“Entered before the close, rule 2 broken”"], "It says what happened and which rule it was."],
  ],
  "d55-wrap": [
    ["You skipped the journal for three trades. What do you do?", ["*Write what you still know, and mark it as late", "Make up the details", "Forget them"], "Honest gaps are better than invented notes."],
    ["MAE tells you…", ["your average entry", "*how far a trade went against you at its worst", "the daily range"], "It helps you judge your stop."],
    ["Price is about to touch your level, but the rule needs a close. You…", ["*wait for the close", "enter a little early"], "Early is a different trade from the one you tested."],
    ["Your ghost made +6R and you made +2R. What does that show?", ["The system is bad", "*Breaking rules cost you 4R", "You were unlucky"], "Same market, same rules. Only the decisions differ."],
  ],
  "d60-sums": [
    ["Phase one: 50%. Phase two: 60%. What’s the chance of passing both?", ["110%", "55%", "*30%"], "0.5 × 0.6."],
    ["A 10% chance of passing and an $80 fee. What’s the average cost of one pass?", ["$80", "*$800", "$88"], "80 ÷ 0.10."],
    ["The limit is 10% in all. You risk 2% a trade. How many losses in a row end it?", ["Ten", "*About five", "Two"], "Five losses of 2% is about 10%."],
  ],
  "d64-gap-q": [
    ["The US pays 5% and Japan pays 0.5%. The US cuts to 4.5%. What happens to the gap?", ["It widens", "*It narrows", "No change"], "From 4.5 points to 4."],
    ["Why do central banks cut rates?", ["*To help a weak economy", "To slow rising prices", "To make the currency stronger"], "Cheaper loans help people spend and build."],
    ["One country raises and the other stays the same. Which currency tends to gain?", ["*The one that raised", "The one that stayed", "Neither, ever"], "Money likes to go where it earns more. It’s a tendency, not a rule."],
  ],
  "d65-why": [
    ["The bank keeps rates the same, and the currency jumps up. What’s the most likely reason?", ["A mistake", "*Traders had expected a cut", "Rates don’t matter"], "No change can be a surprise too."],
    ["A number comes out exactly as expected. What usually happens?", ["A big move up", "*Not much", "A big move down"], "It was already in the price."],
    ["What does dovish mean?", ["Leaning to higher rates", "*Leaning to lower rates", "Undecided"], "Doves are soft, hawks are tough."],
  ],
  "d66-nums": [
    ["Inflation is 3%, and 2.7% was expected. The currency tends to…", ["*rise, because it’s higher than expected", "fall, because 3% is low"], "Higher than expected makes high rates more likely."],
    ["Far more new jobs than expected. The dollar tends to…", ["*rise", "fall"], "A strong economy makes rate cuts less likely."],
    ["Why do traders look at core inflation?", ["It’s always lower", "*Food and energy jump around and hide the trend", "It comes out first"], "Take out the jumpy parts and you see the direction."],
  ],
  "d69-wrap": [
    ["A country reports strong growth, exactly as expected. What do you expect from its currency?", ["A strong rise", "*Little reaction", "A crash"], "Good news that everyone knew isn’t news."],
    ["Who sets interest rates for the euro?", ["The Federal Reserve", "Each country for itself", "*The European Central Bank"], "One bank for all the countries that use it."],
    ["Your outlook has been proven wrong by the thing you wrote down. What do you do?", ["*Drop it, and write why", "Hold on, it may come back", "Change what would prove it wrong"], "That’s why you wrote it down first."],
    ["Inflation lower than expected tends to…", ["lift the currency", "*weaken the currency"], "It makes rate cuts more likely."],
    ["Your outlook says the dollar should rise, but your setup isn’t there. You…", ["buy dollars anyway", "*don’t trade"], "An outlook is a view. The setup is the reason to trade."],
  ],
  "d71-time": [
    ["A release is at 18:00 UTC. What time is it in Nairobi?", ["*9 pm", "3 pm", "8 pm"], "Nairobi is three hours ahead of UTC."],
    ["It’s 4 pm in Nairobi. What is it in UTC?", ["7 pm", "*1 pm", "12 noon"], "Take away three hours."],
    ["US jobs are out at 8:30 am in Washington. In January, Washington is 8 hours behind Nairobi. When is it here?", ["12:30 am", "3:30 pm", "*4:30 pm"], "8:30 plus eight hours."],
  ],
  "d72-sums": [
    ["0.20 lots of EUR/USD, 15-pip stop. Price jumps and you’re filled 30 pips away. What did you lose?", ["$30", "*$60", "$6"], "30 pips at $2 a pip. Twice what you planned."],
    ["You place a buy stop above and a sell stop below, just before the news. What can go wrong?", ["*Both can fill, and both can lose", "Nothing, one must win", "The broker cancels them"], "Price often jumps both ways in the first seconds."],
    ["Your open trade is in profit ten minutes before a big release. Which choice is honest?", ["Hope for the best", "*Do what your rulebook says about news", "Add to it"], "Decide the rule on a calm day, not in the last ten minutes."],
  ],
  "d73-swap-q": [
    ["Swap is −$0.80 a night on 0.10 lots. What do you pay for 20 nights?", ["$8", "$1.60", "*$16"], "0.80 × 20."],
    ["You hold the currency that pays more. Does the swap have to be positive?", ["Yes, always", "*No. The broker’s slice can eat it"], "Check the real number in the Specification."],
    ["You’ve earned $90 in swap and the price has moved against you by $140. Where are you?", ["Up $90", "*Down $50", "Up $230"], "Count both. The price usually matters more."],
  ],
  "d74-crowd": [
    ["Speculators hold 150,000 contracts long euro and 145,000 short. What is it?", ["Crowded long", "*Balanced", "Crowded short"], "The two sides are about even."],
    ["Everyone is short yen, and the yen starts to rise fast. Why can it speed up?", ["*Those who are short must buy to get out", "The bank closes the market", "It can’t"], "Their buying pushes it higher still."],
    ["The report shows a crowded trade. Do you trade against it today?", ["Yes, at once", "*Not for that reason alone"], "Crowded can stay crowded for months."],
  ],
  "d76-wrap": [
    ["A release comes out and the spread is 9 pips. What’s the sensible move?", ["Enter before it gets worse", "*Wait until it’s back to normal"], "You’d start 9 pips behind."],
    ["The carry trade earns a little each day. When does it usually lose a lot?", ["*When markets get scared", "On quiet days", "On Wednesdays"], "Everyone leaves through the same door at once."],
    ["The COT report comes out on Friday. Which day are its numbers from?", ["Friday", "*Tuesday", "Next Monday"], "So it’s already a few days old."],
    ["Your rulebook says no trades 30 minutes either side of big news. A perfect setup appears 10 minutes before. You…", ["take it, it’s perfect", "*leave it"], "The rule was written for exactly this moment."],
  ],
  "d79-gq": [
    ["A bond pays 4% and inflation is 2.5%. The real rate is…", ["+6.5%", "*+1.5%", "−1.5%"], "4 minus 2.5."],
    ["Real rates rise sharply. Gold tends to…", ["rise", "*fall", "stand still"], "Gold pays no interest, so waiting in cash looks better."],
    ["Gold moves $25 against you on 0.02 lots. What did you lose?", ["$5", "$500", "*$50"], "0.02 lots is 2 ounces. Times $25."],
  ],
  "d80-mean": [
    ["Correlation is +0.9. You buy one and sell the other. What happens most days?", ["*They mostly cancel out", "You win twice", "You lose twice"], "They move together, and you’re on both sides."],
    ["Correlation is 0. You risk 1% on each of two trades. The risk together is about…", ["2%", "*1.4%", "0%"], "With no link it grows with the square root: √2 is 1.41."],
    ["Two lines both went up last year. Does that mean they’re linked?", ["Yes", "*No. Look at their day-to-day moves"], "Two things can rise for completely different reasons."],
  ],
  "d85-think": [
    ["64 people each guess six coin flips. About how many get all six right?", ["None", "*About one", "About ten"], "1 in 64, so about one of them. Skill has nothing to do with it."],
    ["A channel posts only its winners. What can you work out from that?", ["*Nothing about how good it is", "That it wins a lot", "That it’s honest"], "You need the losers too."],
    ["Your first 20 trades made +8R. What’s the sensible reaction?", ["Raise the risk", "*Carry on, and keep counting"], "20 trades can’t tell skill from luck."],
  ],
  "d86-count": [
    ["You go from 100 trades to 400. The luck line goes up by…", ["300%", "*100%", "nothing"], "The square root of 4 is 2, so it doubles."],
    ["144 trades made +30R. Is that past the luck line?", ["*Yes, the line is 24R", "No, the line is 72R"], "√144 is 12. Times two is 24."],
    ["You drop the five worst trades from your records. What have you got now?", ["A cleaner record", "*A record of nothing"], "You can’t choose the trades after seeing the results."],
  ],
  "d90-wrap": [
    ["A book interviews ten rich traders. Who’s missing?", ["*Everyone who did the same things and lost", "Nobody"], "You only meet the ones who made it."],
    ["You have 100 trades and want a range that’s half as wide. How many do you need?", ["200", "*400"], "Four times as many."],
    ["Your range for the average trade runs from −0.05R to +0.25R. What can you say?", ["It works", "*It may work, but zero is still possible"], "The range still includes no edge at all."],
    ["Take out the best trade and the system is flat. That means…", ["*the evidence is weak", "you’re patient"], "One trade did all the work."],
  ],
  "d94-split-q": [
    ["You looked at the unseen years and then changed a rule. Those years are now…", ["still unseen", "*part of the building", "better"], "You’ve learned from them, so they can’t judge you any more."],
    ["Why must the test years come after the building years?", ["*In real life you only know the past", "They’re easier to download", "It doesn’t matter"], "Testing on the past with rules from the future is cheating by accident."],
    ["Good on the building years, poor on the unseen ones. What’s most likely?", ["Bad luck with the data", "*The rules were fitted to the past", "The unseen years were wrong"], "That’s what the test is for."],
  ],
  "d95-first": [
    ["The AI writes a backtest and leaves out the spread. What happens to the result?", ["*It looks better than it should", "It looks worse", "Nothing"], "Every trade gets a free ride."],
    ["Your rule says “enter at the close”. The code enters at the open of the same candle. What’s wrong?", ["It’s a little late", "*It uses a price from before the signal existed"], "It knows the future."],
    ["What should you give the AI before it writes any code?", ["*The full rulebook, with every number in it", "A chart you like", "Last month’s profit"], "Whatever you leave out, it will make up."],
  ],
  "d97-wrap": [
    ["Your tester uses only the open, high, low and close. Which systems does that hurt most?", ["*Ones with tiny stops and targets", "Ones that hold for weeks"], "It has to guess what happened inside each candle."],
    ["Best setting: 20. At 19 and 21 it loses money. What does that tell you?", ["20 is perfect", "*It’s probably luck"], "A real effect doesn’t vanish one step away."],
    ["The backtest made 300 trades in 2020 and 4 since. What do you check first?", ["*Whether the data or a filter broke", "Whether to raise the risk"], "Something changed, and it may not be the market."],
    ["A backtest is good. What comes next?", ["Real money", "*A demo run with the same rules"], "The past was the easy part."],
  ],
  "d99-say": [
    ["Why shuffle the order of your trades?", ["To find a better order", "*To see how bad the falls could have been with the same trades"], "You only lived through one of many possible orders."],
    ["Shuffled, the 95th worst fall is 24%. You can only accept 12%. What do you do?", ["Hope for a good order", "*Halve the risk", "Stop shuffling"], "Half the risk is about half the fall."],
    ["Your backtest has only 20 trades. Does shuffling fix that?", ["Yes", "*No. It only mixes the same 20"], "No trick makes more evidence out of the same trades."],
  ],
  "d102-when": [
    ["Two losses in a row, every rule kept.", ["Raise", "*Keep", "Cut"], "Two losses are ordinary."],
    ["You’ve broken three rules this week.", ["Raise", "Keep", "*Cut"], "Lower the risk until the rules come back."],
    ["Ten trades in, and you’re bored with small size.", ["Raise a little", "*Keep", "Double it"], "Boredom isn’t evidence."],
  ],
  "d104-wrap": [
    ["Two plans have the same average. One falls 10% at worst, the other 35%. Which is easier to stick to?", ["The 35% one", "*The 10% one"], "Most people give up in the middle of a deep fall."],
    ["−20% then +20% is…", ["0%", "*−4%"], "0.8 × 1.2 is 0.96."],
    ["Full Kelly says 20%. What do careful traders use?", ["20%", "40%", "*A small part of it"], "A wrong win rate makes full Kelly far too big."],
    ["When do you decide how far you’ll let the account fall?", ["*Before you start", "When it hurts"], "In the middle of a fall, nobody thinks clearly."],
  ],
  "d107-do": [
    ["Low memory, one big shock. The forecast…", ["stays raised for weeks", "*is back to normal within days"], "With a short memory, storms fade fast."],
    ["Five very quiet days in a row. The forecast for tomorrow…", ["*drops below its usual level", "jumps, because a storm is due"], "Quiet feeds into it the same way storms do."],
    ["The forecast is 80 pips. Price moves 130. Was the model broken?", ["Yes", "*No. Some days are much bigger than typical"], "It names a typical size, not a limit."],
  ],
  "d111-wrap": [
    ["The forecast says 110 pips for tomorrow. What does it say about direction?", ["Up", "*Nothing"], "How far, never which way."],
    ["ATR goes from 60 to 120 pips. To keep the same risk, your size should…", ["*halve", "double"], "Twice the move, half the size."],
    ["Why is volatility easier to forecast than direction?", ["*It comes in waves, so today says something about tomorrow", "Banks publish it"], "Calm follows calm, and storms follow storms."],
    ["Tomorrow is election day, and the last month was calm. The model will probably guess…", ["*too low", "too high"], "It can’t see the calendar. You can."],
  ],
  "d115-edges": [
    ["Your edge is 0.8 pips after costs. Slippage turns out to be 1 pip more than you thought. What’s left?", ["0.8 pips", "*Less than nothing", "1.8 pips"], "0.8 minus 1 is −0.2 pips a trade."],
    ["80 trades made +12R. The best two made +14R. Without them?", ["Still +12R", "*−2R from 78 trades"], "12 minus 14. Two trades were the whole story."],
    ["Move the entry by one candle and the profit disappears. Your verdict?", ["*Fragile", "Precise"], "In real life you’ll often be a little late."],
  ],
  "d116-who": [
    ["“Banks must buy at month end, so we buy the day before.” What’s good about that idea?", ["*It gives a reason you can test", "It’s certain to work", "It’s about banks"], "A reason tells you what to look for, and when it should stop."],
    ["Your friend tries to break your idea and succeeds. What do you say?", ["*Thank you", "You did it wrong"], "They’ve just saved you money."],
    ["You drop an idea after a fair test. What do you write down?", ["Nothing", "*What you tested and why it failed"], "Or you’ll test it again in three months."],
  ],
  "d121-place": [
    ["Which program do you write an EA in?", ["*MetaEditor", "Market Watch", "A browser"], "It comes with MT5."],
    ["Your laptop goes to sleep with a trade open. What does the EA do?", ["Carries on", "*Nothing until it wakes"], "A sleeping laptop runs no programs."],
    ["Who holds your stop loss while your laptop is off?", ["The EA", "*The broker"], "That’s why every order should carry its stop."],
  ],
  "d122-zero": [
    ["You take out the PositionsTotal line. What could happen?", ["*It could buy again and again", "It would never buy"], "That line is what stops it opening a second trade."],
    ["You’re filled at 1.10200. Where’s the target?", ["1.10400", "*1.10600", "1.12200"], "The stop is 20 pips away, and the target is twice as far."],
    ["Which line could you change without touching the code?", ["*input double Lots", "if (close > top)", "trade.Buy(…)"], "An input shows up in the settings window."],
  ],
  "d123-read": [
    ["Balance $2,000, risk 1%. What’s “money”?", ["$2", "*$20", "$200"], "2,000 × 1 ÷ 100."],
    ["The stop gets twice as wide. What does LotsFor give back?", ["*About half the size", "Twice the size", "The same size"], "lossPerLot doubles, and it’s what you divide by."],
    ["Why does it ask for SYMBOL_VOLUME_STEP?", ["To find the spread", "*So the size is one the broker accepts"], "Most brokers only take steps of 0.01."],
  ],
  "d124-warm": [
    ["“if (hour > 20) return;” should stop new trades from 8 pm. What happens at 8:30 pm?", ["It stops", "*It still trades"], "At 8:30 the hour is 20, and 20 isn’t more than 20."],
    ["A buy order with its target below the entry is…", ["right", "*wrong"], "A buy wants price to rise."],
    ["A bot sends an order on every tick while the signal is true. What’s missing?", ["*A check that it has already traded this signal", "A faster server"], "Without it, one signal can become fifty orders."],
  ],
  "d125-wrap": [
    ["You made money this week by breaking two rules. How did you do?", ["Well", "*Badly"], "The money was luck. The habit will cost you later."],
    ["Your first real loss feels much worse than a demo one. What helps most?", ["*A size so small that you can stay calm", "Trading again at once to win it back"], "That’s the point of starting tiny."],
    ["You have one great week. What does the growth plan say about size?", ["Double it", "*Whatever it said before the week"], "It asks for many clean trades, not one good week."],
    ["“Buy when it’s clearly going up.” Why can’t a bot use this?", ["It’s too slow", "*“Clearly” isn’t a number"], "A machine does exactly what it’s told, and nothing else."],
  ],
  "d128-check": [
    ["Your bot and your hand test disagree on one trade out of five. What do you do?", ["Ignore it, four were right", "*Find out why before anything else"], "One difference means one of them is doing something you don’t know about."],
    ["You change two things and the result gets worse. What do you know?", ["*Not which one did it", "That both were bad"], "One change at a time."],
    ["The tester shows no trades at all. What’s a sensible first step?", ["Loosen all the rules", "*Print each check to see which one says no"], "Let the log tell you where it stops."],
  ],
  "d132-wrap": [
    ["The bot does something the spec doesn’t mention. Who’s wrong?", ["The bot", "*The spec, until you’ve decided"], "Decide, write it down, then fix the code."],
    ["What belongs in the log when the bot doesn’t trade?", ["Nothing", "*Which check said no"], "Otherwise silence and a fault look the same."],
    ["You changed five things at once and it works now. What’s the problem?", ["There isn’t one", "*You don’t know which one mattered"], "You’ll find out the hard way when it breaks."],
    ["The bot has run two days on demo without an error. Is it ready?", ["Yes", "*No, it’s barely been tested"], "Two days hold almost no surprises."],
  ],
  "d135-tags": [
    ["Two bots trade EUR/USD with the same magic number. Bot A’s rule is “one trade at a time”. What happens?", ["*Bot B’s trade stops A from trading", "Nothing unusual"], "A thinks B’s trade is its own."],
    ["You want to know which bot earned what. What do you sort by?", ["*Magic number", "Time of day"], "That’s the name tag on each trade."],
    ["Should a bot close a trade whose magic number it doesn’t know?", ["Yes, to be safe", "*No"], "It belongs to someone else. Maybe to you."],
  ],
  "d139-wrap": [
    ["The server restarts at 3 am. What should happen to your bots?", ["Nothing until you wake up", "*They start again by themselves"], "And you get one message that says so."],
    ["Who should know how to press the kill switch?", ["Only you", "*Both of you"], "The one day you need it, you may be on a plane."],
    ["A bot restarts with a trade already open. What must it do first?", ["Open a new one", "*Find its own trade and carry on with it"], "It should look before it acts."],
    ["No alerts for three days. Good news?", ["Yes", "*Only if you’ve checked that alerts still work"], "A daily “still alive” message settles it."],
    ["Where should your passwords not be?", ["*In the code or in a screenshot", "In a password manager"], "Code gets copied and shared."],
  ],
  "d143-choose": [
    ["Two bots: one wins in trends, the other in quiet markets. Why keep both?", ["*Their bad times are likely to come at different moments", "Two is always better than one"], "One can carry while the other waits."],
    ["Correlation of daily results is +0.85. That’s…", ["useful", "*nearly the same bet twice"], "It adds risk without adding much else."],
    ["A new bot has a smaller edge than your first, but no link to it. Worth testing?", ["*Yes", "No, only the best one counts"], "A small, separate edge can smooth the whole line."],
  ],
  "d145-scout": [
    ["Whose record has the most evidence behind it?", ["Chui", "*Kobe", "Simba"], "900 trades. Chui has 25."],
    ["You have Twiga and Nyoka. Which adds something different?", ["Kobe", "*Duma"], "All three others like quiet markets. Duma likes trends."],
    ["Simba and Chui both trade gold trends. Together they are…", ["*close to one bet", "two separate bets"], "Same market, same weather."],
  ],
  "d146-wrap": [
    ["Bot A has 60 trades and bot B has 600, with the same average. Who gets more risk?", ["A", "*B"], "More trades, less fog."],
    ["Three bots want to buy dollars at the same moment. What should decide?", ["Whoever is fastest", "*One guard with a limit for the whole account"], "Each on its own would say yes."],
    ["Your portfolio had its best week. What do you change?", ["*Nothing", "Raise the best bot"], "One week says very little."],
    ["Total risk may be 3%. Six bots each want 1%. How many can be open at once?", ["Six", "*Three"], "3 ÷ 1. The rest wait."],
  ],
  "d149-sums": [
    ["Your average win is 0.15R after costs, with a 20-pip stop. Fills get 1 pip worse each way. What’s left?", ["0.15R", "*0.05R", "0.10R"], "Two pips on a 20-pip stop is 0.1R."],
    ["Which system suffers least from slippage?", ["A 5-pip stop, 40 trades a day", "*An 80-pip stop, two trades a week"], "Bigger stops and fewer trades."],
    ["How do you find out your own real slippage?", ["*Compare the price you asked for with the price you got", "Read the broker’s advert"], "It’s in your log, if you write down both."],
  ],
  "d150-why": [
    ["One tick shows EUR/USD at 0.5000. What should the bot do?", ["Buy, it’s cheap", "*Ignore it and wait for the next ones"], "One impossible price is a fault, not a chance."],
    ["Why might your stop not save you in a jump like the Swiss franc’s?", ["*There were no prices near it to fill at", "Stops are switched off"], "It fills at the next price, and that was far away."],
    ["Prices stop arriving for two minutes. What’s the calm reaction?", ["Close everything", "*Open nothing new and check the connection"], "You can’t judge a market you can’t see."],
  ],
  "d155-read": [
    ["You buy 2 lots at market. Your price?", ["1.10008", "*1.10010", "1.10012"], "The cheapest seller, and there’s just enough."],
    ["You buy 10 lots at market. How many go at 1.10015?", ["12", "5", "*3"], "2 at 1.10010, 5 at 1.10012, then 3 at 1.10015."],
    ["A seller places a limit at 1.10009. What’s the spread now?", ["*0.1 pips", "0.2 pips", "0.3 pips"], "1.10009 minus 1.10008."],
    ["How many lots would you have to sell at market to reach the buyers at 1.10003?", ["More than 3", "*More than 11", "More than 26"], "3 and 8 come first."],
  ],
  "d156-honest": [
    ["What does “volume” in MT5 on EUR/USD usually count?", ["All lots traded in the world", "*How many times the price changed at your broker"], "Spot forex has no single exchange."],
    ["Delta is strongly positive and price rises with it. Is that absorption?", ["Yes", "*No. Effort and result agree"], "Absorption is effort without result."],
    ["A course shows ten perfect order flow trades. What do you ask for?", ["A discount", "*All the trades, the bad ones included"], "Ten chosen pictures prove nothing."],
  ],
  "d156-hiding": [
    ["Which ten minutes had the most volume?", ["10:30", "*10:50", "11:20"], "11,500 contracts."],
    ["Price barely moved at 10:40 and 10:50, with delta below −2,500. What does that suggest?", ["*Someone was buying all that was sold", "Nobody was trading"], "Lots of selling with no fall needs a buyer."],
    ["From 11:10 to 11:30, was the rise absorption too?", ["Yes", "*No. Delta was positive and price went up with it"], "Effort and result agreed."],
    ["What would have told you the big buyer had given up?", ["*A fall below 2,600 with more selling", "A quiet ten minutes"], "Decide that before you’d ever trade it."],
  ],
  "d157-day": [
    ["20 scalps a day, 1 pip each, at $2 a pip. The toll is…", ["$20", "$2", "*$40"], "20 × 1 × 2."],
    ["On an $800 account that’s…", ["*5% a day", "0.5% a day"], "40 ÷ 800. Every day, before you’ve earned anything."],
    ["Your target is 4 pips and your costs are 1.2. What share of each win goes on costs?", ["3%", "*30%", "12%"], "1.2 ÷ 4."],
  ],
  "d160-wrap": [
    ["You’re at −4% in a challenge that ends at −5% for the day. You…", ["take one good trade to recover", "*stop for today"], "One ordinary loss could end it all."],
    ["The challenge has no time limit. What does that change?", ["*You never have to force a trade", "You can risk more"], "Patience is free."],
    ["You pass the rehearsal, but broke your own rules twice. What was it?", ["A pass is a pass", "*Not a pass by your own standard"], "The real one will find the same weak spot."],
    ["Your scalping costs are 30% of your average win. First thing to try?", ["Trade more often", "*Wider targets, or don’t scalp"], "Costs that size are very hard to beat."],
  ],
  "d162-signif": [
    ["A result isn’t significant. Does that prove there’s no edge?", ["Yes", "*No. There may not be enough data"], "“Not proven” isn’t the same as “proven wrong”."],
    ["Someone tests 100 random ideas at the 1% level. About how many pass by luck?", ["None", "*About one", "About fifty"], "1% of 100."],
    ["A paper leaves out trading costs. What do you do with its profit?", ["Believe it", "*Take the costs off yourself first"], "Many nice results disappear right there."],
  ],
  "d163-order": [
    ["A rule uses this month’s closing price to decide this month’s trade. What’s wrong?", ["*You can’t know the close until the month is over", "Months are too long"], "That’s looking into the future."],
    ["Your copy of the test gives half the profit in the paper. What’s the first thing to check?", ["*What you do differently: dates, costs, markets", "Whether the writers lied"], "Small differences often explain it."],
    ["The market tripled, and your rule doubled your money. Was the rule good?", ["Yes", "*No, simply holding did better"], "Always compare with the easy choice."],
  ],
  "d167-wrap": [
    ["Which part of a paper tells you fastest whether to go on reading?", ["*The short summary at the start", "The list of sources"], "That’s what the abstract is for."],
    ["A line has grown steadily for years, with no bad month. What do you ask?", ["How do I join?", "*What would make it lose everything in a day?"], "Some risks stay hidden until they happen."],
    ["You stop after the first version that works. Is that one try?", ["Yes", "*No. Count all the ones before it"], "Every failed version was a try."],
    ["You’re 0.5% from the target on a Friday evening. You…", ["squeeze in a trade", "*follow the plan, and wait for Monday if there’s no setup"], "The target doesn’t know what day it is."],
  ],
  "d169-sums": [
    ["Leader $2,000 with 0.20 lots. Follower $500. Size by balance?", ["*0.05", "0.20", "0.50"], "0.20 × 500 ÷ 2,000."],
    ["The leader trades gold. The follower’s broker calls it GOLD, not XAUUSD. What’s needed?", ["Nothing", "*A table that matches the names"], "Without it the copy fails, or worse, hits the wrong market."],
    ["The copier was offline when the leader opened a trade, and it’s back an hour later. It should…", ["open it now", "*skip it and say so"], "An hour later it’s a different trade."],
  ],
  "d170-read": [
    ["Every account copies the same trades. How many real bets do you have?", ["*One", "One for each account"], "They win together and lose together."],
    ["Two accounts trade completely different systems. Compared with copies, the worst day is usually…", ["the same", "*smaller"], "They rarely fail on the same day."],
    ["Four accounts at $150 each, all copies. One bad day costs…", ["$150", "*$600"], "Four fees with one trade."],
  ],
  "d172-real": [
    ["Payouts $600. Fees $360. Transfers $30. Left over, before tax?", ["$600", "*$210", "$240"], "600 − 360 − 30."],
    ["You passed on the fourth try, and each try cost $80. What did the pass cost?", ["$80", "*$320"], "The failed ones count too."],
    ["A payout arrives. What do you save with it?", ["Only the amount", "*The date, the exchange rate and proof"], "In a year, nobody remembers."],
  ],
  "d173-remember": [
    ["What’s A’s total limit?", ["4%", "*6%", "3%"], "A is the roomiest, at 2% a day and 6% in all."],
    ["How many full losses at 0.5% reach B’s daily limit?", ["Two", "*Three", "Six"], "3 × 0.5 is 1.5%."],
    ["Which account trades USD/JPY?", ["A", "*B", "C"], "So its pips are 0.01, and they’re paid in yen."],
  ],
  "d174-wrap": [
    ["Two firms have different daily limits. Your copier should use…", ["*each firm’s own limit", "the average of the two"], "Each account is judged by its own rules."],
    ["You got $700 in payouts and paid $500 in fees. Was it a good year?", ["Yes, $700", "*It made $200 before other costs"], "Count what went out as well."],
    ["A firm changes its rules in the middle of your challenge. What’s the first step?", ["*Read them, and save a copy", "Carry on as before"], "Know what you’re being judged on."],
    ["You’ve finished 1% short. Your friend passed by doubling up on the last day. Who did better?", ["Your friend", "*You, if you kept every rule"], "Do that often enough and it ends accounts."],
  ],
};
