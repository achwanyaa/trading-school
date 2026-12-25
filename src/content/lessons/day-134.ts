import { card, cards, checklist, explain, guess, lesson, q, todo, write } from "./build";

export const day134 = lesson(134, {
  open: ["The lid closes", guess("open", "Your bot has a trade open. The laptop goes to sleep. What still works?", ["Everything", "The stop and target at the broker, and nothing else", "Nothing at all"], 1, "Trailing, time exits, daily limits: all of those live in the bot, and it’s asleep.", "Tonight it moves somewhere that never sleeps.")],
  recall: [
    q("You change something about your bot. In which order?", ["Spec, copy, code, test", "Code, then see"], 0, "One change at a time."),
    q("Two hours with nothing in the log. You…", ["check that it’s running", "assume it’s quiet"], 0, "Silence isn’t health."),
    q("Which exits live inside the EA, not at the broker?", ["The stop and target on the order", "Trailing and closing at a set time"], 1, "They need the EA to be awake."),
  ],
  learn: [
    ["What a VPS is", explain("vps", "Someone else’s computer, always on", ["VPS stands for virtual private server. You rent a small Windows computer in a data centre and use it through a window on yours. It runs day and night, with steady power and internet.", "That matters even more where the power goes out."], { after: "MT5 also has its own hosting service, which copies your charts and EAs to a server without giving you a full computer. It’s simpler, but you can see and control less. A small Windows VPS often costs $5 to $20 a month. Check today’s prices, and don’t pay for a year at once." })],
    ["Setting it up", explain("setup", "What the evening looks like", "It’s a normal Windows computer, so nothing here is magic.", { table: [["Step", "Watch out for"], ["Rent it, choose Windows", "Enough memory: 2 GB for one or two terminals"], ["Connect with Remote Desktop", "A long, new password at once"], ["Install MT5 from your broker’s site", "Not from an advert or a search result"], ["Sign in to the demo account", "Demo only, all week"], ["Copy your EA, compile, attach", "The same numbered version"], ["Turn off automatic sleep", "And set updates to a quiet time at the weekend"]] })],
  ],
  practice: [
    ["Before you rent", cards("where", "Broker, terminal or server?", "Where does each thing live?", ["At the broker", "In MT5, on the server", "On your laptop"], [
      card("The stop on an open order.", 0, "It works even if everything of yours is off."),
      card("Your trailing stop rule.", 1, "It stops when the terminal does."),
      card("The daily loss limit you wrote.", 1, "Inside your EA."),
      card("The window you look at the server through.", 2, "You can close it. The server carries on."),
      card("The account’s history.", 0, "Which is why the bot should read it after a restart."),
      card("The bot’s log.", 1, "Make sure you can reach it."),
    ])],
    ["Set it up", todo("do", "Your choice of two roads", ["Ready to pay a few dollars? One of you rents a VPS and shares the screen while the others follow. You pay on the provider’s own page.", "Not ready? Use a spare laptop as your server: always plugged in, sleep turned off, lid open. The lesson is the same, except for power cuts.", "Install MT5, sign in to demo, copy the EA over, compile and attach. Switch on Algo Trading.", "Check the clock: write down server time, broker time and Nairobi time."])],
  ],
  challenge: ["Laptop shut", checklist("shut", "Prove it", "The bot must live without you.", ["The EA is on the server, on a demo account", "I disconnected without signing out or shutting down, and turned my laptop off for 20 minutes", "When I came back, the log had no gap", "The limits are the real ones, not the tiny test ones", "I restarted the server once, and I know what I had to start again by hand"]), write("notes", "Your server notes", "No passwords in here. This is only for how it’s set up.", ["What it is and where: VPS or spare laptop", "Server time, broker time and Nairobi time", "What starts again by itself after a restart, and what doesn’t"])],
  reveal: ["Two bots just closed each other’s trades", explain("next", "Tomorrow", ["One bot on one server is easy. When there are two, they start touching each other’s things."])],
  journal: ["What will you check every morning, in under a minute?"],
  tutor: ["what a VPS does, what runs at the broker and what runs in the terminal, setting up MT5 on a server on demo, and proving it runs with the laptop off. Don’t recommend a specific provider.", "What stops working when your laptop sleeps?", "What still protects you?", "What has to be started again after a restart?"],
});
