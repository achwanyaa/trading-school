import { lab, lesson, lookBack, q, quiz, todo, write } from "./build";

export const day146 = lesson(146, {
  recall: [
    q("Portfolio A made 20R and fell 10R at worst. B made 12R and fell 3R. Which has the better score?", ["A", "B"], 1, "4 against 2."),
    q("A bot with +0.35R and 25 trades is…", ["your best one", "mostly unknown"], 1, "Fog."),
    q("In a panic, links between bots…", ["rise", "fall"], 0, "Plan your total cap for that day."),
    q("During the two weeks you may…", ["improve a rule", "fix a fault and note it"], 1, "Improvements wait."),
  ],
  practice: [["Two days in", todo("look", "Look, don’t touch", ["Open the log of the demo run. Is every trade explained?", "Compare the whole account’s worst fall with the worst fall of each bot. Is the whole calmer than its parts?", "Two days say almost nothing about profit. They say a lot about faults."]), lookBack("shares", "Who got what", "Still right?", "d144-shares")]],
  challenge: ["Keep, watch or remove", write("each", "One line for each bot", "A reason, not a feeling. Removing one means a fresh two weeks for whatever replaces it.", ["Bot 1: keep, watch or remove, because", "Bot 2", "Bot 3", "Bots 4 and 5", "The pair I suspect are twins, and how I’ll check"]), lab("sum", "Is the whole calmer than its parts?", "Put in your number of bots, the risk each and your best guess at the link. Then raise the link to 0.9, for a bad day.", "exposure", { n: 4, each: 0.5, link: 0.3 })],
  reveal: ["Argue for one", todo("argue", "Two minutes each", ["Choose the bot you’d remove. Someone else defends it.", "If the defence has better numbers than you, it stays."]), quiz("wrap", "Week 21 in four questions", [
    q("How do you find twins?", ["Compare daily results", "Compare names"], 0, "Bad days that match."),
    q("One guard is better than each bot checking because…", ["they might both check at the same moment", "it saves memory"], 0, "Both see room, and both go in."),
    q("Which gets less risk?", ["More evidence", "Less evidence"], 1, "Trust is earned."),
    q("A bot loses five in a row in the run. Its backtest once lost eight. You…", ["remove it", "leave it running"], 1, "It’s inside normal."),
  ])],
  journal: ["Which bot do you trust most, and what’s that trust based on?"],
  tutor: ["reviewing a small portfolio of EAs: compare the whole with its parts, keep, watch or remove each with a reason, and don’t judge profit after a few days.", "Which bot would you remove, and why?", "Is your whole calmer than its parts?", "What would a normal losing run look like for each one?"],
});
