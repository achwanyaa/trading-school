import { card, cards, checklist, explain, guess, lesson, q, quiz, todo, write } from "./build";

export const day135 = lesson(135, {
  open: ["Whose trade is it?", guess("open", "Bot A says: “close all trades at 9 pm.” Bot B has a trade it wants to keep overnight. Same account. What happens at 9 pm?", ["A closes only its own", "A closes both, unless someone told it which are its own"], 1, "“All” means all. To a bot, trades don’t have owners unless you give them one.", "Tonight every bot gets a number.")],
  recall: [
    q("Remote Desktop: to leave the server running you…", ["shut it down", "disconnect"], 1, "Signing out or shutting down stops MT5."),
    q("After a server restart, MT5…", ["always starts by itself", "may need setting up to start again"], 1, "Test it, once."),
    q("Where do you download MT5?", ["Your broker’s own site", "The first advert"], 0, "Fake copies exist to steal passwords."),
  ],
  learn: [
    ["Magic numbers", explain("magic", "A name tag for each trade", ["Every order can carry a number that you choose. It’s called a magic number. The bot stamps its own number on each order, and later touches only trades with that number."], { code: `for (int i = PositionsTotal() - 1; i >= 0; i--) {\n  ulong ticket = PositionGetTicket(i);\n  if (PositionGetInteger(POSITION_MAGIC) != MyMagic) continue;  // not mine\n  if (PositionGetString(POSITION_SYMBOL) != _Symbol) continue;\n  trade.PositionClose(ticket);\n}`, after: "“continue” means skip this one and look at the next. Remember “if anything is open, do nothing” from week 18? It should now say “if anything of mine is open”." })],
    ["Separate rooms", explain("rooms", "One terminal or several?", ["You can run several EAs in one MT5, each on its own chart. Simple, but if that terminal freezes, they all stop.", "Or install MT5 several times, in different folders. Each has its own account, files and logs. That’s called separate instances. It uses more memory."], { table: [["", "One terminal", "Several"], ["Memory", "Less", "About 300 to 500 MB each"], ["If it freezes", "Every bot stops", "Only one does"], ["Accounts", "One", "One in each"], ["Must have", "Different magic numbers", "Still different magic numbers"]], after: "On some accounts, all trades on one symbol are merged into one position. That’s called netting. Two bots on the same symbol can’t be told apart there. Use a hedging account for this." })],
  ],
  practice: [
    ["Give out the numbers", write("register", "Your bot register", "One list for all of you. Two bots never share a number.", ["Bot, symbol, timeframe, magic number", "Second bot, and its number", "Where each one runs: which server, which terminal, which account"]), quiz("tags", "Quick check", [q("Bot A is 1001 and bot B is 1002. A closes all trades with 1001. B’s are…", ["closed too", "left alone"], 1, "That’s the point."), q("You copy a bot to a second chart and forget to change its number. What happens?", ["They treat each other’s trades as their own", "Nothing"], 0, "A very common mistake."), q("You open a trade by hand. Its magic number is…", ["0", "your birthday"], 0, "So a bot that checks its number leaves it alone.")])],
    ["Whose job is each limit?", cards("limits", "Six limits", "Should it look at one bot’s trades, or at everything on the account?", ["Only its own trades", "The whole account"], [
      card("One open trade at a time for this strategy.", 0, "Its own number."),
      card("Stop everything when the account is down 3% today.", 1, "The broker doesn’t care which bot lost it."),
      card("Close my trade after eight hours.", 0, "Only its own."),
      card("Never use more than 30% of the margin.", 1, "Margin is shared."),
      card("Stop this bot when it’s down 8R.", 0, "It’s being judged by itself."),
      card("Cap on total dollar exposure.", 1, "That’s next week, and it needs a view of everything."),
    ])],
  ],
  challenge: ["Two bots, side by side", todo("second", "Set up the second one", ["Use a copy of your bot on another symbol, or a partner’s bot. Demo only.", "Give it its own magic number. Change “anything open” to “anything of mine open”.", "Make both trade more often for tonight, so you’ve something to look at: a short timeframe and the smallest size."]), checklist("apart", "Prove they don’t touch", "Try to make them collide.", ["Both had a trade open at the same time", "I told one to close its trades, and the other’s stayed open", "I opened a trade by hand, and neither bot touched it", "The log shows the magic number on every line", "Both have been put back to their normal settings"])],
  reveal: ["It stopped at 2 am. Who noticed?", explain("next", "Nobody, probably", ["Tomorrow you’ll kill a bot and see how long it takes you to find out."])],
  journal: ["What would you call your bots if they were people?"],
  tutor: ["running several EAs: magic numbers so each touches only its own trades, separate MT5 instances, netting against hedging accounts, and which limits belong to one bot or the whole account.", "What’s a magic number for?", "What goes wrong when two bots share one?", "Which limits must look at the whole account?"],
});
