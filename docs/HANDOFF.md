# Handoff: forex course web app

Written 24 December 2026. The course starts **Monday 4 January 2027**.

You are Claude Code, working on the owner's Windows PC. Nothing is built yet apart from a prototype page. This folder has everything decided so far.

| File | What it is |
|---|---|
| `HANDOFF.md` | This brief |
| `curriculum.json` | All 182 days: date, recipe, title, content, challenge, mode, cliffhanger. Also the minutes for each recipe |
| `prototype.html` | Working prototype: course route, session timer, risk simulator and a playable Lesson 1. Use it for look, wording and logic |

## 1. What we're building

A web app that teaches two people forex over 26 weeks, two hours a day. They use laptops, and phones only occasionally.

- **Learner A** (the owner) has traded for about 5 years and has a computer science degree.
- **Learner B** is a fast learner who knows what forex is and nothing beyond that. B must end up able to trade alone by hand.

By the end they should be able to trade manually, run several EAs on servers, and decide with evidence whether to pay for a prop challenge.

It must feel alive. Every session ends with a reason to come back tomorrow.

## 2. Status

- **Done:** the curriculum, the reward design, and the prototype. The prototype was clicked through in a headless browser at 1100px and 390px with no script errors.
- **Not verified:** the prototype's AI tutor and shared saving were tested with stand-ins only. Both depend on claude.ai features (`window.claude`) that won't exist in this app, so replace them.
- **Not started:** the app, the repo, the database, price data, and every lesson after Lesson 1.

## 3. Decisions already made

Don't reopen these without asking the owner.

1. **One lesson player, many data files.** Never hand-code a page per lesson.
2. **Reward decisions, not profit.** Money is shown after the score and never adds points. Over a few trades, luck beats skill, so paying points for profit would teach gambling.
3. **Maths is taught for understanding.** An AI does the calculating. Learners must know what goes in, what a sensible answer looks like and how it goes wrong.
4. **Demo only until week 18.** A cent account opens only if Test 4 is passed. A paid prop challenge is considered only after Test 6.
5. **Tests are gates.** Failing one means repeating the weak week. Dates move, tests don't.
6. **The app never places real trades** and never stores a trading password.
7. **Separate from the owner's company.** Don't use its code, database or repos.
8. **Write lessons about two weeks ahead,** so results can change what comes next.
9. **Monday to Thursday teach.** Friday is a duel or boss fight, Saturday is review or a test, Sunday is rest.

## 4. Stack

- Next.js (App Router, TypeScript), Supabase (login, Postgres, realtime), TradingView Lightweight Charts, Vercel when it's time to deploy.
- **Check current docs** for each library's version and API before using it. Don't rely on memory. Check the Lightweight Charts licence too, because it asks for attribution.
- **Develop locally.** If Docker is installed, use the Supabase CLI's local stack. If not, stop and ask the owner whether to install Docker or create a hosted Supabase project. Both laptops need the same database for duels.
- Keep the trade engine and scoring as plain TypeScript with no UI or database imports, so they can be tested alone and reused by the server.
- **Git:** start a local repo. The owner plans a private repo under the GitHub account `achwanyaa`. Ask before creating a remote or pushing.

**Price data**
- History: Dukascopy, for EURUSD, USDJPY and XAUUSD first. Check its terms, and keep downloaded data out of git. Keep bid and ask, because the lessons need real spreads.
- Live prices: later, from a demo MT5 terminal through a small Python bridge. The MetaTrader5 Python package runs on Windows only.
- Forex is closed at weekends, so Saturday sessions run on replay.

## 5. The lesson player

A session is a list of timed beats in this order: `cold_open`, `recall`, `learn`, `ai_practice`, `challenge`, `reveal`, `journal`. Minutes come from `recipes_minutes` in `curriculum.json`, and every recipe adds up to 120. Skip beats with 0 minutes.

- **Packed:** three mini lessons. Run them as learn 10, drill 10, three times, not as two 30-minute blocks.
- **Single:** one idea.
- **Split:** one hard topic over 2–4 days (`part` and `of`). Every part must finish something.
- **Finished early?** Offer extra replay trades. Never unlock tomorrow's lesson.

Suggested lesson file, one per day:

```json
{
  "day": 2,
  "beats": [
    { "type": "cold_open", "activity": "frozen_chart", "props": { "scenario": "two-accounts" } },
    { "type": "learn", "title": "Margin", "activity": "explain", "props": { "blocks": [] } },
    { "type": "ai_practice", "activity": "catch_the_ai", "props": { "answers": [] } },
    { "type": "challenge", "activity": "replay", "props": { "symbol": "EURUSD", "trades": 20, "roles": "trader_risk" } },
    { "type": "journal", "activity": "teach_back", "props": { "questions": [] } }
  ]
}
```

**Activities**

