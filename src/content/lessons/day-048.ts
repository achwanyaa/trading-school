import { lesson, lookBack, OWN_RULES, q, quiz, replay, results, write } from "./build";

export const day048 = lesson(48, {
  recall: [
    q("Your partner asked three questions about your entry. What does that mean?", ["They weren’t listening", "Three lines are missing or fuzzy"], 1, "A stranger should be able to follow it."),
    q("Where does the cancel rule go?", ["In the entry rules", "On the risk card", "Nowhere"], 0, "It says when the idea is dead."),
    q("Which is part of your risk card, not your setup?", ["The trigger", "The daily halt", "The time limit"], 1, "The halt covers every setup you’ll ever use."),
    q("What does expectancy need besides the win rate?", ["The size of wins and losses", "The number of pairs", "The broker’s name"], 0, "Both parts together make the average."),
  ],
  practice: [["Your three pages", lookBack("holes", "The questions you were asked", "Start with these.", "d47-holes"), lookBack("entry", "Your entry rules", "Which lines caused them?", "d44-entry"), lookBack("exits", "Your exits", "Is anything here fuzzy too?", "d45-out")]],
  challenge: ["One page", write("book", "My rulebook, version 1", "Everything on one page. From now on this is the one you trade, and the one Test 2 is about.", ["Market, timeframe and hours", "Setup: what must be true", "Trigger and order type", "Stop, target and time limit", "Cancel and no-trade rules", "Risk: per trade, per day, in all"])],
  reveal: ["Trade the new version", replay("try", "Eight trades", ["Version 1, word for word."], { seed: 4848, trades: 8, rules: OWN_RULES, minutes: 15 }), results("results", "try", ["Was anything still unclear? If you must change a word, change it now, not on Wednesday."]), quiz("wrap", "Week 7 in four questions", [
    q("A rule is ready when…", ["you’re happy with it", "a stranger does the same thing you would", "it has made money"], 1, "Clear first. Whether it makes money comes later."),
    q("You found 20 examples and 18 worked. What should you suspect?", ["You’re a genius", "You skipped the bad ones", "The market changed"], 1, "Go back and scroll one day at a time."),
    q("Staying out because of your no-trade list is…", ["a missed chance", "a correct decision"], 1, "It scores the same as a good trade."),
    q("How many versions of the rules should you trade at once?", ["One", "Two, to compare", "As many as you can"], 0, "Otherwise you can’t tell which one did it."),
  ])],
  journal: ["Could a stranger trade this for you next week? What would they get wrong?"],
  tutor: ["a one-page rulebook: market, hours, setup, trigger, stop, target, cancel and no-trade rules, and risk limits; version numbers, one change at a time.", "Read me your rulebook as if I’ve never traded.", "Which line is still the weakest?", "When are you allowed to change it?"],
});
