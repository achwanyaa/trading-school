import { ACCOUNTS } from "@/lib/engine/config";
import type { Lesson } from "@/lib/lesson/types";

export const day001: Lesson = {
  day: 1,
  beats: [
    {
      type: "cold_open", title: "What happens next?", minutes: 5, steps: [
        {
          id: "d1-open", activity: "frozen_chart", q: "This is a price, frozen. When it starts again, where will it go?",
          options: ["Up", "Down", "Nobody can know"],
          chart: { symbol: "EURUSD", seed: 41, count: 160, minutes: 1, start: "2026-11-02T08:00:00Z", price: 1.1, volPips: 1.4, spreadPips: 1 }, stopAt: 100,
          text: [
            "If you called it, that was luck. This chart was made with coin flips, so there was nothing to spot.",
            "Real prices are hard to call too, and anyone who says they always know is selling something. This course teaches what to do when you can’t know: how much to risk, when to get out, and how to tell skill from luck.",
          ],
        },
      ],
    },
    {
      type: "recall", title: "Before you start", minutes: 10, steps: [
        {
          id: "d1-how", activity: "explain", todo: true, title: "How these two hours work", text: [
            "Every day is a list of timed parts. The clock at the top shows how long is left in this one. Pause it whenever you like. Your place is saved, so closing the laptop loses nothing.",
            "Do it together on one laptop. Some parts have a tab for each of you, so your answers and scores go to the right profile.",
          ],
        },
        {
          id: "d1-guess", activity: "journal", title: "What do you think today?",
          intro: "Write a short answer each. Nobody marks these. You’ll read them again on Saturday and see what changed.",
          prompts: ["What does a forex broker actually do?", "Why do most beginners lose money?", "Your trade is losing. What do you do?"],
        },
      ],
    },
    {
      type: "learn", title: "Swapping one money for another", minutes: 10, steps: [
        {
          id: "d1-bureau", activity: "explain", figure: "bureau", title: "You’ve already seen a forex trade",
          text: [
            "Here’s a forex bureau and 15,000 shillings. Buy 100 dollars, then sell them straight back.",
            "Nothing moved, yet you’re down 200 shillings. That gap between the two prices is the spread. It’s how the bureau gets paid, and it’s one way your broker does too.",
            "Now buy again and let a day pass before you sell.",
          ],
          after: [
            "Online trading is the same idea with a smaller gap. You buy one currency by paying with another, and hope to swap back at a better price.",
            "A pair is two currencies and one price. EUR/USD at 1.1000 means one euro costs 1.10 dollars. Buy EUR/USD and you want the first one, the euro, to get stronger. Sell it and you want the euro to get weaker.",
          ],
        },
      ],
    },
    {
      type: "ai_practice", title: "Which way do you win?", minutes: 10, steps: [
        { id: "d1-drill-way", activity: "drill", kinds: ["direction"], goal: 10, intro: "Take turns. Say your reason out loud before you tap." },
      ],
    },
    {
      type: "learn", title: "Pips and lots", minutes: 10, steps: [
        {
          id: "d1-move", activity: "explain", figure: "move_price", title: "Move the price",
          text: [
            "A pip is the standard small step in price. On EUR/USD it’s 0.0001. On yen pairs it’s 0.01.",
            "A lot is the size of the trade. One lot is 100,000 units, so 0.01 lots is 1,000. Pick a side, then drag the price and watch your money.",
          ],
          after: ["Learn this one by heart: on EUR/USD, 0.01 lots is $0.10 a pip, 0.10 lots is $1 a pip, and 1.00 lot is $10 a pip."],
        },
      ],
    },
    {
      type: "ai_practice", title: "Count pips, then money", minutes: 10, steps: [
        { id: "d1-drill-pips", activity: "drill", kinds: ["pip_count", "pip_money"], goal: 10, intro: "Before you tap, ask: is the answer ten times too big or too small? That’s the mistake people and AIs make most." },
      ],
    },
    {
      type: "learn", title: "Four words you’ll use every day", minutes: 10, steps: [
        {
          id: "d1-words", activity: "explain", figure: "words", text: ["Tap a word to find it in this order."],
          after: [
            "You buy at the higher price, called the ask. You sell at the lower one, called the bid. The spread is the gap between them, so every trade starts slightly down.",
            "Now close your eyes, and each of you say all four words with an example.",
          ],
        },
      ],
    },
    {
      type: "ai_practice", title: "Catch the AI", minutes: 10, steps: [
        {
          id: "d1-catch", activity: "catch_the_ai", ask: "What is one pip worth in dollars on a 0.10 lot USD/JPY trade at 150.00?", right: 1,
          answers: [
            { big: "$1.00", say: "10,000 units times 0.0001 is $1.00 a pip.", why: "That’s the EUR/USD shortcut used on a yen pair. Yen pips are 0.01, and the result comes out in yen, not dollars." },
            { big: "$0.67", say: "10,000 units times 0.01 is 100 yen. Divide by 150.", why: "The pip size suits the yen, and the yen are turned back into dollars." },
            { big: "$0.0067", say: "10,000 units times 0.0001 is 1 yen. Divide by 150.", why: "The conversion is right, but the pip size is wrong. That makes the risk look 100 times smaller than it is." },
          ],
        },
        {
          id: "d1-quiz", activity: "quiz", title: "Quick check", intro: "One tab each. Your first answer is the one we remember, and anything you miss comes back tomorrow.",
          questions: [
            { id: "d1-q1", q: "You buy EUR/USD. What do you want to happen?", options: ["The dollar gets stronger against the euro", "The euro gets stronger against the dollar", "Both currencies get stronger together"], answer: 1, why: "You own euros, so you want each one to be worth more dollars." },
            { id: "d1-q2", q: "You open a buy and it shows a small loss straight away. Why?", options: ["The broker made a mistake on your order", "The market moved against you at once", "You bought at the higher price and could only sell at the lower one"], answer: 2, why: "That’s the spread, the same gap as on the bureau’s board." },
            { id: "d1-q3", q: "EUR/USD goes from 1.0850 to 1.0875. How far is that?", options: ["2.5 pips", "25 pips", "250 pips"], answer: 1, why: "A pip is 0.0001 here, and 0.0025 is 25 of them." },
            { id: "d1-q4", q: "You buy 0.10 lots of EUR/USD and lose 30 pips. About how much is that?", options: ["$3", "$30", "$300"], answer: 1, why: "0.10 lots is $1 a pip, so 30 pips is $30. At 1.00 lot it would be $300." },
          ],
        },
      ],
    },
    {
      type: "challenge", title: "Three missions on the practice market", minutes: 30, steps: [
        {
          id: "d1-market", activity: "replay", title: "Now trade a moving market",
          intro: [
            "You each get $200 of practice money and your own market. Finish the three missions, then try 1.00 lot and see how long the account lasts.",
            "This is for learning the buttons. The prices are coin flips, and we picked a bumpy stretch on purpose. Winning proves nothing about skill, and nothing here is scored.",
          ],
          run: {
            chart: { symbol: "EURUSD", seed: 1973, count: 2400, minutes: 1, start: "2026-11-02T06:00:00Z", price: 1.1, volPips: 1.1, spreadPips: 1 },
            // Lets a 1.00 lot trade open on $200 and run until the money is gone, which is the point of trying it.
            account: { ...ACCOUNTS.standard, leverage: 1000, stopOutLevel: 0 },
            balance: 200, view: "line", warmup: 120, who: "each", maxTrades: null, stops: false, sizes: [0.01, 0.1, 1],
            missions: ["start_red", "sell_profit", "small_loss"],
          },
        },
        {
          id: "d1-demo", activity: "explain", todo: true, title: "Time left? Do it on a demo account", text: [
            "The market is shut today for New Year, so MT5 shows the last prices from before it closed. Open EURUSD on a demo account and write down both. What’s the spread in pips?",
            "Find the New Order window and set the size to 0.01 lots. Don’t send it yet. Say what the profit line would show the moment it opened. It should be slightly negative.",
            "The market opens again on Monday 4 January. That’s when you’ll place your first demo trade.",
          ],
        },
      ],
    },
    {
      type: "reveal", title: "What the market took", minutes: 5, steps: [
        { id: "d1-results", activity: "results", of: "d1-market", text: ["Look at the spread line. You paid it on every single trade, right or wrong."] },
      ],
    },
    {
      type: "journal", title: "Teach it back", minutes: 10, steps: [
        { id: "d1-teach", activity: "teach_back", intro: "Whoever is newest to this explains. Everyone else may only ask questions. If you can’t teach it, you repeat it." },
        { id: "d1-journal", activity: "journal", title: "One line each", intro: "Saved to your own profile.", prompts: ["What surprised you today?"] },
      ],
    },
  ],
  tutor: {
    covers: "pairs, pips (0.0001 on EUR/USD, 0.01 on yen pairs), lots (1 lot = 100,000 units; 0.01 lots of EUR/USD = $0.10 a pip), the spread, buying and selling.",
    questions: ["Why does a trade start in the red?", "How can you make money when the euro falls?", "What changes from 0.01 to 0.10 lots?"],
  },
};
