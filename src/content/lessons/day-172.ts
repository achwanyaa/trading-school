import { card, cards, checklist, explain, guess, lesson, q, quiz, todo, write } from "./build";

export const day172 = lesson(172, {
  open: ["Paid!", guess("open", "You receive your first payout: $400. How much of it is yours to spend?", ["All $400", "Not all of it. Fees, costs and maybe tax come first"], 1, "You paid fees for the attempts that failed. There may be tax. And next month could be a loss.", "Someone who keeps records knows. Someone who doesn’t, guesses.")],
  recall: [
    q("The best source for a firm’s rules is…", ["its own terms, today", "a friend who passed last year"], 0, "They change."),
    q("50 people report the same refused payout. That’s…", ["bad luck", "a pattern"], 1, "Walk away."),
    q("The firm says trailing limit, and your bot gives back profit often. That’s…", ["a poor fit", "fine"], 0, "The limit follows you up."),
  ],
  learn: [
    ["How payouts work", explain("payout", "From their account to yours", ["Most firms split the profit, often 80 to 90% for you. There’s a waiting time, a smallest amount and sometimes a rule that no single day may be more than a certain share of the total.", "Then there’s the way: bank transfer, a payment company or crypto. Each has a fee and a delay, and may not work in Kenya. Find out before, not after."], { table: [["", "Example"], ["Profit on the account", "$500"], ["Your 80%", "$400"], ["Transfer and exchange", "−$15"], ["Three failed fees before", "−$240"], ["What you really made", "$145"]] })],
    ["Records", explain("records", "Boring, and worth money", ["Keep: every payout, every fee, every deposit and withdrawal, each with a date, the exchange rate that day and proof. A spreadsheet and a folder are enough.", "Tax on trading income depends on where you live and how you earn it, and the rules change. This app doesn’t know your situation. Ask an accountant who’s registered in Kenya, and bring your records."])],
  ],
  practice: [
    ["What to ask an accountant", cards("ask", "Good question for them?", "Seven questions.", ["Ask the accountant", "Look it up yourself", "Nobody can answer that"], [
      card("“Is my prop firm payout business income or something else?”", 0, "Exactly their job."),
      card("“May I take off failed challenge fees as costs?”", 0, "It depends on the rules and on you."),
      card("“What was the exchange rate on 3 May?”", 1, "The CBK publishes them."),
      card("“How much will I earn next year?”", 2, "No."),
      card("“Which records should I keep, and for how many years?”", 0, "Ask before you need them."),
      card("“What does my broker charge for a withdrawal?”", 1, "On their fees page."),
      card("“By when do I have to file, and what happens if I’m late?”", 0, "And write the date in your calendar."),
    ])],
    ["Work out the real number", quiz("real", "What did you really make?", [q("Payouts $900. Fees $320. Server $60. Transfers $40. Left over, before tax?", ["$480", "$900", "$580"], 0, "900 − 320 − 60 − 40."), q("You record in dollars, but live in shillings. You also need…", ["the rate on each date", "today’s rate"], 0, "Each payment had its own."), q("Firm A pays 90% after 60 days. Firm B pays 80% after 14. Better?", ["A, always", "It depends on whether they last 60 days"], 1, "Money you’ve received is worth more than money you’re promised.")]), todo("folder", "Set it up now", ["Make a folder for this year. Inside: statements, fees, payouts, broker papers.", "Download May’s statement from your demo or cent account as a report. That’s your first file.", "Write down three questions for an accountant, in your own words."])],
  ],
  challenge: ["One clean month", todo("month", "Put it together", ["Go to Progress in this app for your sessions and scores. Open your lessons’ journal pages for the trades you wrote down.", "Take one month from your demo or cent statement. Put each trade, fee, swap, deposit and withdrawal on its own line in a spreadsheet.", "Add it up. Starting balance plus everything must equal the final balance, to the cent."]), checklist("clean", "Is it clean?", "Your partner checks.", ["The sum matches the statement exactly", "Every line has a date and a type", "Demo and real money are clearly apart", "Someone else could understand it without me", "There are no passwords or full account numbers in it"]), write("questions", "For the accountant", "Keep these.", ["Three questions I’d ask", "What I couldn’t find in my records"])],
  reveal: ["Did it balance?", explain("next", "Friday: three at once", ["If it was off by a few cents, look for swap. It’s nearly always swap.", "Tomorrow, three screens. The fewest broken rules wins."])],
  journal: ["Counting everything, including fees and time: what has trading cost or earned you so far?"],
  tutor: ["payout rules, keeping clean records, what to ask a registered accountant, and working out what you really made after fees. Don’t give tax advice.", "What did you really make in that month?", "Which question would you ask an accountant first?", "Why record the exchange rate each time?"],
});
