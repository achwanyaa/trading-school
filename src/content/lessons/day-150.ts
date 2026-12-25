import { card, cards, checklist, explain, guess, lesson, q, quiz, todo, write } from "./build";

export const day150 = lesson(150, {
  open: ["Gold at $26", guess("open", "Gold has been near $2,600 all day. One tick says $26. Your bot’s rule is “buy when price falls 1%”. What does it do?", ["Laughs", "Buys, as much as it can"], 1, "It has no idea that $26 is silly. It only knows that 26 is less than 2,574.", "Someone has to teach it what silly looks like.")],
  recall: [
    q("A closing order is refused. The bot should…", ["log it and move on", "keep trying and call a human"], 1, "You need to be out."),
    q("1 pip of extra cost on a 20-pip stop is…", ["0.05R", "0.5R"], 0, "1 ÷ 20."),
    q("“Invalid stops” comes back. Sending the same order again will…", ["work in the end", "fail again"], 1, "The order is wrong, not the moment."),
  ],
  learn: [
    ["Three ways prices go wrong", explain("wrong", "Missing, frozen and false", "All three have happened to every trader who’s run a bot for a year.", { table: [["What", "Looks like", "Danger"], ["Missing", "A gap in the candles", "Your average or 20-candle high is worked out wrongly"], ["Frozen", "The same price for ten minutes", "The bot thinks it’s calm. It’s blind"], ["False", "One mad tick, then normal", "A signal that never existed"]] })],
    ["But some jumps are real", explain("real", "15 January 2015", ["That morning, the Swiss central bank stopped holding its currency down. EUR/CHF had sat near 1.20 for years. Within minutes it was far below 1.00. For a while there was almost no price at all.", "Stops were filled far from where they’d been placed. Some traders lost more than they had, and some brokers went out of business."], { after: ["So a check for silly prices mustn’t assume every jump is false. The safe answer to both is the same: stop, touch nothing new, and call a human.", "And small size is what saves you when the stop can’t."] })],
  ],
  practice: [
    ["What should it do?", cards("calm", "Seven strange moments", "Pick the calm answer.", ["Carry on", "Wait, no new trades", "Stop and call a human"], [
      card("One tick is 8% away from the last, and the next one is normal.", 1, "Ignore the tick, wait for a few normal ones, and log it."),
      card("No new tick for 5 minutes on EUR/USD, on a Tuesday at 16:00 Nairobi time.", 2, "At that hour it’s never silent. Something’s broken."),
      card("No ticks on a Saturday.", 0, "It’s the weekend."),
      card("Three candles are missing from the last 20.", 1, "Load the history again before working anything out."),
      card("Price has moved 4% in two minutes and keeps going, with the spread at 60 pips.", 2, "It may be real. That’s worse."),
      card("The spread is 1.1 pips and ticks arrive several times a second.", 0, "A normal day."),
      card("The ask is lower than the bid.", 1, "That can’t be right."),
    ])],
    ["Four small checks", todo("checks", "Ask the AI to add these", ["“If a tick is more than X times the normal candle range away from the last one, ignore it, log it and wait for five normal ticks.”", "“If there’s no tick for N seconds during trading hours, no new trades, and send an alert.”", "“Before working anything out, check that the last 25 candles exist and are in order.”", "“If the spread is zero, negative or above the limit, do nothing.”"]), quiz("why", "Quick check", [q("Why not close everything when one false tick arrives?", ["It costs too much", "You’d be reacting to something that didn’t happen"], 1, "Wait and see if it’s repeated."), q("The Swiss franc jump: what would have limited the damage?", ["A tighter stop", "A smaller position"], 1, "The stop couldn’t be filled near its price."), q("What does the 20-candle high mean if three are missing?", ["The same", "Something else entirely"], 1, "It may reach back into yesterday.")])],
  ],
  challenge: ["Feed it rubbish", todo("rubbish", "Make a broken file", ["Export a month of M1 or M15 data. Ask the AI for a damaged copy: 30 missing candles, one hour frozen, five mad prices, and one real crash of 5%.", "Keep a list of where the damage is.", "In MT5, make a custom symbol and import the file. Run your EA on it in the tester. If that’s too much for tonight, let the AI run your rules over the file."]), checklist("stayed", "Did it stay calm?", "Look at each damaged spot in the log.", ["It didn’t trade on any mad price", "It noticed the frozen hour, and said so", "It didn’t work out a signal with missing candles", "In the crash it stopped opening trades", "The log explains each time it waited"]), write("rubbish-log", "What it did wrong", "And the check you added.", ["The worst thing it did", "The check that stops it now", "What the check might block by mistake"])],
  reveal: ["Live never matches the test", explain("next", "How far off is normal?", ["You’ve now broken the line, the fill and the price. Tomorrow: your bot’s results on demo are a bit worse than the test. Is that normal, or is it dying?"])],
  journal: ["What’s the silliest thing a machine did tonight?"],
  tutor: ["bad data: missing, frozen and false prices, sanity checks, and real jumps such as the Swiss franc in January 2015 where stops filled far away and only small size helped.", "How would a bot know a price is silly?", "Why can’t it assume every jump is false?", "What protects you when the stop can’t?"],
});
