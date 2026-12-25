import { card, cards, explain, guess, lesson, q, quiz, todo, write } from "./build";

export const day071 = lesson(71, {
  open: ["Three minutes to go", guess("open", "US inflation comes out in three minutes. Your setup has just appeared. What’s the best plan?", ["Enter quickly", "Whatever your written rule says about news", "Enter with a tight stop"], 1, "In three minutes the spread may be ten times wider. A tight stop won’t be filled where you think.", "Today you’ll write that rule.")],
  recall: [
    q("What must every outlook include?", ["What would prove it wrong", "A chart", "A guarantee"], 0, "So it can be scored."),
    q("You’re 70% sure of each outlook. Over ten of them, about how many should be right?", ["10", "7", "5"], 1, "That’s what 70% means."),
    q("Which release tends to move the dollar most?", ["US inflation and jobs", "A holiday in France", "Car sales in Norway"], 0, "They shape what the Fed does."),
  ],
  learn: [
    ["Reading a calendar", explain("cal", "Three things on each line", ["Every line has a time, a currency and a rating for how big it might be. Many sites use red for the big ones.", "Set the site to Nairobi time first. Getting this wrong by an hour is a classic and expensive mistake."], { after: ["America and Europe change their clocks on different dates in March and October or November. For two or three weeks the usual times are an hour off. Kenya never changes.", "Check for bank holidays too. Thin markets move oddly."] })],
    ["Big, medium, ignore", explain("tiers", "You can’t avoid everything", "If you stay out for every release, you’ll never trade. Sort them.", { table: [["Group", "Examples", "A sensible rule"], ["Big", "Rate decisions, CPI, US jobs", "No new trades 30 minutes before to 30 after. Decide about open ones"], ["Medium", "GDP, retail sales, central bank speeches", "Careful for 15 minutes each side"], ["Small", "Most of the rest", "Trade normally, if the spread is normal"]], after: "GDP is the size of a country’s economy. Retail sales are how much people spent in shops." })],
  ],
  practice: [
    ["Big, medium or ignore?", cards("tier", "Nine lines from a calendar", "You trade EUR/USD.", ["Big", "Medium", "Ignore"], [
      card("Fed interest rate decision", 0, "Nothing is bigger for the dollar."),
      card("US CPI", 0, "The inflation number."),
      card("New Zealand building permits", 2, "It’s not your pair, and it’s small."),
      card("ECB press conference", 0, "The words after the euro’s rate decision."),
      card("US retail sales", 1, "It can move the dollar, but usually less than CPI."),
      card("Japanese bank holiday", 2, "For EUR/USD in London hours, it hardly matters."),
      card("US jobs report", 0, "First Friday of most months."),
      card("German factory orders", 1, "Some effect on the euro, usually short."),
      card("A Fed member speaks at a school", 1, "Usually nothing. Occasionally a surprise."),
    ])],
    ["Convert the times", quiz("time", "Nairobi is three hours ahead of UTC, all year", [q("A release is at 12:30 UTC. What time is it in Nairobi?", ["9:30 am", "3:30 pm", "4:30 pm"], 1, "Add three hours."), q("It’s 13:30 UTC. In Nairobi?", ["4:30 pm", "10:30 am", "3:30 pm"], 0, "13:30 plus three."), q("US CPI is 8:30 am in Washington. In July, Washington is 7 hours behind Nairobi. When is it here?", ["1:30 am", "3:30 pm", "4:30 pm"], 1, "In winter the gap is 8 hours, so it’s 4:30 pm.")])],
  ],
  challenge: ["Plan next week together", todo("plan", "One shared plan", ["Open next week’s calendar. Go through each day.", "Write down every big release for your pairs, in Nairobi time.", "Mark the no-trade window around each one.", "Look at what’s left. Which are your two best sessions of the week?"]), write("windows", "Your no-trade times", "Add this rule to your rulebook as version 1.1.", ["My news rule, in one sentence", "Next week’s no-trade windows", "What I do with a trade that’s already open"])],
  reveal: ["Ten times wider", explain("next", "See it for yourself", ["Tomorrow you’ll watch what happens to the spread in the seconds around a release."])],
  journal: ["What will you do with an open trade when big news is 20 minutes away?"],
  tutor: ["the economic calendar: Nairobi time, clock changes, sorting releases into big, medium and small, and writing no-trade windows.", "Which releases are big for your pair?", "What’s your rule for an open trade before news?", "Why do release times move by an hour during the year?"],
});
