import { card, cards, explain, guess, lab, lesson, q, todo, write } from "./build";

export const day164 = lesson(164, {
  open: ["Pennies and the steamroller", guess("open", "Every day you pick up a coin in front of a slow steamroller. After 200 good days, are you safer than on day one?", ["Yes", "No"], 1, "It only feels that way. The better it goes, the more people join you, and the harder it is to jump aside.", "You met carry in March. Tonight you’ll read the people who measured it.")],
  recall: [
    q("Why compare your momentum test with always buying?", ["To see what the signal adds", "To make it look better"], 0, "In a rising market, buying alone looks clever."),
    q("Carry: you hold the currency that pays…", ["more", "less"], 0, "And owe the other."),
    q("Which report shows crowds in currency futures?", ["COT", "CPI"], 0, "Weekly, and a few days old."),
  ],
  learn: [
    ["The paper", explain("paper", "Carry Trades and Currency Crashes", ["Brunnermeier, Nagel and Pedersen, 2008. They asked: why does carry pay, and why does it crash?", "They found that currencies with higher interest tend to have a lopsided risk: many small gains and now and then a very large loss. The crowd builds up while things are calm."], { after: "When fear rises and it gets harder to borrow, traders have to sell all at once. That pushes the price down further, which forces out the next ones. The crash feeds itself." })],
    ["What it means for you", explain("means", "Three things to take away", ["One: a smooth line isn’t proof of safety. The danger may not have happened yet. Two: crashes come together with fear in other markets, so carry isn’t a spread of risk. Three: your backtest looks best just before one."], { table: [["Good question", "Why"], ["Does my test include a crash?", "If not, it’s only half a test"], ["What else would fall on that day?", "Probably everything you own"], ["How crowded is it now?", "It says how bad, not when"]] })],
  ],
  practice: [
    ["Which shape?", cards("shape", "Six track records", "What kind of risk is it?", ["Small gains, rare big loss", "Small losses, rare big gain", "Balanced"], [
      card("88% winners, average win 0.3R, one loss of 9R last year.", 0, "The carry shape."),
      card("30% winners, average win 3.5R, never lost more than 1R.", 1, "The trend follower’s shape."),
      card("50% winners, 1R each way.", 2, "A coin with costs."),
      card("Sells insurance. Earns a little every month.", 0, "Until the storm."),
      card("Eleven good months in a row, no stops.", 0, "The missing stop is the big loss that’s waiting."),
      card("Many small stops, two huge trends a year.", 1, "Dull to live with, but it can’t blow up in a day."),
    ])],
    ["Read the original", todo("read", "The abstract and one picture", ["Search for “Carry Trades and Currency Crashes Brunnermeier Nagel Pedersen”. The NBER and the authors’ pages have versions of it.", "Read the abstract together. Find: question, data, finding.", "Find one figure and explain it to each other in one sentence."]), lab("again", "Remember this?", "Your carry trade from March. Find the leverage at which a 10% crash takes a whole year’s interest.", "carry", { gap: 4, lever: 3, crash: 10 })],
  ],
  challenge: ["Find it in a recent year", todo("find", "Look for the lift shaft", ["In MT5, open USDJPY and AUDJPY on the daily chart. Choose a year since 2020. 2024 has a clear one, but look for another as well.", "Mark the slow climb and the fast fall. How many weeks up? How many days down?", "Look up what shares, gold and the VIX, which measures fear in US shares, did on those same days."]), write("pattern", "What I found", "With dates.", ["Pair, climb and fall, in weeks and days", "How many months of interest the fall took", "What else fell on the same days", "Where the paper fits, and where it doesn’t"])],
  reveal: ["What if most backtests are wrong?", explain("next", "Tomorrow", ["These researchers tested one idea carefully. Tomorrow you’ll meet a paper that asks what happens when everyone tests thousands."])],
  journal: ["Does anything you trade have the steamroller shape?"],
  tutor: ["Carry Trades and Currency Crashes (Brunnermeier, Nagel, Pedersen, 2008): small gains and rare large losses, crowds that must sell together, and why a smooth line isn’t proof of safety.", "Why do carry trades crash instead of sliding?", "What shape is your own track record?", "Why does a backtest look best just before a crash?"],
});
