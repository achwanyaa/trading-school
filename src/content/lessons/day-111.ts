import { lesson, lookBack, q, quiz, replay, results, write } from "./build";

export const day111 = lesson(111, {
  recall: [
    q("Volatility clusters. Direction…", ["clusters too", "mostly doesn’t"], 1, "That’s why one is easier to forecast."),
    q("What’s the danger of trying 20 ATR multiples?", ["It takes long", "The best one is partly luck"], 1, "Overfitting again."),
    q("In a storm, spreads are usually…", ["tighter", "wider"], 1, "Costs rise too."),
    q("Your forecast ranges were right 10 times out of 10. They’re probably…", ["perfect", "too wide"], 1, "80% ranges should miss sometimes."),
  ],
  practice: [["Bring the evidence", lookBack("result", "With and without", "Thursday’s numbers.", "d109-result"), lookBack("words", "GARCH in your own words", "Still right?", "d107-words")]],
  challenge: ["Keep it or drop it", write("decide", "Decide with evidence", "Either answer is fine. “It feels more professional” isn’t evidence.", ["Keep volatility sizing, or drop it", "The numbers behind that", "What would change my mind"]), replay("storm", "Trade a stormy day with the right size", ["Moves are twice as big today. Use wider stops and smaller sizes. Risk is still 0.5% at most."], { seed: 1117, trades: 8, volPips: 7 })],
  reveal: ["Did your stops fit the weather?", results("results", "storm", ["Look at your sizes. Did you cut them, or did you keep your usual number out of habit?"]), quiz("wrap", "Week 16 in four questions", [
    q("GARCH’s forecast after a big up day and a big down day of the same size is…", ["the same", "opposite"], 0, "Only the size goes in."),
    q("A stop at 0.5 ATR when ATR is 90 pips is…", ["45 pips", "90 pips"], 0, "Half."),
    q("What does the model not know?", ["Past moves", "Next week’s calendar"], 1, "That’s your job."),
    q("Volatility sizing mainly improves…", ["the size of the falls", "the win rate"], 0, "A smoother ride."),
  ])],
  journal: ["What did you decide, and how sure are you out of 100?"],
  tutor: ["deciding with evidence whether volatility sizing helped, and what would change your mind.", "Keep or drop, and why?", "What would change your mind?", "Explain volatility sizing to someone in three sentences."],
});
