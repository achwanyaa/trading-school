import { contest, explain, guess, lab, lesson, q, quiz, rounds } from "./build";

export const day085 = lesson(85, {
  open: ["A hundred monkeys", guess("open", "A hundred people flip coins and call it trading. Each makes 50 trades. Will the best one look skilled?", ["No, they’d all end near zero", "Yes, the best will look like a star"], 1, "With enough people, someone always has a brilliant run. They’ll believe it themselves.", "Today you’ll meet that person.")],
  recall: [
    q("Three correct outlooks out of three. What does that prove?", ["You’re skilled", "Very little"], 1, "A coin does that one time in eight."),
    q("What makes a forecast possible to score?", ["It says what would prove it wrong", "It sounds sure"], 0, "Otherwise it can’t fail."),
    q("What does variance do to a good system?", ["Gives it bad months", "Makes it better"], 0, "Same edge, different luck."),
  ],
  learn: [
    ["What luck looks like", explain("look", "Pure chance draws lovely lines", ["Flip a coin 200 times. Add 1 for heads and take away 1 for tails. The line will wander. It’ll have trends, crashes and recoveries. None of them mean anything.", "People expect luck to look messy and balanced. It doesn’t. It looks like a story."])],
    ["The winner’s trick", explain("winner", "You only see the ones who won", ["For every trader showing a great year, there are many who had a terrible one and went quiet. Looking only at the winners is called survivorship bias.", "So a good record means more if you knew the person before it started, and less if you found them because of it."], { after: "Next time someone shows you a great result, ask: how many others tried?" })],
  ],
  practice: [
    ["The luckiest of many", lab("best", "Add more people", "Everyone here is flipping a coin. Slide the number of people up. Watch the best line.", "best_of", { people: 10, trades: 50 }), quiz("think", "Quick check", [q("1,000 people each flip a coin 10 times. About how many get 10 heads?", ["None", "About one", "About 100"], 1, "One chance in 1,024 each."), q("A signal seller shows ten winning weeks. What do you want to know?", ["How many other channels they closed", "Their favourite indicator"], 0, "Someone running 20 channels will always have one good one to show."), q("A line rises smoothly for 50 trades. Can luck do that?", ["Yes", "No"], 0, "Not often. But look at enough lines and you’ll find one.")])],
    ["Coin or not?", rounds("luck", "Six records", "Total R against twice the square root of the number of trades. Above it, luck is a poor explanation.", "luck", 8585, 6)],
  ],
  challenge: ["Find the skilled one", contest("hundred", "Four coins and a trader", "Four of these flip coins. One has a small, real edge. You can’t tell from the names. Pick the skilled one after you’ve seen how close it gets.", { q: "Who has the edge? This is a blind guess, and that’s the point.", seed: 858, trades: 100, options: [{ name: "Amina", detail: "100 trades, risks 1%", win: 0.5, reward: 1, risk: 1, bots: 2, link: 0 }, { name: "Baraka", detail: "100 trades, risks 1%", win: 0.5, reward: 1, risk: 1 }, { name: "Chebet", detail: "100 trades, risks 1%", win: 0.55, reward: 1, risk: 1, bots: 3, link: 0 }, { name: "Dan", detail: "100 trades, risks 1%", win: 0.5, reward: 1, risk: 1, bots: 4, link: 0 }, { name: "Eshe", detail: "100 trades, risks 1%", win: 0.5, reward: 1, risk: 1, bots: 5, link: 0 }] }, ["Chebet had the edge: 55% wins. Did they finish on top? If not, you’ve just seen luck beat skill over 100 trades. If they did, ask how sure you’d have been without being told.", "The names are made up, and so are the results."]), lab("again", "How big can luck get?", "100 people, 100 trades. How much does the luckiest coin-flipper make? Remember that number.", "best_of", { people: 100, trades: 100 })],
  reveal: ["You probably picked a coin flipper", explain("next", "So when can you tell?", ["If 100 trades aren’t enough, how many are? Tomorrow you’ll guess, then find out."])],
  journal: ["Think of someone whose results impressed you. What don’t you know about them?"],
  tutor: ["randomness on an equity curve, survivorship bias (only seeing the winners), and why the best of many coin-flippers looks skilled.", "Why does pure luck look like a story?", "What’s survivorship bias?", "What would you ask someone with a great record?"],
});
