import { card, cards, checklist, drill, explain, guess, lesson, q, quiz, write } from "./build";

export const day169 = lesson(169, {
  open: ["One click, three accounts", guess("open", "You buy 0.10 lots on a $1,000 account. You copy it to one with $5,000 and one with $500. What size should they get?", ["0.10 each", "0.50 and 0.05", "0.05 and 0.50"], 1, "The same risk in percent, not the same lots.", "Copying looks simple. Everything that goes wrong is in the details.")],
  recall: [
    q("A big winning day just before the deadline, with double size. That’s…", ["a good finish", "a bent rule"], 1, "Whatever the result was."),
    q("A daily limit on equity counts…", ["open losses too", "closed trades only"], 0, "Check it live."),
    q("Magic numbers help because…", ["each bot sees only its own trades", "they’re lucky"], 0, "A copier needs one as well."),
  ],
  learn: [
    ["How a copier works", explain("copier", "One leader, many followers", ["A copier is an EA or a service. One part watches the leader account. The other part opens the same trades on the follower accounts and works out the size for each.", "Each follower gets its own fill, a moment later. So they’ll never be exactly the same."], { table: [["What to set", "Watch out for"], ["Size", "By risk or by balance. Round down on each account"], ["Symbol names", "EURUSD, EURUSD.a and EURUSDc may all be the same thing"], ["Stop and target", "Copy them too, at once"], ["Late trades", "If it’s more than N seconds or pips late, skip it"], ["Its own limits", "Each follower still needs its own daily stop"]] })],
    ["Your own accounts only", explain("own", "What’s allowed", ["Copying between your own accounts is allowed by many firms, sometimes only inside one firm or up to a certain total. Copying someone else’s trades, or letting several people use the same trades, is often banned and can cost you all the accounts.", "Trading other people’s money, or selling signals, usually needs a licence. In Kenya that’s a matter for the CMA. Don’t do it for a friend, even for free."])],
  ],
  practice: [
    ["Allowed?", cards("allowed", "Six situations", "Typical rules. The firm’s own page has the last word.", ["Usually fine", "Read the rules first", "No"], [
      card("Copying from your own account to your second account at the same firm.", 1, "Often allowed, with a limit on the total."),
      card("Copying your partner’s trades into your challenge.", 2, "Firms compare accounts. Both of you can lose them."),
      card("Copying between your own demo accounts.", 0, "That’s tonight."),
      card("Buying on one account and selling on another, so one must pass.", 2, "It’s banned almost everywhere, and it’s cheating."),
      card("A paid signal service on a challenge account.", 1, "Many ban it. Your trades will be the same as hundreds of others."),
      card("Someone offers you $100 to pass their challenge.", 2, "It isn’t your account."),
    ])],
    ["Sizes for three", drill("size", ["lot_size"], "The same risk in percent, on every balance.", 10), quiz("sums", "Quick check", [q("Leader $1,000 with 0.10 lots. Follower $300. Size by balance?", ["0.03", "0.30", "0.10"], 0, "0.10 × 300 ÷ 1,000."), q("Follower $150. The sum gives 0.015. You use…", ["0.02", "0.01"], 1, "Round down."), q("The follower’s fill is 6 pips worse and your limit is 3. It should…", ["go in anyway", "skip it"], 1, "It’s a different trade now.")])],
  ],
  challenge: ["Copy one trade to three accounts", checklist("copy", "On demo, by hand or with a copier", "Open three demo accounts with different balances. Do it by hand first. If you’ve time, let an AI build a small copier.", ["The leader’s trade had a stop and a target", "All three followers had the right direction and symbol", "Each size gives the same risk in percent, rounded down", "Stops and targets were on all of them within a minute", "I closed the leader, and the followers closed too", "I wrote down the difference in fill prices"]), write("notes", "What went wrong", "Something did.", ["The biggest difference in fills", "The mistake I made or nearly made", "What a copier must refuse to do"])],
  reveal: ["One bad trade hit all of them", explain("next", "Think about it", ["You’ve just made it possible to lose on three accounts with one click. Tomorrow: what five accounts really are."])],
  journal: ["What would you never copy?"],
  tutor: ["copying trades between your own accounts: size by risk, round down, symbol names, late trades, limits on each account, and what firms and the law usually don’t allow.", "How do you size a follower?", "Why are fills different?", "What’s never allowed?"],
});
