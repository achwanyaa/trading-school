import { guess, catchAi, contest, drill, explain, lab, lesson, q } from "./build";

export const day036 = lesson(36, {
  open: ["Wrong six times out of ten", guess("open", "One trader wins 9 trades out of 10. Another loses 6 out of 10. Who makes more money?", ["The first", "The second", "You can’t tell yet"], 2, "It depends how much they win and lose each time. Nine tiny wins and one huge loss can empty an account.", "Today you learn the two numbers that decide it, together.")],
  recall: [
    q("Two similar trades of 1% each can lose about…", ["1% together", "2% together", "0%"], 1, "If they move together, they add up."),
    q("Which risk per trade survived every round last Friday?", ["The smallest ones", "The biggest ones", "None"], 0, "Small risks kept everyone in the game."),
    q("What must you know before choosing a size?", ["The stop distance", "The target", "The trend"], 0, "Risk and stop give you the size."),
  ],
  learn: [
    ["Count in R", explain("r", "R is what you risked", ["If you risk $10 and make $20, that’s +2R. If the stop is hit, that’s −1R. R lets you compare a $5 trade with a $500 one, because it measures the decision and not the account.", "From now on, talk about results in R."], { table: [["Planned risk", "Result", "In R"], ["$10", "+$25", "+2.5R"], ["$10", "−$10", "−1R"], ["$40", "+$20", "+0.5R"], ["$40", "−$60", "−1.5R (slippage, or a moved stop)"]] })],
    ["Being right isn’t the point", explain("exp", "Expectancy: the average trade", ["He loses six trades in ten and still gets paid. Four wins of 2R make 8R. Six losses cost 6R. That leaves +2R over ten trades, or +0.2R for each.", "That average is called expectancy. It’s the win rate times the size of a win, minus the loss rate times the size of a loss."], { after: ["A 90% win rate can lose money: nine wins of 0.1R are wiped out by one loss of 1R.", "So never ask “how often does it win?” without asking “how much, when it does?”"] })],
  ],
  practice: [
    ["Turn it into R", drill("r-drill", ["r_multiple"], "Divide the result by what you planned to lose.", 8), drill("exp-drill", ["expectancy"], "Wins minus losses, for the average trade.", 8)],
    ["What must it win?", drill("even", ["breakeven"], "The bigger the wins, the fewer you need.", 8), catchAi("catch", "System A wins 70% and wins pay 0.4R. System B wins 35% and wins pay 2.5R. Which is better, before costs?", 1, [["System A", "70% is twice as good as 35%.", "0.7 × 0.4 is 0.28. Take away 0.30 for the losses and it’s −0.02R. It loses."], ["System B", "0.35 × 2.5 is 0.875. Take away 0.65 for the losses: +0.225R a trade.", "It loses most of the time and still makes money. That takes patience."], ["They’re the same", "Higher win rate and higher payoff cancel out.", "They don’t cancel here. Work out the average for each."]])],
  ],
  challenge: ["Build one that wins 40% and still grows", lab("build", "Your system", "Set the win rate to 40%. How big must the wins be before the average turns positive? Then make it +0.2R.", "edge", { win: 40, reward: 1 }), contest("race", "Which would you trade?", "Four systems. Don’t run them yet. Work out the average trade for each, then choose.", { q: "Which one will you trade?", seed: 367, trades: 150, options: [{ name: "The crowd-pleaser", detail: "Wins 80%, pays 0.2R", win: 0.8, reward: 0.2, risk: 1 }, { name: "The coin", detail: "Wins 50%, pays 1R", win: 0.5, reward: 1, risk: 1 }, { name: "The patient one", detail: "Wins 40%, pays 2R", win: 0.4, reward: 2, risk: 1 }, { name: "The long shot", detail: "Wins 15%, pays 5R", win: 0.15, reward: 5, risk: 1 }] }, ["The averages are −0.04R, 0, +0.2R and −0.1R. The one that wins most often loses money.", "Look at the patient one’s worst stretch. That’s the price of a 40% win rate."])],
  reveal: ["It worked, until you added the costs", explain("next", "One thing is missing", ["None of these systems paid any spread. Tomorrow they will."])],
  journal: ["Would you rather win often or win big? Could you sit through what that means?"],
  tutor: ["R multiples (result ÷ planned risk), expectancy (win rate × average win − loss rate × average loss) and break-even win rate; a high win rate can still lose money.", "What’s R, and why use it instead of dollars?", "How can a system that loses 60% of the time make money?", "Why is a 90% win rate not enough to know?"],
});
