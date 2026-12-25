import { card, cards, catchAi, drill, explain, guess, lesson, q, todo, write } from "./build";

export const day059 = lesson(59, {
  open: ["Someone will lend you $10,000", guess("open", "A company says: pay $80, pass our test, and trade our $10,000 account. You keep 80% of the profit. If most people fail the test, how does the company earn money?", ["From the traders who win", "Mostly from the test fees", "It doesn’t"], 1, "Fees from failed attempts are a big part of the business. That isn’t automatically a scam. But you should know which side you’re on.", "Today you read the small print.")],
  recall: [
    q("What’s the first sign of revenge trading?", ["Wanting to win it back", "Feeling sleepy", "Checking the calendar"], 0, "The goal has changed from a good trade to getting even."),
    q("After a big win your next size is…", ["bigger", "your normal size", "zero"], 1, "One result doesn’t change the plan."),
    q("What’s a daily halt for?", ["Bad afternoons", "Slow internet", "Taxes"], 0, "It stops a bad day becoming a bad month."),
  ],
  learn: [
    ["How a challenge works", explain("how", "Phases, targets and limits", "Prop is short for proprietary: trading a firm’s money instead of your own. Most online firms first ask you to pass a challenge on a simulated account.", { table: [["Word", "What it means"], ["Fee", "What you pay for one attempt"], ["Phase", "A stage. Many firms have two"], ["Profit target", "What you must make, often 8% to 10%, then about 5%"], ["Daily loss limit", "Lose this much in one day and it’s over, often 4% or 5%"], ["Total loss limit", "Fall this far and it’s over, often 8% to 10%"], ["Profit split", "Your share of what you’re paid"]], after: "These are common ranges, not promises. Every firm is different and they change their rules, so read the live page." })],
    ["The rules that catch people", explain("traps", "Read these twice", ["Is the daily limit measured from the balance or from equity? Equity counts open trades, so a dip in a winning trade can end it.", "Is the total limit fixed, or does it trail behind your highest balance? A trailing limit follows you up and is much harder."], { table: [["Rule", "Why it matters"], ["Equity-based daily limit", "A trade you never closed can fail you"], ["Trailing drawdown", "Winning moves the limit closer"], ["Consistency rule", "One very big day may not count"], ["No trading around news", "A profit made then can be cancelled"], ["Copying or bots banned", "The account can be closed"], ["Minimum days, payout dates", "When you’ll really get money"]] })],
  ],
  practice: [
    ["How much room is left?", drill("room", ["prop_room"], "Five percent of the start of the day, minus what’s gone.", 8)],
    ["Did they break it?", cards("broke", "Seven days in a $10,000 challenge", "The rules: 5% daily limit on equity, from the balance at the start of the day. 10% total limit, fixed. Is it over?", ["Still alive", "It’s over"], [
      card("Started the day at $10,000. Closed trades: −$300. Open trade: −$250.", 1, "Equity is down $550, past the $500 limit. The open trade counts."),
      card("Started at $10,400. Closed trades: −$480.", 0, "5% of $10,400 is $520. There’s $40 left. Stop."),
      card("Balance is $9,050 after five days of small losses.", 0, "The total limit is $9,000. One more loss would do it."),
      card("An open trade went to −$510, then came back and closed at +$100.", 1, "Equity touched the limit on the way. It’s over, even though the trade won."),
      card("Down $450 today, no open trades.", 0, "Alive, and a very good time to stop."),
      card("Balance touches $8,990.", 1, "Below the total limit of $9,000."),
      card("Made $700 today from a day that started at $10,000.", 0, "Fine here. A firm with a consistency rule might not count all of it."),
    ]), catchAi("catch", "The firm says “trailing drawdown 10%”. My $10,000 account went up to $10,800 and is now $9,900. Am I safe?", 1, [["Yes, the limit is $9,000", "10% of $10,000 is $1,000, so you’ve plenty of room.", "That’s a fixed limit. Yours trails."], ["Only just. Find out exactly how it trails", "If it follows the highest balance, the limit is now about $9,720 to $9,800.", "Firms work it out differently, so check the page. Your room is far smaller than it looks."], ["Yes, you’re only down $100", "It’s measured from where you started.", "A trailing limit is measured from the top."]])],
  ],
  challenge: ["Read one firm’s real rules", todo("firm", "Find the trap", ["Pick one well-known prop firm. Go to its own website and find the rules page, not an advert or a review.", "Copy down the fee, targets, daily limit, total limit, profit split and payout rules, with today’s date.", "Is the daily limit on balance or equity? Is the total limit fixed or trailing?", "What’s banned? Look for news, copying, bots, holding over the weekend.", "Find one rule that would have surprised you. That’s the trap. Tell the others."]), write("firm-notes", "What you found", "You’ll need these numbers tomorrow and in week 25.", ["The firm, the date, and the numbers", "The trap I found"])],
  reveal: ["Most people never get paid", explain("next", "Why?", ["Firms publish very little about how many people pass, and the figures that do come out are low. Don’t take anyone’s percentage on trust, including an AI’s.", "Tomorrow you’ll work out your own chances."])],
  journal: ["Which rule would be most likely to catch you, knowing how you trade?"],
  tutor: ["prop firm challenges: fees, phases, targets, daily and total loss limits, balance against equity, fixed against trailing drawdown, consistency rules and payouts; rules change, so read the firm’s own page.", "How does a prop firm earn money?", "What’s the difference between a fixed and a trailing limit?", "How can a winning trade end a challenge?"],
});
