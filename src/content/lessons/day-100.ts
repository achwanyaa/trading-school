import { card, cards, explain, guess, lab, lesson, q, write } from "./build";

export const day100 = lesson(100, {
  open: ["Same average, different money", guess("open", "Account A makes 10% every month. Account B makes +60% then −40%, over and over. Both average 10% a month. Which grows more?", ["A", "B", "They’re the same"], 0, "B turns $100 into $160, then into $96. It’s shrinking, with a 10% average.", "Averages lie when results multiply.")],
  recall: [
    q("Your backtest fell 8% at worst, and the shuffled 95th is 15%. Plan for…", ["8%", "15%"], 1, "The order you lived was one of many."),
    q("Shuffling trades changes…", ["the total in R", "the road there"], 1, "The same cards in a different order."),
    q("A 40% fall needs a gain of…", ["40%", "about 67%"], 1, "40 ÷ 60."),
  ],
  learn: [
    ["Growth on growth", explain("growth", "Compounding", ["If you make 3% and leave it in, next month’s 3% is worked out on a bigger number. After 12 months you have 42.6% more, not 36%.", "It feels like nothing for a long time. Then it doesn’t."], { table: [["3% a month", "$100 becomes"], ["1 year", "$143"], ["2 years", "$203"], ["5 years", "$589"]], after: "3% a month, every month, is far better than most professionals manage. It’s here to show the shape, not to promise you anything." })],
    ["Swings slow you down", explain("drag", "The hidden brake", ["Lose 10% and gain 10%, and you’re down 1%. Lose 50% and gain 50%, and you’re down 25%. The bigger the swings, the more they cost.", "So two ways to grow faster: make more, or swing less. The second one is easier."], { after: "A rough rule: the brake is about half the square of the swing. A 10% swing costs about 0.5% each time. A 40% swing costs about 8%." })],
  ],
  practice: [
    ["Steady or wild?", lab("two", "Two accounts, same average", "Start with swings of 10%. Then slide them up. At what size does the swinging account stop growing at all?", "compound", { avg: 3, swing: 10 })],
    ["Which grows more?", cards("grow", "Six pairs", "A or B? Both repeat for ever.", ["A", "B", "About the same"], [
      card("A: +5%, +5%. B: +20%, −10%.", 0, "A gives 10.25% over two. B gives 1.2 × 0.9, which is 8%."),
      card("A: +50%, −50%. B: 0%, 0%.", 1, "A loses 25% every two rounds. Doing nothing wins."),
      card("A: +2%, +2%. B: +30%, −25%.", 0, "B is 1.3 × 0.75, which is 0.975. It’s shrinking."),
      card("A: +10%, −5%. B: −5%, +10%.", 2, "The order doesn’t change the end."),
      card("A: +100%, −50%. B: +1%, +1%.", 1, "Doubling then halving gets you exactly nowhere."),
      card("A: +12%, −4%. B: +4%, +4%.", 1, "A is 7.5%, B is 8.2%. Same average, less swing."),
    ])],
  ],
  challenge: ["Say which grows more", lab("beat", "Beat steady", "Steady makes 2% a month. The other averages 4% with big swings. How big can the swings get before steady wins? Set the average to 4 and find the swing where it ends at about $328, which is what 2% a month makes in five years.", "compound", { avg: 4, swing: 10 }), write("rule", "In one sentence", "You’ll be glad of it when you’re tempted.", ["Why smaller swings can beat bigger averages"])],
  reveal: ["So why not risk more?", explain("next", "There’s a best amount", ["If you have an edge, risking more grows faster, until the swings eat the growth. So somewhere there’s a top.", "Tomorrow you’ll find it, and find out why sensible people stay well below."])],
  journal: ["Would you rather have the exciting account or the steady one? Which one do you trade like?"],
  tutor: ["compounding (growth on growth) and how big swings slow it: +50% then −50% loses 25%; the same average with smaller swings grows more. No promises about returns.", "How can an account with a positive average shrink?", "Why does losing 10% then gaining 10% leave you short?", "What’s the easier way to grow faster?"],
});
