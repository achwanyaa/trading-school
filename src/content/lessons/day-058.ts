import { card, cards, explain, guess, lesson, OWN_RULES, q, replay, results, write } from "./build";

export const day058 = lesson(58, {
  open: ["Three in a row", guess("open", "You’ve just lost three trades, all by the rules. Your chest is tight. You see something that nearly looks like your setup. What’s about to happen?", ["A great trade", "A revenge trade", "Nothing"], 1, "Your body has decided before your head has been asked.", "It has a name: tilt. Today you learn what yours feels like.")],
  recall: [
    q("Which mistake do you fix first?", ["The most common", "The most expensive", "The newest"], 1, "Count in R."),
    q("Which works better?", ["Promising to be good", "Making the mistake hard to do"], 1, "Obstacles don’t get tired."),
    q("You lose 1R with every rule kept. Is that a leak?", ["Yes", "No, it’s the cost of doing business"], 1, "Only broken rules are leaks."),
  ],
  learn: [
    ["Four kinds of tilt", explain("kinds", "Which one is yours?", "Tilt is any mood that makes you trade differently from your plan.", { table: [["Kind", "What it says", "What it does"], ["Revenge", "“I’ll get it back”", "Bigger size, worse setups"], ["Fear", "“I can’t lose again”", "Skips good trades, closes winners early"], ["Boredom", "“Something must happen”", "Invents setups"], ["Winning streak", "“I can’t lose”", "Bigger size, fewer checks"]], after: "The last one surprises people. More accounts are hurt after a good week than you’d think." })],
    ["Cooling down", explain("cooldown", "Rules for when you can’t think", ["Decide now: after two losses in a row, I stop for 30 minutes. After my daily halt, the laptop closes. After a big win, my next trade is my normal size.", "Leave the room. Your body calms down before your thoughts do."], { after: "If trading starts to hurt your sleep, your money or your family, stop and tell someone. That matters more than any lesson here." })],
  ],
  practice: [
    ["Name the mood", cards("mood", "Seven sentences", "Which kind of tilt is it?", ["Revenge", "Fear", "Boredom", "Winning streak"], [
      card("“This pair owes me money.”", 0, "No market owes anybody anything."),
      card("“I’ll skip this one, the last two lost.”", 1, "The last two know nothing about this one."),
      card("“It’s quiet. I’ll have a look at the 1-minute chart.”", 2, "Looking for something to do."),
      card("“I’m reading it perfectly today. Let’s double up.”", 3, "Four wins in a row happen to coins too."),
      card("“I’ll take the profit now, before it disappears.”", 1, "Fear dressed up as good sense."),
      card("“One more, then I’ll stop. I’m nearly back to zero.”", 0, "Zero isn’t a price on the chart."),
      card("“My setup isn’t there, but this one’s close.”", 2, "Close is boredom talking."),
    ])],
    ["Write your own", write("cool", "My cool-down rules", "Make them physical. Stand up, close, walk, drink water.", ["My kind of tilt, and how it feels in my body", "After two losses in a row I will", "After a big win I will"])],
  ],
  challenge: ["Three planned losses", replay("lose", "Lose on purpose", ["Take three trades and let all three hit a very close stop: 3 pips. You know they’ll probably lose. Pay attention to what your body does anyway."], { seed: 5858, trades: 3, volPips: 4, rules: null }), write("decide", "Stop now", "Don’t trade. Write first.", ["Do I want to trade right now, and why?", "What does my cool-down rule say?"]), replay("next", "Five more, only if your rule allows it", ["If your rule says stop, take a ten-minute walk first. Then five normal trades."], { seed: 5868, trades: 5, rules: OWN_RULES, minutes: 15 })],
  reveal: ["Even when it was planned", results("results", "next", ["You knew those losses were coming. Did they still change the next five trades?"])],
  journal: ["What does tilt feel like in your body, before your thoughts arrive?"],
  tutor: ["tilt: revenge, fear, boredom and winning streaks; physical cool-down rules; when to stop altogether and talk to someone.", "Which kind of tilt is yours?", "What’s your cool-down rule?", "Why can a winning streak be dangerous?"],
});
