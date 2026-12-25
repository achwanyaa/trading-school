import { lab, lesson, lookBack, q, quiz, todo, write } from "./build";

export const day104 = lesson(104, {
  recall: [
    q("At 0.7% risk, about how many losses in a row make a 10% fall?", ["5", "15", "50"], 1, "15 × 0.7% is about 10%."),
    q("Kelly for a 50% win rate at 1R is…", ["0%", "50%"], 0, "There’s no edge."),
    q("Compounding works best with…", ["small falls", "big wins"], 0, "Falls are what slow it down."),
    q("Shuffled trades show…", ["the range of falls you might live through", "next month’s result"], 0, "Not the future, but the shape of it."),
  ],
  practice: [["Bring both pages", lookBack("plan", "Your growth plan", "Thursday’s numbers.", "d102-plan"), lookBack("path", "Your worst path", "And Monday’s.", "d99-path")]],
  challenge: ["Your plan against your worst", lab("against", "Put them together", "Use your real numbers and your plan’s risk. Is the ugliest fall inside what you said you’d accept?", "futures"), write("decide", "Lower or keep", "Raising isn’t on the list this week.", ["My risk is staying the same, or going down to", "Because", "The number that would make me look again"])],
  reveal: ["Say it to someone", todo("say", "One minute each", ["Say your risk, your accepted fall and what you’ll do at half of it, without looking.", "If you can’t remember it, it’s too complicated."]), quiz("wrap", "Week 15 in four questions", [
    q("Monte Carlo helps you choose…", ["your entry", "a risk you can survive"], 1, "It shows the range of falls."),
    q("+30% then −30% is…", ["0%", "−9%"], 1, "1.3 × 0.7 is 0.91."),
    q("The reason to use a small fraction of Kelly is…", ["you don’t know your true win rate", "brokers require it"], 0, "You only have a range."),
    q("A plan nobody else has read is…", ["private", "easy to break"], 1, "That’s why you signed each other’s."),
  ])],
  journal: ["What’s the difference between the risk you want and the risk you chose?"],
  tutor: ["checking a growth plan against the worst Monte Carlo path, and lowering or keeping risk with a reason.", "What did you decide, and why?", "What would make you look again?", "Say your whole plan in three sentences."],
});
