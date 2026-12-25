import { card, cards, explain, guess, lab, lesson, q, quiz, write } from "./build";

export const day170 = lesson(170, {
  open: ["Five locks, one key", guess("open", "You have five locks on your door, and the same key opens all of them. How many locks does a thief need to beat?", ["Five", "One"], 1, "Five prop accounts with the same trades are like that.", "Each has a 10% chance of failing this month. What’s the chance that all five go?")],
  recall: [
    q("Leader $2,000 with 0.20 lots. Follower $500 gets…", ["0.05", "0.20"], 0, "A quarter of the balance."),
    q("Copying a friend’s trades into your challenge is…", ["clever", "a good way to lose both accounts"], 1, "Firms look for it."),
    q("The follower would get in 8 pips late. The copier should…", ["skip it", "chase it"], 0, "The trade has gone."),
  ],
  learn: [
    ["Same trades, same day", explain("same", "What five accounts really are", ["If all five copy the same trades, the chance that all fail is the same as for one: 10%. If they were truly separate, it would be 1 in 100,000.", "So copies multiply your money and your fees. They don’t spread your risk at all."])],
    ["Ways to make them different", explain("ways", "Without closing any", "Each of these cuts the link a little. Together they can cut it a lot.", { table: [["Change", "How it helps", "The price"], ["A different bot on each", "They fail in different weather", "You need several that work"], ["Different markets", "One surprise doesn’t hit all", "More to watch"], ["Different risk", "The small ones survive the bad day", "They earn less"], ["Start them weeks apart", "Not all at the same distance from the limit", "It takes longer"], ["One stop for all", "Everything halts after a shared bad day", "You’ll miss some recoveries"]] })],
  ],
  practice: [
    ["Slide the link", lab("link", "From copies to strangers", "Five accounts, each with a 10% chance. Slide how alike the trades are. Look at both numbers: all fail, and at least one fails.", "accounts", { n: 5, fail: 10, link: 1 }), quiz("read", "Read it", [q("With no link, all five failing is rare. What about at least one?", ["Also rare", "More likely than with one account"], 1, "About 41%. More chances for one to go."), q("So which is better, copies or strangers?", ["Copies", "It depends what you can’t afford"], 1, "Strangers rarely all die, but you’ll often lose one. For most people, losing everything is what matters."), q("Five accounts at $80 each, all copies. One bad day costs…", ["$80", "$400"], 1, "Five fees with one trade.")])],
    ["Which change helps?", cards("helps", "Six ideas", "Does it cut the shared risk?", ["Yes", "Not really"], [
      card("Using a different firm for each account, same trades.", 1, "It spreads the risk that a firm fails, but not the trades."),
      card("Trend bot on two, range bot on two, nothing on the fifth yet.", 0, "Three different days."),
      card("Copying to three accounts at half the risk.", 0, "Still linked, but a bad day no longer kills them."),
      card("Entering a minute later on each account.", 1, "The same trade, a minute later."),
      card("Stopping all of them when the first reaches half its daily limit.", 0, "One bad day stays one bad day."),
      card("Naming them after different animals.", 1, "Nice names, though."),
    ])],
  ],
  challenge: ["Keep five, cut the risk", explain("setup", "You inherit this", "Five $10,000 accounts, each with a 5% daily limit. One bot trades all of them with 1% risk and up to three trades at once on dollar pairs.", { table: [["Problem", "Number"], ["Risk on one surprise, each account", "3%"], ["Accounts that would feel it", "5 of 5"], ["Second bad trade that day", "Past the limit, on all five"]] }), write("plan", "Your plan", "You can’t close any account. Everything else is allowed. Work together.", ["Who trades what", "Risk on each account", "What stops everything, and when", "On the same bad day now: which accounts are hurt, and by how much?", "What it costs us in a good month"]), lab("proof", "Check it", "Choose your new number for how alike they are. Is it honest?", "accounts", { n: 5, fail: 10, link: 0.4 })],
  reveal: ["Who deserves your fee?", explain("next", "Tomorrow", ["You know how to trade a firm’s account. Tomorrow you’ll decide whether any firm deserves your money."])],
  journal: ["What do all your accounts, bots and ideas share?"],
  tutor: ["why copied accounts fail together, how to make accounts different without closing them (bots, markets, risk, timing, one shared stop) and the trade-off between losing one and losing all.", "Why don’t five copies spread the risk?", "What did you change, and what does it cost?", "Which would you rather risk: losing one, or losing all?"],
});
