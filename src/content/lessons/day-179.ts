import { card, cards, explain, guess, lesson, lookBack, q, todo, write } from "./build";

export const day179 = lesson(179, {
  open: ["The second of January", guess("open", "Most new-year plans are dead by February. What do the ones that live have in common?", ["They’re bigger", "They’re small, have a date and somebody checks"], 1, "You did it. You’ve sat here for six months. That’s why you did it: small, dated and checked.", "Tonight you do the same for the next six.")],
  recall: [
    q("What must never be in your manual?", ["A password", "Your limits"], 0, "Say where to find it."),
    q("“Careful on Fridays” becomes…", ["“No new trades after 17:00 on Fridays”", "“Very careful on Fridays”"], 0, "A number and an action."),
    q("Your manual is good when…", ["your partner can run a day from it", "it’s long"], 0, "You tested it."),
  ],
  learn: [
    ["Goals you control", explain("control", "Not “make 20%”", ["You can’t control what the market pays. You can control how many clean trades you take, how many rules you keep, and how many ideas you test honestly.", "Set goals for those. Money is what may come out, not what you do."], { table: [["Not in your hands", "In your hands"], ["“Make $500 a month”", "“95% rules kept, every month”"], ["“Pass a challenge”", "“100 more clean trades by October”"], ["“Never have a losing month”", "“An hour of review every Sunday”"]] })],
    ["What would make you stop", explain("stop", "Decide it now", ["Write down the point at which you’ll say: this isn’t for me, or not now. A sum of money that’s gone. A date without an edge. An effect on sleep, family or work.", "Most people who trade currencies with leverage lose money. You’ve had good training, and it still may not work. Someone who stops for a good reason has won something too."])],
  ],
  practice: [
    ["Yours or the market’s?", cards("hands", "Eight goals", "Is it in your hands?", ["Yes", "No"], [
      card("“Review every trade within a day.”", 0, "Only you."),
      card("“Get to $10,000 by December.”", 1, "The market decides."),
      card("“Test two ideas a month, and count them.”", 0, "Yours."),
      card("“Win 60% of my trades.”", 1, "You only choose which ones you take."),
      card("“Risk never above 0.5% before 200 clean trades.”", 0, "Yours."),
      card("“No drawdown over 5%.”", 1, "You can stop at 5%. You can’t forbid it."),
      card("“Stop for the week at −3%.”", 0, "That’s how you word it."),
      card("“Teach someone what I’ve learned.”", 0, "And you’ll learn it twice."),
    ])],
    ["Write yours", write("goals", "My next six months", "At most three goals. Small, dated and checked.", ["Goal 1, by when, and who checks", "Goal 2", "Goal 3", "How much time a week, and when", "What would make me stop"]), lookBack("needs", "What your strategy needs from a firm", "From last week.", "d171-needs")],
  ],
  challenge: ["Rules for a paid challenge", explain("not-yet", "Not a decision yet", ["Tonight you only write the rules. On Saturday you decide, with your record next to it. If you’ve already decided you’ll never do it, write that down and why. It counts."]), write("rules", "Our agreement", "Write it together. Each of you saves it in your own profile, and it applies to all of you.", ["What the rehearsal must show before anyone may pay", "The most we’d ever spend on fees: per person, and in total", "Where the money may come from, and where it may never come from", "How many attempts, and how long to wait after a failed one", "Who has a veto", "What happens to the first payout"]), todo("sign", "Sign it", ["Print it or copy it by hand. Sign it, date it, take a photo.", "Then everyone says out loud what they’d do if one of the others wanted to break it."])],
  reveal: ["Tomorrow is the last boss", explain("next", "Bring everything", ["Your rehearsal record, manual and audit. You’ll explain the whole thing, from pip to payout, to an examiner who doesn’t let go."])],
  journal: ["What are you proudest of in six months?"],
  tutor: ["planning six months with goals in their own hands, a clear point for stopping, and written rules before any paid challenge: limits on fees, where money may come from, waiting time and a veto. Don’t encourage or discourage paying.", "Which of your goals is really in your hands?", "What would make you stop?", "Who has a veto, and why?"],
});
