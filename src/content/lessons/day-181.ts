import { exam, explain, lesson, lookBack, q, todo, write } from "./build";

export const day181 = lesson(181, {
  recall: [
    q("The rehearsal hit its target, but broke the daily limit once. The evidence says…", ["go", "no-go"], 1, "In a real one, it would’ve ended that day."),
    q("Inside every limit, target missed by 2%. The evidence says…", ["you kept the rules, and more time may be all you need", "you failed"], 0, "That’s a good record. It isn’t a pass yet."),
  ],
  challenge: ["Test 6", exam("test", "The final test", ["The questions cover weeks 23 to 26. On your own, no notes."], 155, 181), lookBack("final", "The final numbers", "Read them out loud.", "d180-final"), lookBack("rules", "What you agreed before", "What did you say the rehearsal must show?", "d179-rules"), write("evidence", "What does the record say?", "Straight answers. A no isn’t a failure. It’s the evidence.", ["Did it run for the full four weeks, with a complete record?", "Did it stay inside every limit, on equity, every day?", "Who checked my numbers against the statement?"]), write("decide", "Go or no-go", "Only evidence counts. Any no above means no-go. No-go is the right answer for most people, and nobody here will think less of you.", ["Go or no-go on a paid challenge", "The evidence for it", "The evidence against it", "If go: the most I’ll spend, and when I stop. If no-go: what I do instead", "When I’ll look at this again"])],
  reveal: ["Read the decisions out", todo("read", "No arguing, only one question", ["Each of you reads your decision. The others may ask one question: “Which number is that based on?”", "Everybody signs everybody’s. You can have different answers and still be a team."]), explain("next", "Tomorrow there’s no test", ["Come at any time. Bring something nice to drink. You’re going to meet someone you haven’t seen since January."])],
  journal: ["What would the you from January think of this decision?"],
  tutor: ["everything in stage 6, for anyone who wants to go over a question they missed, and making a go or no-go decision from the record. Don’t push either way.", "Which number is your decision based on?", "What speaks against it?", "Why is no-go a good answer?"],
});
