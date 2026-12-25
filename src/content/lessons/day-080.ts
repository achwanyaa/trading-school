import { catchAi, explain, guess, lesson, q, quiz, rounds, todo } from "./build";

export const day080 = lesson(80, {
  open: ["Twins", guess("open", "EUR/USD and GBP/USD often rise and fall on the same days. You want to spread your risk, so you buy both. What have you done?", ["Halved the risk", "Nearly doubled the same bet", "Nothing"], 1, "If they move together, two trades are really one bigger trade.", "Today you’ll measure “together”.")],
  recall: [
    q("Real rates rise. Gold tends to…", ["rise", "fall"], 1, "Holding it costs more."),
    q("Which driver of gold is slow and steady?", ["Fear", "Central bank buying"], 1, "They buy for years."),
    q("It’s a dollar day. EUR/USD is down. AUD/USD is probably…", ["down", "up"], 0, "Same dollar, same side."),
  ],
  learn: [
    ["A number from −1 to +1", explain("num", "What correlation measures", ["Correlation compares the daily moves of two markets. +1 means they always move the same way. −1 means always opposite. 0 means no link.", "It’s about moves, not price. Two lines can both end higher and still have nothing to do with each other."], { table: [["Pair of markets", "Usually"], ["EUR/USD and GBP/USD", "Strongly together"], ["EUR/USD and USD/CHF", "Strongly opposite"], ["Gold and EUR/USD", "Often together, not always"], ["USD/KES and EUR/USD", "Weak"]] })],
    ["It changes", explain("change", "Links break, usually at the worst time", ["Correlation is measured over the past: 30 days, 90 days, a year. The number depends on which one you pick.", "In a panic, things that seemed unrelated can all fall together, because people sell whatever they have."], { after: "So treat it as a rough guide, check it every month, and assume it will be higher on your worst day." })],
  ],
  practice: [
    ["Read two lines", rounds("lines", "Together, opposite or no link?", "Look at the small moves along the way, not just where the lines end.", "pairs", 8080, 8)],
    ["What does it mean for a trade?", quiz("mean", "Quick check", [q("Correlation is +0.9. You buy both, with 1% risk on each. You’re really risking about…", ["1%", "Nearly 2%", "0.1%"], 1, "They’ll usually lose together."), q("Correlation is −0.9. You buy both. What happens most days?", ["You win twice", "They mostly cancel out, and you pay two spreads"], 1, "One goes up as the other goes down."), q("Last year’s correlation was 0.1. In a crash it will…", ["stay at 0.1", "possibly be much higher"], 1, "Panic links things.")]), catchAi("catch", "Two charts both rose 10% this year. So they’re correlated, right?", 2, [["Yes, they moved the same", "Same direction, same amount.", "Ending in the same place isn’t the same as moving together day by day."], ["Yes, at +1", "Both rose 10%, which is identical.", "+1 would need every move to match."], ["You can’t tell from that", "Compare the daily moves. One may have risen on the days the other fell.", "Correlation is about the steps, not the destination."]])],
  ],
  challenge: ["Match twelve markets", rounds("twelve", "Charts only, no names", "Twelve pairs of lines. Judge each one.", "pairs", 8081, 12, "The “no link” ones are the hardest. Our eyes love to see patterns between lines."), todo("real", "Then look at real ones", ["In MT5, open daily charts of EURUSD, GBPUSD, USDCHF and XAUUSD next to each other.", "Pick five recent days. For each day write + or − for each market.", "Which two match most often? Which two are nearly always opposite?"])],
  reveal: ["You thought you risked 1%", explain("next", "Tomorrow, add it up", ["You’ve got five trades open, 1% each. How much are you really risking? The answer isn’t 5%, and it isn’t 1%."])],
  journal: ["Which markets that you trade are really twins?"],
  tutor: ["correlation from −1 to +1 measured on daily moves, not on price levels; it changes with the time window and often rises in a panic.", "What does +0.9 mean for two open trades?", "Why isn’t “both went up this year” enough?", "What happens to correlation in a crash?"],
});
