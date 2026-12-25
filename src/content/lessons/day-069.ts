import { lesson, q, quiz, todo, write } from "./build";

export const day069 = lesson(69, {
  recall: [
    q("CPI comes out as expected. What tends to happen?", ["Not much", "A big rise", "A big fall"], 0, "It was priced in."),
    q("Which is a hawkish surprise?", ["Holding rates when a cut was expected", "Cutting when a hold was expected"], 0, "Tougher than people thought."),
    q("The gap between two countries’ rates is getting smaller. The higher-paying currency tends to…", ["weaken", "strengthen"], 0, "Its advantage is shrinking."),
    q("What are the two moves on a decision day?", ["The number, then the words", "The open, then the close", "Asia, then London"], 0, "And they can go opposite ways."),
  ],
  practice: [["Gather the facts", todo("facts", "Twenty minutes of reading", ["Choose one pair. It’s best if it’s the one you trade.", "For both currencies: what’s the current rate, and what did the bank last say?", "Look at the calendar: what big releases are coming next week for either side?", "Open the daily and H4 charts. Trend or range? Where are the two nearest zones?"])]],
  challenge: ["Your first outlook", write("outlook", "Five lines, then lock it in", "One line each. You’ll be scored on it next Saturday, so write something that can be wrong.", ["Pair and direction: up, down or sideways next week", "What’s driving it", "The release or event that matters most", "The price that would prove me wrong", "How sure I am, out of 100"])],
  reveal: ["Read them out", todo("read", "The others may ask one question", ["Could anyone tell next Saturday whether this was right? If not, rewrite the line.", "“It may go up or down depending on news” can’t be wrong, so it’s worth nothing.", "Being 60% sure is fine. Being 60% sure and right about 6 times in 10 is excellent."]), quiz("wrap", "Week 10 in five questions", [
    q("What moves price most?", ["Good news", "A surprise", "Big numbers"], 1, "Compared with what was expected."),
    q("Who sets the US interest rate?", ["The president", "The Federal Reserve", "Big banks"], 1, "At eight meetings a year."),
    q("An outlook must include…", ["a profit target", "what would prove it wrong", "at least three pairs"], 1, "Otherwise you can never learn from it."),
    q("Higher unemployment than expected tends to…", ["lift the dollar", "weaken the dollar"], 1, "It makes cuts more likely."),
    q("Is an outlook a trade signal?", ["Yes", "No. Your rulebook still decides when to trade"], 1, "The outlook is the weather. The rulebook is the driving."),
  ])],
  journal: ["What was the hardest line to write?"],
  tutor: ["writing a five-line weekly outlook: pair and direction, driver, key event, price that proves it wrong, and confidence out of 100; it must be possible to be wrong. Never give your own forecast.", "What would prove your outlook wrong?", "Why put a number on how sure you are?", "What’s the difference between an outlook and a trade?"],
});
