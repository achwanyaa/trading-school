import { card, cards, explain, lesson, q, quiz, replay, todo, write } from "./build";

export const day121 = lesson(121, {
  open: ["The very obedient friend", explain("open", "Try it for one minute", ["One of you is the bot. The others give orders: “Pick up the cup when the phone rings.” Do exactly what’s said, and nothing more.", "Now say “Be careful with it.” What does a bot do with that?"])],
  recall: [
    q("Where do you check a broker’s licence?", ["On their website", "On the CMA’s own list"], 1, "Anyone can put a badge on a website."),
    q("0.5% of 1,300 cents is…", ["6.5 cents", "$6.50"], 0, "The units matter."),
    q("Your setup didn’t come tonight. You…", ["take something small to practise", "don’t trade"], 1, "That’s following the rules."),
  ],
  learn: [
    ["Wake up, check, act", explain("loop", "What a bot does all day", ["A tick is one change in the price. On every tick the bot wakes up, checks its conditions and either does something or goes back to sleep. That may happen thousands of times a day.", "It has no judgement, no boredom and no fear. It also has no common sense."], { table: [["Step", "In words", "In your trading"], ["Wake", "A new price arrived", "You look at the chart"], ["Check", "Are all conditions true?", "Your checklist"], ["Act", "Send an order", "You click"], ["Sleep", "Wait for the next price", "You walk away. Or should"]] })],
    ["The words you’ll hear", explain("words", "Four names", ["MT5 is the trading program you already use. MQL5 is its own programming language. A bot written in it is called an Expert Advisor, or EA. It runs inside MT5.", "Python is a general language. It can talk to MT5 from outside, and only on Windows. People use it more for testing and research."], { after: "In this course an AI writes the code. Your job is to say exactly what it should do, read what it wrote and prove it does that." })],
  ],
  practice: [
    ["Can a bot follow this?", cards("follow", "Ten instructions", "Clear enough for a machine?", ["Yes", "No"], [
      card("“Buy if the last closed M15 candle closed above the highest high of the 20 before it.”", 0, "Every part is a number."),
      card("“Buy strong breakouts.”", 1, "What’s strong?"),
      card("“Close everything at 21:00 Nairobi time.”", 0, "If it knows which clock its server uses."),
      card("“Don’t trade when the market feels wrong.”", 1, "It has no feelings."),
      card("“Never risk more than 0.5% of the balance.”", 0, "Easy to work out."),
      card("“Stay out around news.”", 1, "Which news, and how long around it?"),
      card("“Only one open position on this symbol.”", 0, "It can count."),
      card("“Move the stop when it looks safe.”", 1, "Say when, and to where."),
      card("“No new trades after two losses today.”", 0, "Clear, if you say when today starts."),
      card("“Place the stop below the recent low.”", 1, "How recent? How far below?"),
    ])],
    ["Which language, which place?", quiz("place", "Quick check", [q("What does EA stand for?", ["Expert Advisor", "Easy Account"], 0, "It’s just a name. It isn’t always expert."), q("Your laptop is off. Does an EA in its MT5 still run?", ["Yes", "No"], 1, "It lives in that program. In week 20 you’ll move it to a server."), q("Stops you’ve sent to the broker still work when the laptop is off?", ["Yes, they’re held at the broker", "No"], 0, "That’s why the stop goes with the order.")]), todo("switch", "Find the switch", ["In MT5, find the Algo Trading button in the toolbar. When it’s off, no EA can trade. Learn where it is before you need it.", "Press F4 to open MetaEditor, the place where EAs are written. Look around, then close it."])],
  ],
  challenge: ["Act out a bot", todo("act", "Three jobs", ["One person is the bot, one is the market, and one is the inspector. With two people, the market also inspects.", "The market moves this chart one candle at a time and says only the prices: open, high, low, close.", "The bot follows the practice rule: act only when price has moved at least 12 pips over the last 20 candles, and only in that direction. No opinions. No “but”.", "The inspector raises a hand whenever the bot does something the rules don’t say."]), replay("bot", "The chart", ["The bot may not take a trade because it looks good, and may not skip one because it doesn’t."], { seed: 12121, trades: 5, who: "team" }), write("gaps", "Where the rules ran out", "You’ll need these next week.", ["Times the bot didn’t know what to do", "Times the bot cheated and used common sense"])],
  reveal: ["How often did it need to think?", explain("next", "Every pause is a missing rule", ["Tomorrow you’ll read a bot an AI wrote. It’s about 15 lines long."])],
  journal: ["What did you find hardest about having no opinion?"],
  tutor: ["what a trading bot is: on every tick it checks conditions and acts; MT5, MQL5, Expert Advisors and Python; instructions need numbers, not feelings; the Algo Trading switch.", "What does a bot do on every tick?", "Turn “stay out around news” into something a bot can follow.", "What still works when the laptop is off?"],
});
