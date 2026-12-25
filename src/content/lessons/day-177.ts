import { explain, guess, lesson, levels, lookBack, q, replay, results, rounds, write } from "./build";

export const day177 = lesson(177, {
  open: ["One thing", guess("open", "A football team loses because it can’t defend corners. It has one training session left. What should it practise?", ["A bit of everything", "Corners"], 1, "Tonight you only practise your corner.")],
  recall: [
    q("“I’m disciplined” is…", ["a strength", "not a strength until there’s a number"], 1, "212 of 215 is."),
    q("Which comes first in an audit?", ["Counting", "Explaining"], 0, "Otherwise you’ll find what you want."),
    q("Two friends see another weakness in you. Most likely…", ["they’re right", "they’re jealous"], 0, "They’ve watched you."),
  ],
  learn: [
    ["Train it on purpose", explain("train", "Make it small, and make it count", ["Turn the weakness into one thing you can see in every trade. Not “be patient”, but “say the three reasons out loud before I click”.", "Then do it thirty times, and count only that."], { table: [["Weak score", "One thing to do in each trade"], ["Rules", "Read the rule out loud, then trade"], ["Loss control", "Place the stop first, then work out the size, then breathe"], ["Patience", "Move at least five candles between trades"], ["Chart reading", "Say trend or range and the nearest level, first"], ["Exits", "Write the exit down before you enter, and don’t touch it"]] })],
    ["What thirty can do", explain("can", "And what it can’t", ["Thirty trades won’t prove anything about your edge. They can change a habit, if you do the same small thing each time.", "Half an hour a week on your weakest score, for the next six months, is worth more than another course."])],
  ],
  practice: [
    ["Choose it", lookBack("weak", "Your weakness from yesterday", "Read the last line.", "d176-audit"), write("focus", "Tonight’s one thing", "It must be something your partner can see.", ["The weak score", "The one thing I’ll do in each of the 30 trades", "Who watches me"])],
    ["Warm up slowly", rounds("calls", "Eight calls, out loud", "Do your one thing here as well, before every answer.", "rule_call", 17717, 8), levels("levels", "Mark first, then trade", "Two charts. Take your time.", 17719, 2)],
  ],
  challenge: ["Thirty on one skill", replay("thirty", "Thirty, slowly", ["Your partner counts how often you did your one thing. The rest doesn’t matter tonight.", "If you run out of time, finish another day. It’s saved."], { seed: 17777, trades: 30, minutes: 15 })],
  reveal: ["How many out of thirty?", results("results", "thirty", ["Look at the line for your weak score. Then ask your partner for their count.", "Did it get better towards the end, or worse? When did you forget?"]), explain("next", "What happens when the course is gone?", "In five days nobody will ask you to sit down and do this. Tomorrow you’ll write what does.")],
  journal: ["How many times did you do it, and what made you forget?"],
  tutor: ["training one weak skill on purpose: one visible action per trade, thirty times, counted by a partner; it builds a habit but proves nothing about an edge.", "What was your one thing?", "When did you forget it?", "How will you keep training it after the course?"],
});
