import { guess, card, cards, explain, lesson, q, todo, write } from "./build";

export const day044 = lesson(44, {
  open: ["Meet me near the shop", guess("open", "“Meet me near the big shop in the morning.” Three friends turn up. What happens?", ["They all meet", "They’re in three places at three times", "Nobody comes"], 1, "Near, big and morning mean something different to each of them.", "Most trading rules are written like that. Today yours won’t be.")],
  recall: [
    q("What’s cherry-picking?", ["Showing only the examples that worked", "Choosing one market", "Taking profit early"], 0, "Your eye does it without asking you."),
    q("Why trade only one setup for now?", ["Others don’t work", "So you see the same thing often enough to learn", "It’s less work"], 1, "A hundred trades of one kind tell you something."),
    q("Which is the better way to collect examples?", ["Scroll until you see a good one", "Go day by day and note every one"], 1, "That way the failures get counted."),
  ],
  learn: [
    ["Rules without opinions", explain("rules", "If this, and this, and this", ["An entry rule is a list of things that are either true or false. If all are true, you trade. If one is false, you don’t.", "Words like strong, clean, clear and near are where the trouble hides. Swap them for numbers."], { table: [["Fuzzy", "Clear"], ["Strong candle", "Closes in the top quarter of its range"], ["Near support", "Within 5 pips of the zone"], ["Good spread", "1.5 pips or less"], ["In the morning", "11:00 to 13:00 Nairobi time"], ["Trending", "Last two highs and last two lows are both higher"]] })],
    ["How many conditions?", explain("many", "Three to five is plenty", ["With one condition you’ll trade noise. With twelve you’ll never trade, or you’ll have built something that only fits last month.", "Write where, when, what triggers it, and what cancels it."], { after: "What cancels it matters as much as what starts it. For example: “if I’m not in within three candles, it’s gone”." })],
  ],
  practice: [
    ["Clear or fuzzy?", cards("fuzzy", "Ten lines from real rulebooks", "Could a stranger follow it?", ["Clear", "Fuzzy"], [
      card("“Enter at market when a 15-minute candle closes above the Asian high.”", 0, "Time, event and order type."),
      card("“Avoid choppy conditions.”", 1, "Give it a number, such as a range under 20 pips."),
      card("“Skip Fridays after 6 pm.”", 0, "Nobody can argue with that."),
      card("“Wait for confirmation.”", 1, "What confirms it?"),
      card("“Only if the hourly 50 average is rising over the last 10 candles.”", 0, "You can check it."),
      card("“Enter on a decent pullback.”", 1, "How many pips is decent?"),
      card("“Maximum two trades a day.”", 0, "It’s a count."),
      card("“Take it if it feels right.”", 1, "That’s the opposite of a rule."),
      card("“Cancel the order if it hasn’t filled in 45 minutes.”", 0, "It has a clock."),
      card("“Look for a strong level.”", 1, "Say what makes it strong, such as two turns in the last week."),
    ])],
    ["Write yours", write("entry", "Your entry rules", "Start each line with a word a computer would understand: when, if, only, cancel.", ["Where: the place on the chart", "When: hours and days", "Trigger: the exact event that puts me in", "Order type, and why", "Cancel: when the idea is dead"])],
  ],
  challenge: ["The hole hunt", todo("hunt", "Break each other’s rules", ["Swap rules. You have ten minutes with your partner’s list and any real chart in MT5.", "Find a moment where the rule could be read two ways. Show it to them.", "They don’t get to explain what they meant. They rewrite the line.", "Swap again until everybody’s rules have been attacked once. Three holes each is a good score."]), write("fixed", "What had to change", "Write the lines that changed. Keep the old ones too.", ["The hole they found, and how I closed it"])],
  reveal: ["You’re in. Now when do you leave?", explain("next", "The missing half", ["Everyone has a rule for getting in. Hardly anyone has one for getting out. That’s tomorrow."])],
  journal: ["Which word in your rules was hiding an opinion?"],
  tutor: ["entry rules as true-or-false conditions: where, when, trigger, order type and what cancels it; replacing fuzzy words with numbers; three to five conditions.", "Read me your trigger. Could a stranger follow it?", "What cancels your trade idea?", "Why is having twelve conditions a problem?"],
});