| Activity | What it does | Needed by |
|---|---|---|
| `explain` | Short text with an interactive figure | Week 1 |
| `frozen_chart` | Chart stops at a big moment. Learner commits, then it plays on | Week 1 |
| `replay` | Past market candle by candle, with orders, stops and targets | Week 1 |
| `catch_the_ai` | Several confident answers, only one right | Week 1 |
| `drill` | Fast repeated questions: sizing, sorting, matching | Week 1 |
| `quiz` | Checks, with missed questions returning in `recall` | Week 1 |
| `teach_back` | Learner explains, AI tutor responds | Week 1 |
| `trader_risk` | One trades, one approves or vetoes with a reason. They swap | Week 1 |
| `duel` | Both get the same hidden chart. Calls stay hidden until both are in | Week 1 Friday |
| `live_call` | Trade on live prices, tracked until it closes | January |
| `ghost` | Compares you with a version of you that kept every rule | Week 8 |
| `boss_fight` | Challenge with prop-style limits. Both must pass | Week 4 |

## 6. Trade engine

This is the part that must be right. Write tests first.

**Rules**
- Buy at ask, close at bid. Sell at bid, close at ask.
- Profit is worked out in the quote currency, then converted to the account currency.
- If a stop and a target both sit inside one candle and there's no finer data, assume the **stop** was hit first.
- A stop that price gaps past fills at the next available price, not at the stop.
- Size always rounds **down** to the lot step. If the smallest size would risk more than allowed, refuse the trade and explain why.
- Keep contract sizes, pip sizes and lot steps in config per symbol, because brokers differ.

**Check values** (1 standard lot = 100,000 units; gold = 100 oz per lot)

| Case | Expected |
|---|---|
| EURUSD bid 1.1000, ask 1.1001. Buy 0.10, bid rises to 1.1020 | +$19.00 |
| Same start. Sell 0.10, bid falls to 1.0980 | +$19.00 |
| Buy 0.10 and close at once, 1 pip spread | −$1.00 |
| USDJPY at 150.00, 0.10 lots, value of 1 pip | $0.67 |
| XAUUSD 0.01 lots, price moves $1.00 | $1.00 |
| $10,000 account, 0.5% risk, 25-pip EURUSD stop | 0.20 lots |
| $200 account, 0.5% risk, 20-pip EURUSD stop, 0.01 step | Refuse: the smallest trade risks $2.00 |
| $100 career account, 0.5% risk, 20-pip EURUSD stop, 0.0001 step | 0.0025 lots |
| KES 1,700 at 130 per dollar, 0.5% risk, 20-pip stop, cent account | 0.03 cent lots, about KES 8 at risk |

The $100 career account needs the 0.0001 step. With ordinary 0.01 lots, 0.5% risk would only allow a 5-pip stop.

**Risk defaults:** 0.5% per trade, halt for the day at 3.5% down, stop and review at 5% down in total.

## 7. Rewards

**Decision score, out of 100 per trade.** The weights are a starting point, so keep them in config.

| Check | Points |
|---|---|
| Fits a setup in the current rulebook | 20 |
| Risk within the limit | 30 |
| Stop set before entry | 20 |
| Stop never moved further away | 15 |
| Closed according to the plan | 15 |

- A losing trade that kept every rule scores 100. A winner that broke the risk rule can't score above 70, and shows what that habit costs over 100 trades.
- Correctly staying out also scores.
- **Order on screen:** score first, then money, then the money at $100, $1,000 and $10,000 with the same risk percent. Show losses the same way.

**Other systems**
- **Streak:** grows by completing the session, never by trading or winning. One free miss a week each. There's also a shared streak that needs both.
- **Career account:** pretend $100 that lasts six months. If it's blown, the learner writes a short autopsy and restarts, and the count stays visible.
- **Ghost account:** the same trades with rule breaks removed: planned size, original stop, no trades outside the rulebook.
- **Skill card:** rules, loss control, patience, chart reading, exits. All worked out from their own trades.
- **Duels:** score each person against **their own recent average**, because A has 5 years more experience. In week 1, use Monday to Thursday as the average.
- **Partner roles:** rivals, team or solo, from `mode` in the curriculum.
- **Trophy shelf:** each learner picks something to buy. It sits on the home screen, locked, from day one.

**The money pot (build by week 18, but show it early)**
- Each adds KES 100 a week from week 1. The app only records it and never moves money.
- Reward target: 10% up over at least 30 trades with no broken rules. The pot adds double the profit, they withdraw for real, and must buy something.
- At 5% down, real trading pauses and there are no top-ups.
- Provisional broker: HFM Cent. Review sites gave about KES 700 minimum through M-Pesa and a Kenyan CMA licence, no. 155. **This came from review sites on 24 December 2026.** Check HFM and the CMA register again before week 18.

## 8. AI tutor

- Call the model from the server only. Keep the key in `.env.local`, and the model name in an environment variable. Check current model names in Anthropic's docs.
- With no key, the app must still work: show the question and tell them to explain it to each other.
- Start from the instructions in `prototype.html` (search for `RULES`): short, plain, says what's right, what's missing, then one follow-up question.
- Never gives trade signals, predicts prices or promises profit.

## 9. Data to store

