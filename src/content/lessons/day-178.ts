import { card, cards, explain, guess, lesson, lookBack, q, todo, write } from "./build";

export const day178 = lesson(178, {
  open: ["You’re in hospital for a day", guess("open", "Nothing serious. But your phone’s off, your bots are running and there’s news at 3:30 pm. Could your partner run it?", ["Yes, they’d manage", "Only if it’s written down"], 1, "Pilots, surgeons and ship’s captains all have a manual. It isn’t because they’re forgetful.", "Tonight you write yours.")],
  recall: [
    q("Best way to train a weak skill?", ["One visible action, many times", "Trying harder"], 0, "Then count it."),
    q("30 good trades prove…", ["a habit is starting", "an edge"], 0, "An edge needs hundreds."),
    q("First step on the recovery page?", ["Make it safe", "Restart"], 0, "See what’s open."),
  ],
  learn: [
    ["Four pages", explain("pages", "Short enough to be used", "If it’s longer than four pages nobody will read it, including you.", { table: [["Page", "What’s on it"], ["1. The day", "Times, checks, what I trade, when I’m done"], ["2. The limits", "Per trade, per day, per week, in total. And what happens then"], ["3. The machines", "What runs where, how to see it, how to stop it"], ["4. Shut down", "When everything stops, who decides, and what has to happen before it starts again"]] })],
    ["When to shut down", explain("down", "The most important page", ["Decide it while you’re calm. For example: total fall of 10%. Two weeks with rules kept under 90%. Anything unexplained in a bot. Or something in life: a new baby, a new job, bad sleep, money worries.", "Stopping isn’t quitting. It’s a page in the manual."], { after: "And one line that has to be there: when I can’t stop trading, although I want to, I tell someone. Gambling helplines and doctors deal with exactly this, and early is easier." })],
  ],
  practice: [
    ["Collect the parts", lookBack("card", "Your risk card", "From February.", "d32-card"), lookBack("growth", "Your growth plan", "From April.", "d102-plan"), lookBack("recovery", "The recovery page", "From May.", "d139-recovery"), lookBack("offs", "When you switch a bot off", "From June.", "d151-off-rules")],
    ["What belongs in it?", cards("belongs", "Seven lines", "Into the manual?", ["Yes", "No", "Rewrite it first"], [
      card("“08:30: look at the calendar and mark no-trade times.”", 0, "Clear."),
      card("“Trade well.”", 2, "How would your partner do that?"),
      card("“The trading password is…”", 1, "Never. Say where the password manager is."),
      card("“Magic number 1001 is the breakout bot on EUR/USD.”", 0, "Your partner needs that."),
      card("“Stop for the week if I lose 3%.”", 0, "A number and an action."),
      card("“Be careful on Fridays.”", 2, "What does careful mean? No new trades after 17:00?"),
      card("“To stop everything: MT5 app, Trade, close all. Then turn off Algo Trading on the server.”", 0, "This is the line that saves you."),
    ])],
  ],
  challenge: ["Write it, then let them run it", write("manual", "Your operating manual", "Short lines. Someone else will follow them, word for word.", ["1. My trading day, with times in Nairobi", "2. Limits, and what happens at each", "3. What runs where, and how to stop it", "4. When everything shuts down, and what brings it back", "5. My weekly hour: what I check every weekend"]), todo("run", "Hand it over", ["Your partner runs a trading day from your manual: checks, calendar, bots, one decision on a chart, shut down. Do it in fast motion, on demo.", "You sit on your hands and say nothing. Write down each place where they get stuck.", "Fix the manual, not the partner."])],
  reveal: ["Where did they get stuck?", explain("next", "Those were your secrets", ["Everything they didn’t know is something you do without noticing. Now it’s written down.", "Tomorrow: the next six months, and the rules for any fee you may pay."])],
  journal: ["Which line in your manual will be hardest to follow?"],
  tutor: ["a four-page operating manual: the day, limits, machines and shutting down; written so a partner could run it for a day; no passwords; and telling someone when trading stops being a choice.", "When does everything shut down?", "Where did your partner get stuck?", "What do you do every weekend?"],
});
