import { card, cards, drill, explain, lesson, q, todo, write } from "./build";

export const day067 = lesson(67, {
  open: ["Say it without saying it", explain("open", "What are they telling you?", ["“The Committee will proceed carefully and assess the totality of incoming data.”", "Each of you: translate that into something your grandmother would say. Compare."])],
  recall: [
    q("Actual CPI is lower than forecast. The dollar tends to…", ["rise", "fall"], 1, "Rate cuts become more likely."),
    q("When does the US jobs report usually come out?", ["First Friday of the month", "Every Monday", "Once a year"], 0, "Most months, at 8:30 in Washington."),
    q("Which part of a decision day often causes the second move?", ["The number", "The words", "The spread"], 1, "Hints about what comes next."),
  ],
  learn: [
    ["Five banks", explain("five", "Who you’re listening to", "You only need the ones behind the pairs you trade.", { table: [["Bank", "Currency", "Worth knowing"], ["Federal Reserve (Fed)", "Dollar", "Moves everything. Eight meetings a year"], ["European Central Bank (ECB)", "Euro", "One rate for about twenty countries"], ["Bank of England", "Pound", "Publishes how each member voted"], ["Bank of Japan", "Yen", "Kept rates at or near zero for decades, and began raising them in 2024"], ["Central Bank of Kenya (CBK)", "Shilling", "Its committee usually meets every two months"]], after: "Each one publishes its statement on its own website. Read it there first, before anyone tells you what it means." })],
    ["Tough or soft words", explain("words", "A small dictionary", "Banks repeat the same phrases. Traders compare each statement with the last one, word by word.", { table: [["Tough (hawkish)", "Soft (dovish)"], ["“Inflation remains elevated”", "“Inflation has eased”"], ["“Further tightening may be appropriate”", "“The case for easing has strengthened”"], ["“The labour market is strong”", "“Risks to employment have risen”"], ["“Prepared to act forcefully”", "“Can afford to be patient”"]], after: "Look for what changed. A sentence that has disappeared can matter more than one that was added." })],
  ],
  practice: [
    ["Sort the sentences", cards("sort", "Tough or soft?", "Written for practice, in the way banks talk.", ["Tough", "Soft", "Neither"], [
      card("“Price pressures are broader than we had expected.”", 0, "Inflation worries them."),
      card("“Growth has slowed more than forecast.”", 1, "That makes cuts more likely."),
      card("“Our next meeting is on the 14th.”", 2, "It’s only a date."),
      card("“We’re not yet confident that inflation is under control.”", 0, "So don’t expect cuts soon."),
      card("“Policy is now restrictive, and its effects are still working through.”", 1, "They think they may have done enough."),
      card("“We’ll do what is needed for as long as needed.”", 0, "Usually said about fighting inflation. Check what they were talking about."),
    ])],
    ["Plain words", drill("carry", ["carry_side", "surprise"], "A few sums to keep the idea of gaps fresh.", 6)],
  ],
  challenge: ["One plain sentence", todo("fetch", "Get the real thing", ["Go to federalreserve.gov and open the latest FOMC statement. It’s less than a page.", "One of you reads it out loud. Everyone marks tough and soft phrases.", "Then open the CBK’s site and find its latest Monetary Policy Committee press release."]), write("plain", "Rewrite each in one sentence", "No jargon. If your grandmother would ask “what does that mean?”, try again.", ["The Fed, in one plain sentence", "The CBK, in one plain sentence", "The phrase that mattered most, and why"])],
  reveal: ["Read them to each other", explain("compare", "Did you hear the same thing?", ["If your sentences disagree, go back to the words. Traders disagree too. That’s why price jumps around in the first few minutes.", "Tomorrow, you’ll judge eight of them against each other."])],
  journal: ["Which central bank matters most for the pair you trade, and what did it last say?"],
  tutor: ["the main central banks (Fed, ECB, Bank of England, Bank of Japan, CBK), tough and soft phrases, and comparing a statement with the previous one.", "What did the Fed say, in one sentence?", "What makes a sentence hawkish?", "Why compare it with the last statement?"],
});