`profiles`, `sessions` (day, beat, finished), `quiz_answers`, `accounts` (practice, career, demo, cent), `trades` (plan, fills, costs, rule checks, score), `journal_entries`, `duels`, `duel_calls`, `streaks`, `pot_entries`, `rewards`.

- Each learner can read both people's progress but write only their own.
- **A duel call must be unreadable by the other person until both have submitted.** Enforce it in the database, not only in the UI.
- Score trades on the server. Don't trust a score sent by the browser.

## 10. Look and feel

- Keep the prototype's style: matatu yellow, blue and red, Bowlby One headings, Figtree text, the route with two matatus.
- Laptop layout: chart in the middle, lesson and tutor on the right, partner status on top.
- Phone: streak, balances and one two-minute challenge.
- Plain English and short sentences. Explain every term the first time.
- Respect reduced motion, and give anything that moves by itself a pause button.
- Label simulated prices as simulated, and show delayed or missing data honestly.

## 11. Week 1 lessons

Dates, challenges and cliffhangers are in `curriculum.json`. This adds the teaching content.

**Mon 4 Jan: Pressing Buy.** Port Lesson 1 from the prototype: the forex bureau, move the price, moving market, four words, catch the AI, teach back, quiz.

**Tue 5 Jan: Leverage**
- Cold open: two $200 accounts at 1:400 both buy EURUSD at 1.1000. A uses 0.05 lots, B uses 0.50. Price dips 35 pips, then ends 60 pips up. A finishes about $30 up. B is closed during the dip, because its margin is $137.50 and its equity falls below half of that. (Ignore the spread here, and assume a 50% stop-out.)
- Mini 1, margin: a deposit held while a trade is open. 0.10 lots at 1.1000 is $11,000, so 1:100 holds $110.
- Mini 2, leverage doesn't change pip value: at 1:400 the same trade holds $27.50, but a pip is still $1. Size creates the risk.
- Mini 3, margin level and stop-out: equity ÷ margin. Brokers close trades at their own level, so look it up.
- Challenge: 20 replay trades as trader and risk manager, swapping after 10. Pass if the balance never drops below $180 and every veto has a reason.
- Reveal: split the result into price movement and costs.

**Wed 6 Jan: What trading costs**
- Mini 1, spread through the day, from real data.
- Mini 2, commission in pips: $7 per lot for a full trade is 0.7 pips on EURUSD.
- Mini 3, swap: paid or earned for holding overnight, usually tripled one day a week. Brokers differ.
- Challenge: guess the cheapest hour, then check it against the data.

**Thu 7 Jan: Sizing yen and gold**
- Mini 1, yen pairs: a pip is 0.01, and profit comes in yen.
- Mini 2, gold: 0.01 lots is usually 1 oz, so a $1 move is $1.
- Mini 3, converting profit to the account currency.
- Challenge: risk about $1 on each. EURUSD 0.01 lots with a 10-pip stop. USDJPY 0.01 lots at 150 with a 15-pip stop. Gold 0.01 lots with a $1 stop.
- The curriculum calls this a live call. Until live prices exist, use replay in the app and place the same trades by hand on MT5 demo.

**Fri 8 Jan: First duel.** Ten hidden charts, the same for both. Each call is buy, sell or stay out, with a stop and target. Reveal them one at a time.

**Sat 9 Jan: You against Monday's you.** Replay Monday's chart, show both attempts side by side, and repeat missed quiz questions.

## 12. Build order

**Milestone 1: before 4 January.** Done when all of these pass:
- [ ] Every check value in section 6 passes as an automated test
- [ ] Two people can log in on two laptops and see each other's progress
- [ ] Monday's session runs all the way through on a 120-minute timer and survives a refresh
- [ ] Replay works on real EURUSD data with stops, targets, costs and decision scores
- [ ] Streaks count completed sessions
- [ ] A trade that keeps the rules and loses outscores one that breaks the risk rule and wins

If time gets tight, finish Monday to Wednesday properly before starting Friday's duel.

**Later**
2. During January: the rest of week 1, duels, tutor, live prices, week 2 onwards
3. By week 4–5: boss fights, skill card, risk tools
4. By week 8: ghost account
5. By week 13: probability, backtest and Monte Carlo labs
6. By week 18: read-only MT5 link, cent balances, pot, trophy shelf. Keep the read-only password on the machine that runs the bridge, never in the app's database

## 13. Ask the owner

Ask only when you reach the point where it matters:
1. Docker, or a hosted Supabase project?
2. Display names for both learners, and what each wants to buy first
3. Is there an Anthropic API key for the tutor?
4. When is the `achwanyaa` repo ready to push to?

## 14. First action

1. Read this file, `curriculum.json` and `prototype.html`.
2. Check what's installed: Node, Git, Docker, Python.
3. Put the lasting rules from sections 3, 6, 7 and 10 into a short `CLAUDE.md`.
4. Show the owner a brief plan for Milestone 1.
5. Once they agree, start with the trade engine tests from section 6.
