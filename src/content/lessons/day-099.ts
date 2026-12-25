import { drill, explain, guess, lab, lesson, q, quiz, todo, write } from "./build";

export const day099 = lesson(99, {
  open: ["Same cards, new order", guess("open", "You made 50 trades and ended at +10R. Put the same 50 results in a different order. What changes?", ["The total", "How deep it fell on the way", "Nothing at all"], 1, "In R, the total is the same. But if the losses happen to come together, the fall is much deeper.", "You lived one order. Today you’ll meet some of the others.")],
  recall: [
    q("Your test has one lucky year out of nine. That’s…", ["strong evidence", "weak evidence"], 1, "Spread out is better."),
    q("Drawdown is…", ["the fall from the highest point", "the cost of trading"], 0, "It’s what you have to sit through."),
    q("How many changes should you make after a test?", ["One, with a reason", "As many as improve it"], 0, "Or none."),
  ],
  learn: [
    ["A thousand lives", explain("mc", "Monte Carlo in plain words", ["Write each trade’s result on a card. Shuffle. Lay them out and draw the line. Do it a thousand times with a computer.", "It’s named after a casino town. It shows you the range of roads the same trades could have taken."], { after: "It can’t tell you anything about trades you never had. If your 50 trades were lucky, all thousand lines are lucky too." })],
    ["Look at the bad end", explain("bad", "Plan for the 95th worst, not the middle", ["Sort the thousand worst falls from small to large. The middle one is a normal life. The one that’s worse than 95 out of 100 is what you should be able to survive.", "The very worst is there to scare you. It’s rare, but it isn’t impossible."], { table: [["Number", "What it’s for"], ["Middle fall", "What to expect"], ["95th fall", "What to plan your risk around"], ["Worst fall", "What would mean something’s wrong, if you pass it"]] })],
  ],
  practice: [
    ["Feel the spread", lab("spread", "A hundred orders", "Put in a system like yours. Compare the usual fall with the ugliest. How many times bigger is it?", "futures", { win: 45, reward: 1.5, risk: 1 })],
    ["What does it say?", quiz("say", "Quick check", [q("In your backtest the worst fall was 9%. Shuffled, the 95th worst is 17%. Which do you plan for?", ["9%", "17%"], 1, "You happened to live a kind order."), q("Shuffling shows every line ending above zero in R. Does that prove an edge?", ["Yes", "No. The same trades always add up to the same total"], 1, "It shows the road, not the destination."), q("What can’t Monte Carlo tell you?", ["How deep a normal fall is", "Whether the market will change"], 1, "It only knows the trades you give it.")]), drill("recover", ["recover"], "How far back up from each fall?", 6)],
  ],
  challenge: ["Your worst path", todo("shuffle", "Shuffle your own trades", ["Collect your results in R: from the backtest, or your clean replay trades if you have at least 50.", "Give the list to an AI that can run code. Ask: “Shuffle these 1,000 times. At 1% risk, tell me the middle, 95th and worst drawdown, and the longest losing run.”", "Ask it to show five of the lines, including the worst.", "No AI? Use the lab above with your win rate and average win."]), write("path", "Your three numbers", "You’ll need them on Thursday.", ["My middle, 95th and worst fall at 1% risk", "My longest losing run", "How I’d feel in the middle of the 95th one"])],
  reveal: ["How does small become big?", explain("next", "The other side of risk", ["You’ve spent a day on how bad it can get. Tomorrow: how a small advantage, repeated, turns into something large. And what quietly eats it."])],
  journal: ["Could you keep the rules through your 95th worst fall? Be honest."],
  tutor: ["Monte Carlo: shuffling the same trades many times to see the range of falls; plan for the 95th worst, not the middle; it can’t fix lucky input.", "What does shuffling change, and what stays the same?", "Which fall do you plan for, and why?", "What can’t it tell you?"],
});
