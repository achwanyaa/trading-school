# Forex course

Full brief: `docs/HANDOFF.md`. Days: `docs/curriculum.json`. Look, wording and Lesson 1 logic: `docs/prototype.html`.

## Rules that last
- One lesson player, many data files. Never hand-code a page per lesson.
- Reward decisions, not profit. Show the score first, then the money. Money never adds points.
- Teach maths for understanding; an AI does the calculating.
- Demo only until week 18. Tests are gates: dates move, tests don't.
- Lessons open in order, not by date. Finish one and the next opens at once; the dates are only a plan.
- People who share a laptop never get the same question, so they can't copy. Quizzes have a second version in `second-set.ts`; drills and rounds take turns (`src/lib/lesson/share.ts`). Practice has a fixed number of questions, then stops.
- One shared sign-in, a profile for each learner. There are three. Two learn together; the one in seat c takes every lesson alone, at any time (`src/lib/lesson/rooms.ts`). So there are two users under the login, the pair and the solo learner, picked at `/who`; neither ever waits for the other. Progress and scores are kept per profile. (Replaces the two logins in HANDOFF.)
- The app never places real trades and never stores a trading password.
- Separate from the owner's company: don't use its code, database, Supabase projects or repos.

## Trade engine
- Plain TypeScript, no UI or database imports. Write tests first; every check value in HANDOFF section 6 must pass.
- Buy at ask and close at bid; sell at bid and close at ask. Work out profit in the quote currency, then convert.
- Stop and target inside one candle: the stop was hit first. A gapped stop fills at the next available price.
- Round size down to the lot step. If the smallest size risks too much, refuse and say why.
- Contract sizes, pip sizes, lot steps, risk limits and score weights live in config.
- The server works out scores. Never trust one from the browser.

## AI tutor
- Providers: Claude, OpenAI, NVIDIA, DeepSeek. Keys are pasted at `/settings/ai`, tested with a real message, then saved encrypted.
- Keys are read on the server only. Never send one back to the browser, log it or commit it.
- Model names come from each provider's live list. Don't hard-code a list of them.
- With no key the app must still work: tell the learners to explain it to each other.
- Never gives trade signals, predicts prices or promises profit.

## Look and words
- Matatu yellow, blue and red; Bowlby One headings, Figtree text.
- Plain English, short sentences, every term explained the first time.
- Respect reduced motion. Anything that moves by itself gets a pause button.
- Label simulated prices as simulated. Show missing or delayed data honestly.

## Working here
- Each lesson is one file, `src/content/lessons/day-NNN.ts`. Never change a step or question id once it has been taught; saved answers point to it. A new quiz needs as many questions under its id in `second-set.ts`.
- `npm run setup` once, then `npm run dev`. Check with `npm test` and `npm run typecheck`.
- `.env.setup` holds the owner's Supabase access token. Never open or print it; scripts read it. Check it with `node scripts/supabase-check.mjs`.
- Vercel uploads ignore `.gitignore`; `.vercelignore` keeps private files out. Before every deploy, run `vercel deploy --dry` and check the file list. Project `trading-school` lives in the personal account, not the company one.
- Ask before creating a remote, pushing, deploying or creating a Supabase project.
