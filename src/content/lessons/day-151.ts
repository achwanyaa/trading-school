import { card, cards, explain, guess, lab, lesson, q, todo, write } from "./build";

export const day151 = lesson(151, {
  open: ["A bit worse", guess("open", "The test averaged +0.20R. After 40 live trades you’re at +0.05R. What does that prove?", ["The bot is broken", "Nothing yet", "The test was a lie"], 1, "With 40 trades, luck alone can move the average by almost 0.4R either way.", "But it might be the start of something. So when do you act?")],
  recall: [
    q("One mad tick, then normal prices. The bot should…", ["trade it", "ignore it, wait and log it"], 1, "It never happened."),
    q("What helps when price jumps past your stop?", ["Small size", "A closer stop"], 0, "The stop can’t be filled where you wanted."),
    q("Frozen prices at a busy hour mean…", ["a calm market", "you’re blind"], 1, "Stop and call a human."),
  ],
  learn: [
    ["Two different gaps", explain("two", "Luck or leak", ["Luck: the same trades as the test would have taken, but the results are poor. That goes up and down by itself.", "Leak: the trades themselves are different. Worse fills, missed signals, wrong hours, more cost. That never fixes itself."], { table: [["Compare", "If it’s different"], ["Did it take the same trades?", "A bug, a clock or a limit"], ["Fill prices", "Slippage or spread worse than assumed"], ["Same trades, same prices, worse result", "Probably luck. Keep counting"]], after: "So don’t compare the money. Run the test again over the same two weeks and compare trade by trade." })],
    ["Decide before it hurts", explain("off", "When to switch off", "Write down numbers now. In the middle of a bad week you’ll argue with yourself, and win.", { table: [["Switch off when", "Example"], ["Fall is worse than the 95th worst", "Past 14% when the shuffle said 14%"], ["A leak you can’t explain", "Trades that the test doesn’t have"], ["The gap is more than twice the usual wobble", "After at least 50 trades"], ["Any limit or kill switch fails", "At once, no discussion"]], after: "Off isn’t dead. It goes back to demo, gets looked at and has to earn its place again." })],
  ],
  practice: [
    ["Is the gap normal?", lab("gap", "Test against live", "Put in your numbers, or try 0.20 against 0.05 with 40, 100 and 400 trades. When does the gap stop being ordinary?", "live_gap")],
    ["Luck or leak?", cards("leak", "Seven reports", "What do you do?", ["Luck: carry on", "Leak: find it", "Switch it off now"], [
      card("Same trades as the test, same fills. Lost six in a row. The test once lost nine.", 0, "Inside normal."),
      card("Live fills are 0.8 pips worse than assumed, each time.", 1, "It’s small, steady and permanent."),
      card("The daily limit was passed and it kept trading.", 2, "The brakes don’t work."),
      card("It takes about a third fewer trades than the test.", 1, "Something’s stopping it. Look at refusals."),
      card("The fall is 16%. The 95th worst was 14%.", 2, "That was your line."),
      card("Two trades that nobody can explain.", 2, "An unexplained trade means you don’t know what it’s doing."),
      card("30 trades, +0.02R against +0.12R in the test, all matching.", 0, "Too early to say anything."),
    ])],
  ],
  challenge: ["Write your off switch", todo("same", "Same two weeks, both ways", ["For each bot in the run, test over the exact days it’s been live.", "Match the trades one by one. Put a cross next to each one that’s missing, extra or different.", "Every cross needs a reason."]), write("off-rules", "When we switch a bot off", "Agree on them together. They apply to everyone’s bots.", ["Fall", "Gap between test and live, and after how many trades", "Unexplained trades", "Failed limits", "What it must do to come back", "Who presses the button if its owner doesn’t want to"])],
  reveal: ["Friday: the villain", explain("next", "Bring your recovery page", ["Tomorrow, your partner secretly breaks your setup. All of it’s allowed on demo, except real accounts, passwords and deleting files."])],
  journal: ["Which bot will be hardest to switch off, and why?"],
  tutor: ["comparing live or demo results with the test: luck against leak, matching trade by trade over the same dates, and switch-off rules written in advance.", "What’s the difference between luck and a leak?", "When will you switch a bot off?", "Why compare trades and not money?"],
});
