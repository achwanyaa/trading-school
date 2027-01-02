import { guess, card, cards, checklist, explain, lesson, q, todo, write } from "./build";

export const day043 = lesson(43, {
  open: ["The menu with 200 dishes", guess("open", "One cook makes 200 dishes. Another makes three. Whose will be better after a year?", ["The one with 200", "The one with three"], 1, "Making the same thing hundreds of times teaches you what goes wrong.", "This week you write your own rulebook. It starts with choosing one thing.")],
  recall: [
    q("What can you say after 20 trades?", ["The system works", "Very little for certain", "The system fails"], 1, "The range is still huge."),
    q("What turns a feeling into a rule?", ["Writing it so anyone can check it", "Believing in it", "Using it for a year"], 0, "If two people can disagree, it isn’t a rule yet."),
    q("Which idea about hours is right for EUR/USD?", ["All hours are the same", "It’s usually liveliest when London and New York are both open", "Midnight is best"], 1, "In January that’s about 4 pm to 8 pm in Nairobi."),
  ],
  learn: [
    ["One of everything", explain("one", "One market, one session, one pattern", ["You could trade 30 pairs, all day, with six setups. You’d never see the same thing often enough to learn from it.", "So choose one market. One time of day you can really be there. One pattern you can draw from memory."], { after: "This isn’t for ever. It’s until you have a hundred trades of the same kind to look at." })],
    ["Fair examples", explain("fair", "Collect the bad ones too", ["It’s easy to scroll back and find ten beautiful examples. Your eye skips the ones that failed.", "Go through the chart from left to right, one day at a time, and write down every time the pattern appeared. The ugly ones are the most useful."], { after: "Finding only the good ones is called cherry-picking. It’s the most common way people fool themselves." })],
  ],
  practice: [
    ["Narrow or vague?", cards("narrow", "Would two people find the same trades?", "Decide, then see if anyone disagrees.", ["Narrow enough", "Too vague"], [
      card("EUR/USD, 11 am to 1 pm, first 15-minute close outside the Asian range.", 0, "Market, time and pattern are all there."),
      card("Any pair that’s trending nicely.", 1, "What’s nicely?"),
      card("Gold, New York hours, price returning to yesterday’s high.", 0, "Clear place, time and market. The entry still needs work."),
      card("Buy when support holds.", 1, "Which support, and how do you know it held?"),
      card("USD/JPY, 4 pm to 7 pm, pullback to the 1-hour 20 average in an uptrend.", 0, "You can look for that on any day."),
      card("Whatever looks good on the day.", 1, "That’s a mood, not a setup."),
    ])],
    ["Choose yours", write("setup", "Your setup, first draft", "Choose something you can be at the screen for. You’ll sharpen the words tomorrow.", ["My market", "My hours, in Nairobi time", "My pattern, in one sentence", "Why I chose it"])],
  ],
  challenge: ["Find 20 examples", checklist("twenty", "Scroll, don’t hunt", ["Open your market in MT5 on your timeframe. Go back at least two months, then move forward one day at a time.", "Write each example down as you find it: date, what happened next, and how far it went in pips. Don’t skip the bad ones. If it takes longer than today, finish over the week."], ["Everyone picked a start date before looking at the chart", "Everyone wrote down every example in order, good or bad", "Everyone has at least 10 examples so far", "Everyone has some that failed", "Everyone took a screenshot of one good and one bad"])],
  reveal: ["Can you say it in one sentence?", todo("say", "The one-sentence test", ["Say your setup in one sentence. The others draw what they heard.", "If the drawings look different, your sentence isn’t finished. Tomorrow you’ll fix it."])],
  journal: ["Out of the examples you’ve found, how many went wrong? Was that more than you expected?"],
  tutor: ["choosing one market, one session and one pattern; collecting examples in order, including failures; cherry-picking.", "What’s your setup in one sentence?", "Why one market and not ten?", "How do you stop yourself from picking only good examples?"],
});
