import { ACCOUNTS, EXAMPLE_SWAP } from "@/lib/engine/config";
import type { Lesson } from "@/lib/lesson/types";
import { SPREAD_BY_HOUR } from "@/lib/market/simulate";

export const day003: Lesson = {
  day: 3,
  beats: [
    {
      type: "cold_open", title: "Right half the time, and still poorer", minutes: 5, steps: [
        {
          id: "d3-open", activity: "guess",
          q: "You make 20 trades of 0.10 lots on a $200 account. Ten win 10 pips and ten lose 10 pips, before costs. The spread is 1 pip and the broker charges $7 a lot. How much is left?",
          options: ["$200, because it evens out", "About $186", "$166"], right: 2,
          text: [
            "Price gave you nothing and took nothing. The spread took $20, which is $1 on each trade. Commission took $14, which is 70 cents on each.",
            "That’s 17% of the account gone, with no bad luck at all. Today you learn to see those costs before you press the button.",
          ],
        },
      ],
    },
    {
      type: "recall", title: "Last time, without notes", minutes: 10, steps: [
        {
          id: "d3-recall", activity: "quiz", missed: true, intro: "One tab each. Questions you missed on earlier days are in here too.",
          questions: [
            { id: "d3-r1", q: "0.10 lots of EUR/USD at 1.1000 with 1:100 leverage. What deposit is held?", options: ["$11", "$110", "$1,100"], answer: 1, why: "The trade is worth $11,000, and one hundredth of that is $110." },
            { id: "d3-r2", q: "You switch from 1:100 to 1:400 and keep the same size. What happens to a pip’s value?", options: ["It’s four times bigger", "It’s four times smaller", "Nothing"], answer: 2, why: "Only the size of the trade changes what a pip is worth." },
            { id: "d3-r3", q: "Margin is $100 and equity is $45. Your broker’s stop-out is 50%. What happens?", options: ["The broker closes trades", "Nothing until equity is zero", "You get extra leverage"], answer: 0, why: "$45 ÷ $100 is 45%, which is below 50%." },
          ],
        },
      ],
    },
    {
      type: "learn", title: "The spread changes all day", minutes: 10, steps: [
        {
          id: "d3-spread", activity: "explain", figure: "spread_day", title: "Same pair, different price to trade it",
          text: [
            "The spread is small when many people are trading and wide when few are. Slide through a day and watch it.",
            "These numbers are simulated. They copy the shape of a usual day, but your broker’s will differ.",
          ],
          after: ["Most trading happens when London and New York are both open, which is late afternoon and evening in Nairobi. Around 1 am in Nairobi the banks swap days, few people trade, and the spread jumps."],
        },
      ],
    },
    {
      type: "ai_practice", title: "Spread into money", minutes: 10, steps: [
        { id: "d3-drill-spread", activity: "drill", kinds: ["spread_cost"], goal: 8, intro: "Money per pip, times the spread. You pay it once for the whole trade." },
        {
          id: "d3-live", activity: "explain", todo: true, title: "Check the real thing", text: [
            "Open MT5 on your demo account and look at EURUSD. Write down both prices now, and again at the end of this session. Is the spread wider or tighter than our made-up day says?",
          ],
        },
      ],
    },
    {
      type: "learn", title: "Commission", minutes: 10, steps: [
        {
          id: "d3-commission", activity: "explain", figure: "commission", title: "A fee you can turn into pips",
          text: [
            "Some accounts have a tiny spread and charge a fee instead, called commission. A common one is $7 per lot for a full trade, in and out.",
            "On EUR/USD one lot is $10 a pip, so $7 is 0.7 pips. Now you can compare any two accounts: add it to the spread.",
          ],
          after: ["“Zero spread” isn’t free. Ask what the total is in pips."],
        },
      ],
    },
    {
      type: "ai_practice", title: "Which account is cheaper?", minutes: 10, steps: [
        { id: "d3-drill-cost", activity: "drill", kinds: ["commission", "total_cost"], goal: 8 },
        {
          id: "d3-catch", activity: "catch_the_ai", ask: "Account A has a 1.2 pip spread and no commission. Account B has a 0.2 pip spread and $7 a lot. Which is cheaper for EUR/USD?", right: 1,
          answers: [
            { big: "Account A", say: "It charges no commission, so there’s only one cost to pay.", why: "One cost can still be bigger than two. A costs 1.2 pips in all." },
            { big: "Account B", say: "$7 a lot is 0.7 pips. Add 0.2 and the total is 0.9 pips, against 1.2.", why: "Everything is in pips, so the two can be compared." },
            { big: "Account B", say: "Its spread is six times smaller, so trading there costs six times less.", why: "It picked the right account for the wrong reason, because it forgot the commission. Next time that slip will give a wrong answer." },
          ],
        },
      ],
    },
    {
      type: "learn", title: "Swap", minutes: 10, steps: [
        {
          id: "d3-swap", activity: "explain", figure: "swap", title: "The price of staying overnight",
          text: [
            "Keep a trade open past 5 pm in New York, which is about 1 am in Nairobi in January, and the broker charges or pays you swap. It comes from the difference in interest between the two currencies.",
            "One night a week counts three times, to cover the weekend. On EUR/USD that’s usually Wednesday.",
          ],
          after: ["These rates are examples. In MT5, right-click the pair in Market Watch and choose Specification to see your broker’s. Some brokers offer swap-free accounts, often with a different fee instead."],
        },
      ],
    },
    {
      type: "ai_practice", title: "Count the nights", minutes: 10, steps: [
        { id: "d3-drill-swap", activity: "drill", kinds: ["swap"], goal: 8, intro: "Count nights first, and remember which one is triple." },
      ],
    },
    {
      type: "challenge", title: "Find the cheapest hour", minutes: 30, steps: [
        {
          id: "d3-hunt", activity: "hour_hunt", title: "Find the cheapest hour to trade EUR/USD", seed: 303, probes: 5,
          intro: [
            "The spreads for one simulated day are hidden. You each get five peeks, one hour at a time. Then lock in the hour you think is cheapest.",
            "Don’t show each other your peeks until you’ve all locked in.",
          ],
        },
        {
          id: "d3-replay", activity: "replay", title: "Now trade with every cost switched on",
          intro: [
            "Five trades each, on your own chart. The spread changes by the hour, commission is $7 a lot, and holding past 1 am costs swap.",
            "Same rules as last time: risk 0.5% or less, set a stop first, let the stop or target close it, and trade the way price moved over the last 20 candles. Then see how much of your result was costs.",
          ],
          run: {
            chart: { symbol: "EURUSD", seed: 304, count: 700, minutes: 15, start: "2026-11-03T05:00:00Z", price: 1.1, volPips: 4.5, spreadPips: SPREAD_BY_HOUR },
            account: { ...ACCOUNTS.standard, commissionPerLot: 7 }, balance: 1000, view: "candles", warmup: 40, who: "each", maxTrades: 5, stops: true,
            rules: { riskPct: 0.5, lookback: 20, manualExit: false }, swap: EXAMPLE_SWAP,
          },
        },
      ],
    },
    {
      type: "reveal", title: "Your bill", minutes: 5, steps: [
        { id: "d3-results", activity: "results", of: "d3-replay", text: ["Which cost was biggest for you? Would another hour have changed it?"] },
      ],
    },
    {
      type: "journal", title: "Teach it back", minutes: 10, steps: [
        { id: "d3-teach", activity: "teach_back", intro: "Whoever is newest to this explains. Everyone else may only ask questions." },
        { id: "d3-journal", activity: "journal", title: "One line each", intro: "Saved to your own profile.", prompts: ["What hour will you try to trade, and why?"] },
      ],
    },
  ],
  tutor: {
    covers: "the three trading costs. Spread: the gap between bid and ask, paid once per trade, tight when London and New York overlap and wide around rollover (about 1 am in Nairobi in winter). Commission: for example $7 per lot for a full trade, which is 0.7 pips on EUR/USD. Swap: paid or earned for holding overnight, usually tripled on Wednesday, and different at every broker.",
    questions: ["Why can you win half your trades and still lose money?", "How do you compare a no-commission account with a zero-spread one?", "What happens if you hold a trade over Wednesday night?"],
  },
};
