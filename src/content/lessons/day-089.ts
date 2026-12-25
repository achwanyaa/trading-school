import { card, cards, drill, explain, lesson, q, rounds } from "./build";

export const day089 = lesson(89, {
  open: ["Luck on trial", explain("rules", "Being sure costs you", ["Ten track records. Vote: hard to explain by luck, or could easily be luck.", "Before each one, say out loud how sure you are: 50, 75 or 100. If you say 100 and you’re wrong, you lose double. Keep the score on paper."])],
  recall: [
    q("Which verdict tells you to change the rules?", ["No edge", "Not enough trades"], 0, "The other one says keep going."),
    q("Does a trade that broke a rule belong in the evidence?", ["Yes, if it won", "No"], 1, "It says nothing about the rules."),
    q("+30R after 100 trades of 1R. Luck?", ["Easily", "Hard to explain by luck"], 1, "The line is 20R."),
  ],
  practice: [["Warm up", drill("warm", ["luck_line", "expectancy"], "The square root trick, fast.", 10)]],
  challenge: ["Skill or luck?", rounds("ten", "Ten records", "Work out the line before you vote: twice the square root of the number of trades.", "luck", 8989, 10, "Now add your confidence points. Who was sure and right? Who was sure and wrong?"), cards("harder", "Five harder ones", "Now the story matters as much as the numbers.", ["Probably skill", "Probably luck", "Not enough to say"], [
    card("+50R in 400 trades. The best of 200 channels run by one company.", 1, "The luck line is 40R, but they picked the best of 200. Some channel was always going to do that."),
    card("+50R in 400 trades. One person, one system, announced before it started.", 0, "Same numbers, much stronger evidence."),
    card("+15R in 12 trades, risking 1R each and winning up to 5R.", 2, "Two big wins could be the whole story."),
    card("+90R in 700 trades, but +70R came from one trade.", 1, "Take it away and there’s +20R in 699 trades."),
    card("−10R in 60 trades.", 2, "Bad luck can easily do that. So can a bad system."),
  ])],
  reveal: ["How sure were you?", explain("sure", "Count your 100s", ["When you said 100, how often were you right? If it’s less than nearly always, start saying 75.", "Knowing how sure to be is a skill, and very few people practise it."])],
  journal: ["When were you too sure today?"],
  tutor: ["telling skill from luck: twice the square root of trades, whether the record was picked from many, whether one trade made the result, and matching how sure you are to the evidence.", "Why does it matter how many others tried?", "What changes if one trade made most of the profit?", "How often were your 100s right?"],
});
