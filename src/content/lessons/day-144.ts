import { card, cards, checklist, explain, guess, lesson, q, write } from "./build";

export const day144 = lesson(144, {
  open: ["Who gets the keys?", guess("open", "Three bots. One has 400 tested trades, one has 60, and one was finished last night. How do you share the risk?", ["Equally", "More to those with more evidence", "Most to the one with the best backtest"], 1, "The best backtest is often the luckiest. Evidence earns risk.")],
  recall: [
    q("The new bot earns less but wins on the old one’s bad days. It’s…", ["useful", "a waste of time"], 0, "The falls get smaller."),
    q("The pass mark for being different could be…", ["correlation below 0.3", "a different colour"], 0, "Measured on daily results."),
    q("What refuses a trade when five bots all sell the dollar?", ["The cap per currency", "The cap per bot"], 0, "The medium fence."),
  ],
  learn: [
    ["Start equal, then lean", explain("share", "A simple way to share", ["Begin with the total you accept. Say 1.5% open at once. Give every bot the same share. Then cut the ones with little evidence in half, and count twins as one.", "Fancy sums exist, but they need numbers you don’t have yet. Simple and steady wins here."], { table: [["Bot", "Evidence", "Start", "After"], ["A", "400 trades", "0.5%", "0.5%"], ["B, twin of A", "350 trades", "0.5%", "0.25%, and A goes down to 0.25%"], ["C", "60 trades", "0.5%", "0.25%"]] })],
    ["Two weeks, hands off", explain("run", "What Test 5 will ask", ["From tonight, 3 to 5 EAs run on demo for two full weeks. Then your partner will point at any trade in the log, and you’ll explain it. A bot that’s been running unchanged since last week may count that time too. If the calendar reaches Test 5 before your two weeks are up, wait. Dates move, tests don’t.", "You may fix a fault, if you write it down. You may not improve anything. If you change a rule, that bot starts its two weeks again."], { after: "If you don’t have three of your own, share. Three bots between you is fine, as long as everyone can explain all of them." })],
  ],
  practice: [
    ["May I touch it?", cards("touch", "Eight temptations", "During the two weeks.", ["Allowed, and write it down", "Not allowed"], [
      card("The server restarted, and I started the bot again after checking.", 0, "That’s the recovery page."),
      card("It lost four in a row, so I halved its risk.", 1, "Unless your limits say so."),
      card("I found that it uses the wrong clock, and fixed it.", 0, "A fault. That bot’s two weeks begin again, to be fair."),
      card("I moved a stop by hand.", 1, "Then the log and the trade no longer agree."),
      card("The daily limit was reached and I put it back on the same day.", 1, "The limit’s whole job was to stop you."),
      card("I pressed the kill switch because prices looked frozen.", 0, "Safety always comes first."),
      card("I added a filter that would have avoided yesterday.", 1, "That’s painting the target."),
      card("I switched off Algo Trading while updating Windows.", 0, "Good."),
    ])],
    ["Draw it up", write("shares", "Who gets what", "Agree together.", ["Bot, magic number, risk per trade: number 1", "Number 2", "Number 3", "Numbers 4 and 5, if you have them", "The caps, and the total fall that stops everything", "Who looks at it each morning"])],
  ],
  challenge: ["Launch", checklist("launch", "Ready for take-off", "Every box, for every bot.", ["Demo account, and the bot refuses anything else", "Its own magic number, in the register", "Every limit triggered on purpose at least once", "Kill switch tested this week", "Logs say why, not only what", "Alerts and heartbeat arrive on a phone", "Caps are on", "Backup made tonight", "Recovery page printed", "Start time written down"]), write("start", "Launch note", "The clock starts now.", ["Date and time in Nairobi", "Bots running, and starting balance", "What I expect to happen in two weeks"])],
  reveal: ["Friday: draft day", explain("next", "Leave it alone", ["The hardest thing you’ll do for two weeks is nothing. Tomorrow, choose a team from bots that aren’t yours."])],
  journal: ["What will tempt you to touch it?"],
  tutor: ["sharing risk across 3 to 5 EAs: equal shares, less for little evidence, twins count as one; then a two-week demo run with fixes allowed and improvements not.", "How did you share the risk?", "What may you touch, and what not?", "What happens if you change a rule halfway?"],
});
