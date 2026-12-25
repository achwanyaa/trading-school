import { card, cards, explain, guess, lesson, lookBack, q, todo, write } from "./build";

export const day171 = lesson(171, {
  open: ["The firm that vanished", guess("open", "A prop firm has beautiful adverts and thousands of happy comments. One day the website is gone, with everyone’s fees and payouts. How could you have known?", ["You couldn’t", "Often there were signs: changing rules, slow payouts, no real company behind it"], 1, "Several firms have closed or stopped paying in recent years. Most aren’t regulated like a broker.", "Tonight, you’ll look at three as if you were lending them money. In a way, you are.")],
  recall: [
    q("Five copied accounts, each with a 10% chance of failing. All five fail with a chance of…", ["10%", "50%"], 0, "They’re the same trade."),
    q("One stop for all accounts helps because…", ["one bad day stays one bad day", "it’s less typing"], 0, "They halt together before they break together."),
    q("Where are a firm’s real rules?", ["In a review video", "On its own page, today"], 1, "They change without notice."),
  ],
  learn: [
    ["What to compare", explain("compare", "Rules, costs and history", ["Put the same questions to each firm. Copy the answers from the firm’s own terms, with today’s date and a link."], { table: [["Question", "Why it matters to you"], ["Daily limit: balance or equity?", "Your open trades swing"], ["Total limit: fixed or trailing?", "Trailing suits few strategies"], ["Are EAs and copying allowed?", "Yours may be banned"], ["News, weekends, shortest trade?", "Does your strategy break any?"], ["First payout: when, how much, which way?", "And can it reach Kenya?"], ["Who’s behind it, and where?", "Real company, real address, since when?"], ["What happens to my fee?", "Refunded, or not"]] })],
    ["Payout history", explain("history", "Read complaints properly", ["Screenshots of payouts are adverts. Look for the same complaint from many people over a long time: refused payouts “for breaking a rule” that isn’t clear, or rules changed after people passed.", "One angry comment says little. Fifty with the same story say a lot. And a firm with only five-star reviews isn’t perfect. It’s tidy."], { after: "Most of a firm’s money may come from fees of people who fail. That isn’t illegal. But it tells you who the usual customer is." })],
  ],
  practice: [
    ["Red flag or fine?", cards("flags", "Eight things you find", "What do you think?", ["Fine", "Ask more", "Walk away"], [
      card("Rules page with dates and a list of changes.", 0, "They let you check."),
      card("“We may refuse a payout at our discretion.”", 1, "How often? Under which rule?"),
      card("No company name or address anywhere.", 2, "Who would you complain to?"),
      card("90% off, today only, for the third week.", 1, "Why do they need your fee so badly?"),
      card("The daily limit is on equity, and it’s clearly explained.", 0, "Tough, but honest."),
      card("“Guaranteed pass if you buy our bot.”", 2, "Nobody can guarantee it."),
      card("Many people report the same refused payout, with no answer from the firm.", 2, "That’s your future."),
      card("The first payout is possible after 14 days, on request.", 0, "Clear. Check that it’s true in practice."),
    ])],
    ["Know what you need", lookBack("notes", "Your notes from week 9", "Has anything on that firm’s page changed since?", "d59-firm-notes"), write("needs", "What my strategy needs", "Before looking at any firm.", ["Usual time in a trade, nights and weekends", "Bots or by hand, copying or not", "Worst day on equity I expect", "What I can’t live with in a firm"])],
  ],
  challenge: ["Score three", todo("three", "One firm each", ["Each of you takes one firm. If you’re two, share the third. Use its own website and terms, then complaints on at least two other sites.", "Don’t buy anything. Don’t enter your details. We’re only reading.", "Score each question from the table from 0 to 2: 0 is bad for you, 2 is good. Two firms may score differently for different strategies."]), write("scores", "The table", "With today’s date. It’ll be out of date in a month.", ["Firm, points, the best and the worst thing", "The second one", "The third one", "Which rule would my strategy break first?", "Would I lend this firm the fee? Yes, no, or none of them"])],
  reveal: ["“None of them” is an answer", explain("none", "And often a good one", ["Test 6 will ask for a decision based on evidence. A no from all of you is as good as a yes. A cent account that grows slowly has no monthly fee and no hidden rule.", "Suppose someone pays you, though. What then?"])],
  journal: ["What would have to be true before you paid a fee?"],
  tutor: ["comparing prop firms: rules, costs, payout history and who’s behind them, from their own current terms; red flags; and “none” as a valid answer. Never recommend a firm.", "Which rule would your strategy break first?", "How do you read complaints fairly?", "Why might none of them be the right answer?"],
});
