import { ACCOUNTS } from "@/lib/engine/config";
import type { Lesson } from "@/lib/lesson/types";

export const day002: Lesson = {
  day: 2,
  beats: [
    {
      type: "cold_open", title: "Same trade, two accounts", minutes: 5, steps: [
        {
          id: "d2-open", activity: "two_accounts",
          q: "Two people have $200 each, and their brokers lend 400 to 1. Both buy EUR/USD at 1.1000. Amani buys 0.05 lots and Baraka buys 0.50. Price dips 35 pips, then ends 60 pips up. Who ends with more?",
          options: ["Amani, with the small trade", "Baraka, with the big trade", "They end the same"], right: 0,
          text: [
            "Both were right about direction. Amani made $30. Baraka never saw the rise, because the broker closed the trade during the dip.",
            "Baraka’s broker was holding $137.50 as a deposit. When the account fell below half of that, the trade was shut automatically. Today is about that deposit. (These two are made up, and we left out the spread to keep the numbers clean.)",
          ],
        },
      ],
    },
    {
      type: "recall", title: "Last time, without notes", minutes: 10, steps: [
        {
          id: "d2-recall", activity: "quiz", missed: true, intro: "One tab each. Questions you missed last time are in here too.",
          questions: [
            { id: "d2-r1", q: "EUR/USD shows 1.1000 / 1.1001. You press Buy. What price do you get?", options: ["1.1000", "1.1001", "Halfway between"], answer: 1, why: "You buy at the higher price, the ask, and sell at the lower one, the bid." },
            { id: "d2-r2", q: "What is one pip worth on 0.01 lots of EUR/USD?", options: ["$0.10", "$1.00", "$10.00"], answer: 0, why: "0.01 lots is 1,000 euros, and 1,000 times 0.0001 is $0.10." },
            { id: "d2-r3", q: "You sell USD/JPY at 150.20 and price goes to 149.95. What happened?", options: ["You gained 25 pips", "You lost 25 pips", "You gained 2.5 pips"], answer: 0, why: "You sold, so a fall helps you. Yen pips are 0.01, and 0.25 is 25 of them." },
          ],
        },
      ],
    },
    {
      type: "learn", title: "Margin", minutes: 10, steps: [
        {
          id: "d2-margin", activity: "explain", figure: "margin", title: "Margin is a deposit, not a cost",
          text: [
            "0.10 lots of EUR/USD at 1.1000 is worth $11,000. You don’t have $11,000. So the broker lets you hold the trade if you leave a small deposit, called margin.",
            "Leverage says how small. At 1:100 you leave one hundredth, so $110. You get it back when the trade closes.",
          ],
          after: ["The sum is always the same: value of the trade ÷ leverage. Money you aren’t using as a deposit is called free margin."],
        },
      ],
    },
    {
      type: "ai_practice", title: "How big is the deposit?", minutes: 10, steps: [
        { id: "d2-drill-margin", activity: "drill", kinds: ["margin"], goal: 8, intro: "Work out the size of the trade first, then divide. An AI can do the sum. You’re checking whether the answer makes sense." },
      ],
    },
    {
      type: "learn", title: "Leverage doesn’t change a pip", minutes: 10, steps: [
        {
          id: "d2-same", activity: "explain", figure: "same_pip", title: "Change the leverage and watch what stays still",
          text: ["At 1:400 the same 0.10 lots needs only $27.50 as a deposit. But a pip is still worth $1. Try it."],
          after: ["So leverage doesn’t lose you money. Size does. High leverage only makes it possible to open something far too big, like Baraka did."],
        },
      ],
    },
    {
      type: "ai_practice", title: "What changed, and what didn’t?", minutes: 10, steps: [
        { id: "d2-drill-same", activity: "drill", kinds: ["same_pip", "pip_money", "margin"], goal: 8 },
        {
          id: "d2-catch", activity: "catch_the_ai", ask: "I moved from a 1:100 broker to a 1:500 broker. I still trade 0.10 lots with a 20-pip stop. How did my risk change?", right: 2,
          answers: [
            { big: "5 times more", say: "Your leverage is five times higher, so each pip is worth five times as much.", why: "A pip on 0.10 lots is $1 at any leverage. Only the size changes it." },
            { big: "5 times less", say: "Your margin is five times smaller, so you have five times less money at risk.", why: "Margin is a deposit, not the most you can lose. A small deposit doesn’t mean a small loss." },
            { big: "The same", say: "20 pips at $1 a pip is $20 either way. Only the deposit got smaller.", why: "Same size and same stop means the same risk. The danger is being tempted into a bigger trade." },
          ],
        },
      ],
    },
    {
      type: "learn", title: "When the broker closes your trade", minutes: 10, steps: [
        {
          id: "d2-level", activity: "explain", figure: "margin_level", title: "Margin level and stop-out",
          text: [
            "Equity is your balance plus or minus whatever your open trades are doing right now. Margin level is equity ÷ margin, as a percent.",
            "A margin call is a warning that the level is low. At the stop-out level the broker closes your trades without asking. Here it’s 50%. Drag the price against Baraka and find the moment.",
          ],
          after: ["Every broker sets its own levels, so look yours up before you trade. A good plan never gets close: your own stop should close the trade long before the broker does."],
        },
      ],
    },
    {
      type: "ai_practice", title: "Open or closed?", minutes: 10, steps: [
        { id: "d2-drill-level", activity: "drill", kinds: ["margin_level"], goal: 8, intro: "Divide equity by margin. Is it at 50% or below?" },
      ],
    },
    {
      type: "challenge", title: "Keep $200 alive", minutes: 30, steps: [
        {
          id: "d2-candle", activity: "explain", figure: "candle", title: "Two new things first",
          text: [
            "Each candle shows five minutes of prices. The thick part runs from where price started to where it ended. The thin lines show how far it went in between.",
            "A stop closes a losing trade for you at a price you pick beforehand. A target closes a winning one. You’ll set both every time.",
          ],
        },
        {
          id: "d2-replay", activity: "replay", title: "20 trades, one account, two jobs",
          intro: [
            "One of you is the trader and picks each trade. Someone else is the risk manager and can veto it, but only with a reason. Everyone gets a turn at trading, and the screen says whose it is.",
            "Pass if the balance never drops below $180. Keep every loss under 0.5% and you can lose all 20 and still pass. That’s the point of the limit.",
            "Today’s practice rule: trade the way price moved over the last 20 candles. It’s here so you can practise following a rule. On coin-flip prices no rule wins money.",
          ],
          run: {
            chart: { symbol: "EURUSD", seed: 202, count: 900, minutes: 5, start: "2026-11-03T06:00:00Z", price: 1.1, volPips: 3, spreadPips: 1 },
            account: ACCOUNTS.standard, balance: 200, view: "candles", warmup: 40, who: "team", maxTrades: 20, stops: true, floor: 180,
            rules: { riskPct: 0.5, lookback: 20, manualExit: false },
          },
        },
      ],
    },
    {
      type: "reveal", title: "Where did the money go?", minutes: 5, steps: [
        { id: "d2-results", activity: "results", of: "d2-replay", text: ["Split the result in two: what price did, and what trading cost. Costs came out of every trade, including the winners."] },
      ],
    },
    {
      type: "journal", title: "Teach it back", minutes: 10, steps: [
        { id: "d2-teach", activity: "teach_back", intro: "Whoever is newest to this explains. Everyone else may only ask questions." },
        { id: "d2-journal", activity: "journal", title: "One line each", intro: "Saved to your own profile.", prompts: ["Which veto was hardest to accept, and was it right?"] },
      ],
    },
  ],
  tutor: {
    covers: "margin (a deposit held while a trade is open: value of the trade divided by leverage; 0.10 lots of EUR/USD at 1.1000 is $11,000, so $110 at 1:100 and $27.50 at 1:400), leverage not changing pip value (0.10 lots is $1 a pip at any leverage), equity, margin level (equity divided by margin), margin calls, and stop-outs, whose level differs between brokers.",
    questions: ["Why did Baraka lose when price went up in the end?", "What does leverage change, and what does it leave alone?", "What is the difference between margin and risk?"],
  },
};
