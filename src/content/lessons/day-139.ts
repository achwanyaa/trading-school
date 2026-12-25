import { lesson, lookBack, q, quiz, todo, write } from "./build";

export const day139 = lesson(139, {
  recall: [
    q("First step when something’s wrong with a bot?", ["Restart it", "Look at what’s open"], 1, "Then the log."),
    q("Which password may you give to someone who’s helping you look?", ["Investor", "Trading"], 0, "It can’t place trades."),
    q("What tells you a server has died?", ["A missing heartbeat, noticed from outside", "The server"], 0, "It can’t tell you itself."),
    q("Closing the Remote Desktop window without signing out…", ["stops the bot", "leaves it running"], 1, "That’s what you want."),
  ],
  practice: [["Everything that failed", lookBack("case", "Last night’s case notes", "Read each other’s.", "d138-case"), lookBack("race", "Your alarm times", "How long until you knew?", "d136-race-log"), lookBack("missing", "What the backup lacked", "Is it in there now?", "d137-missing")]],
  challenge: ["One page for the worst night", write("recovery", "Our recovery checklist", "Write it together. It has to work for someone who’s just woken up and is frightened.", ["1. Make it safe: how to see and close what’s open, from a phone", "2. Find out: where the log and the alerts are", "3. The five most likely faults, and how to tell", "4. Start again: what to check before it may trade", "5. Restore from nothing: where the backup is, and the order", "6. Who to call, and what they’re allowed to do"]), todo("test", "Try it on someone", ["Give the page to whoever didn’t write a line. They follow it, word for word, on a demo setup.", "Wherever they stop, the page is wrong, not the person. Fix it.", "Print it. A checklist that’s only on the server is no use when the server is down."])],
  reveal: ["Where did they get stuck?", quiz("wrap", "Week 20 in five questions", [
    q("Why print the checklist?", ["The server may be what’s broken", "It looks professional"], 0, "And the internet may be too."),
    q("A bot’s stop at the broker, when your server is off…", ["still works", "is cancelled"], 0, "It’s the one thing you can count on."),
    q("Why do bots need different magic numbers?", ["To run faster", "So each only touches its own trades"], 1, "Even on different terminals."),
    q("Which is better?", ["One alert you always read", "Fifty you ignore"], 0, "Too many is the same as none."),
    q("A backup is proven when…", ["you’ve restored from it", "it’s in the cloud"], 0, "Until then, it’s a hope."),
  ])],
  journal: ["What will you do differently, now you’ve seen it fail?"],
  tutor: ["a one-page recovery checklist: make it safe, find out, likely faults, start again, restore, who to call; testing it on someone who didn’t write it.", "What’s step one, and why?", "Who can close your trades if you can’t?", "Where did your tester get stuck?"],
});
