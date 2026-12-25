import { card, cards, checklist, explain, guess, lesson, q, todo, write } from "./build";

export const day137 = lesson(137, {
  open: ["The same password", guess("open", "You use one password for your email, broker and server. A small shop you once bought from gets hacked. What’s in danger?", ["The shop account", "All of it"], 1, "Attackers try stolen passwords everywhere, automatically, within hours.", "Most accounts aren’t broken into cleverly. Someone just had the key.")],
  recall: [
    q("Who sends the alarm when a server dies?", ["The bot on it", "Something outside"], 1, "The bot died with it."),
    q("First thing after a restart?", ["Look for a signal", "Look at open trades and today’s loss"], 1, "Know where you are before you move."),
    q("Which alert should wake you?", ["Trade opened", "No heartbeat with a trade open"], 1, "Nobody’s watching it."),
  ],
  learn: [
    ["Two passwords in MT5", explain("two", "One trades, one only looks", ["Your trading password can open and close trades. The investor password can only look. If someone needs to see your trades, give them the second one, never the first.", "Set both yourself, long and different. If you’ve ever shared the first one, change it tonight."], { table: [["What", "Good habit"], ["Email", "Its own strong password and two-step sign-in. Everything else can be reset through it"], ["Broker site", "Two-step sign-in"], ["MT5", "Investor password for looking"], ["Server", "A long password, and only the people who need it"], ["All of them", "A password manager, so each can be different"]], after: "This app never asks for a trading password. Anyone who does, in a chat or on the phone, is trying to steal from you." })],
    ["Backups", explain("backup", "What you need on the worst day", ["A server can vanish: unpaid bill, broken disk, wrong click. What would you need to be running again in an hour?", "The EA files and their settings, the spec, the register of magic numbers and your notes. Keep them in two other places, one of them off the server."], { after: "Don’t put passwords in the backup. They belong in the password manager. And a backup you’ve never restored is only a hope." })],
  ],
  practice: [
    ["Safe or not?", cards("safe", "Nine habits", "Would you be comfortable with this?", ["Fine", "Fix it today"], [
      card("The trading password is in a WhatsApp message to yourself.", 1, "It’s now on every device and every backup."),
      card("A friend has your investor password.", 0, "They can look, not trade."),
      card("A “signal service” asks for your trading password to copy trades.", 1, "They’d control your account."),
      card("Passwords in a password manager with a long main one.", 0, "That’s what they’re for."),
      card("The password is written in the EA’s code.", 1, "It doesn’t need it, and code gets shared."),
      card("The VPS password is Admin123.", 1, "It’ll be guessed today. Servers are attacked all the time."),
      card("Two-step sign-in on email, with backup codes on paper at home.", 0, "And you can get back in if you lose your phone."),
      card("All three of you use the same Windows user on the server.", 1, "You can’t tell who did what, and can’t remove one person."),
      card("The EA files are on the server and on a USB stick at home.", 0, "Two places."),
    ])],
    ["Lock your own", checklist("lock", "Tonight, for real", "Don’t type any password into this app.", ["Email: unique password and two-step sign-in", "Broker site: the same", "Trading password changed if it was ever shared", "I know where the investor password is set", "Server: long password, and its own user for each person", "Everything is in a password manager"])],
  ],
  challenge: ["Bring it back from nothing", todo("restore", "On demo", ["Make the backup: EA files, settings saved as .set files, spec, register and notes. Copy it to two places.", "Now pretend the server is gone. On another computer, or in a new MT5 folder, start from only the backup.", "Install, sign in to demo, copy, compile, load the settings, check the magic number and attach.", "Start the clock when you begin. Stop it at the first heartbeat."]), write("missing", "What was missing?", "Something always is.", ["How long it took", "What wasn’t in the backup", "Where the two copies are kept (no passwords)"])],
  reveal: ["Tomorrow night, something fails", explain("next", "Night shift", ["Your partner will break something on purpose. Bring your notes, your backup and a clear head."])],
  journal: ["What would hurt most if you lost it tonight?"],
  tutor: ["securing accounts and servers: trading and investor passwords, two-step sign-in, password managers, one user each, backups in two places without passwords, and testing a restore. Never ask for or accept a password.", "What can the investor password do?", "What goes in the backup, and what doesn’t?", "Why is an untested backup only a hope?"],
});
