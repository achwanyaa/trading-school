import { explain, guess, lesson, q, quiz, todo, write } from "./build";

export const day143 = lesson(143, {
  open: ["The boring cousin", guess("open", "Bot A earns 10R a year. Which one helps you more beside it?", ["Another that earns 10R on the same days", "One that earns 6R, mostly on A’s bad days"], 1, "The second makes less, but your account falls less, so you can hold on.", "Tonight you’ll build the cousin.")],
  recall: [
    q("Long EUR/USD and long EUR/JPY. Which currency cap are they nearing?", ["Dollar", "Euro"], 1, "Both are long euro."),
    q("Why should one guard decide?", ["Two bots may both see room at the same moment", "It’s cheaper"], 0, "And both go in."),
    q("A new bot with the same idea on a twin market gives you…", ["variety", "a bigger version of the same bet"], 1, "Different name, same rain."),
  ],
  learn: [
    ["Start from the gap", explain("gap", "What’s your account bad at?", ["Look at the weeks your first bot lost. Quiet weeks? Then you want something that likes quiet, such as trading a range back to its middle. Sharp reversals? Then perhaps something slower."], { table: [["Your bot likes", "It suffers in", "A cousin might be"], ["Breakouts", "Quiet, choppy weeks", "Range trading on a calm cross"], ["Fast moves", "Slow trends", "A daily trend follower"], ["The dollar pairs", "Dollar surprises", "Something with no dollar in it"]] })],
    ["The same road as before", explain("road", "No shortcuts for number two", ["Five sentences. Spec. Pass marks. Building years. Unseen years once. Three attacks. Then code in bricks, limits and its own magic number.", "It won’t all fit into tonight. Get the idea, the spec and the first test done. Finish it before you put it in the two-week run."], { after: "One pass mark is new: its results must be different. Choose the number now, such as a correlation of daily results below 0.3 with your first bot." })],
  ],
  practice: [
    ["Choose the cousin", write("cousin", "Your second bot", "If you can’t say when it earns, choose another.", ["My first bot’s worst kind of week", "The new idea, in one sentence", "Market and timeframe, and why they’re different", "Pass marks, including the one for being different"]), quiz("choose", "Quick check", [q("The new one passes everything, but its bad days match your first bot’s. You…", ["add it anyway", "leave it out, or replace the first"], 1, "Otherwise you’ve only made the bet bigger."), q("Correlation of daily results is −0.1. That’s…", ["useful", "bad"], 0, "They live separate lives."), q("It’s different, but it loses slowly. Add it?", ["Yes, for variety", "No"], 1, "It has to earn its place too.")])],
    ["Test it", todo("build", "Direct the AI", ["Give it the five sentences and ask for the trades on building years only. Check five by hand.", "Then ask: “Here are the daily results in R of both bots. What’s the correlation? What was the worst week for each, and what did the other do that week?”", "If it passes, go on to the spec and the bricks. If not, that’s one more idea tested. Write it on the list."])],
  ],
  challenge: ["Show it’s different", write("proof", "With data, not with words", "Someone else has to believe it.", ["Correlation of daily results with my first bot", "My first bot’s three worst weeks, and what this one did in each", "What it earns after costs, on data it wasn’t built on", "Verdict: add it, keep working, or drop it"])],
  reveal: ["Who gets how much?", explain("next", "Equal shares, or not?", ["If it isn’t finished, that’s fine. The two-week run can start with the bots you trust, and three between the three of you is enough. Tomorrow you’ll share out the risk."])],
  journal: ["How hard was it to find something truly different?"],
  tutor: ["building a second EA that behaves differently: start from the first one’s worst weeks, change the idea, market or speed, use the same tests, and add a pass mark for low correlation of daily results.", "When does your first bot suffer?", "How do you show the new one is different?", "Why isn’t different enough by itself?"],
});
