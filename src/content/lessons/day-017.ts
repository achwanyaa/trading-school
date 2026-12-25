import { card, cards, explain, guess, lesson, levels, q, quiz, todo } from "./build";

export const day017 = lesson(17, {
  open: ["The invisible floor", guess("open", "A price falls to 1.1000 and bounces. A week later it falls to 1.1002 and bounces again. Why there?", ["The broker set a limit", "People remember that price and leave orders near it", "Prices like round numbers by magic"], 1, "Some missed the first bounce and wait there to buy. Others who sold there are taking profit. Enough of them together can turn the price.", "It works until those orders run out.")],
  recall: [
    q("What makes an uptrend?", ["Higher highs and higher lows", "Big green candles", "Price above yesterday"], 0, "Both the peaks and the dips climb."),
    q("You can’t tell if a chart is trending. What do you call it?", ["Up", "Down", "Sideways"], 2, "If it isn’t clear, treat it as no trend."),
    q("A downtrend bounces hard. When is the trend in doubt?", ["When the bounce passes 50 pips", "When price closes above the last lower high", "After three green candles"], 1, "The structure has to break first."),
  ],
  learn: [
    ["Levels are zones", explain("zones", "Support below, resistance above", ["Support is a price area where falls have stopped before. Resistance is one where rises have stopped.", "It’s an area, not a line. Think of a 5 to 15 pip band. If you treat it as one exact price, you’ll be wrong by three pips all day."], { art: { points: [10, 24, 2, 23, 1, 25, 9], seed: 171, perLeg: 9, lines: [{ at: 24, name: "Resistance", look: "target" }, { at: 1, name: "Support", look: "target" }], caption: "Turned back at the same two areas." }, after: "Two clear touches make a level worth noticing. The more obvious it is to you, the more obvious it is to everyone." })],
    ["When a level flips", explain("flip", "Broken ceiling, new floor", ["When price closes well above resistance, that area often becomes support. People who missed the move wait there to buy.", "The same happens the other way: broken support often becomes resistance."], { art: { points: [0, 14, 4, 14, 5, 26, 15, 34], seed: 172, perLeg: 9, lines: [{ at: 14, name: "Was resistance", look: "target" }], caption: "Price breaks the ceiling, comes back to it, and climbs again." } })],
    ["Round numbers", explain("round", "People like zeros", ["Many orders sit at prices ending in 00 and 50, such as 1.1000 or 150.00. That alone can slow price down.", "Yesterday’s high and low, and last week’s, matter for the same reason: everyone can see them."], { after: ["How to draw them: start on a higher timeframe, such as H4 or daily. Mark only where price clearly turned. Three to five zones is enough.", "If your chart looks like a ruler, you’ve drawn too many. When everything is a level, nothing is."] })],
  ],
  practice: [
    ["Is it a level?", cards("isit", "Six places on a chart", "Which would you mark?", ["Mark it", "Leave it"], [
      card("Price turned at 1.0850 three times this month, each time by more than 60 pips.", 0, "Clear, repeated and big."),
      card("One 5-minute candle had a wick at 1.0921.", 1, "One tiny wick isn’t a place where people remember losing or making money."),
      card("Last week’s high, seen on the daily chart.", 0, "Everyone can see it."),
      card("The exact middle of a messy range.", 1, "Price passes through the middle all the time."),
      card("1.1000, where price stalled for two days.", 0, "A round number, and price really did react."),
      card("A level that was cut through four times this week without slowing down.", 1, "If price ignores it, so should you."),
    ])],
    ["What flipped?", quiz("flipq", "Quick check", [q("Resistance at 1.1200 breaks. Price closes at 1.1230, then drifts back to 1.1202. What might 1.1200 be now?", ["Support", "Still resistance", "Nothing"], 0, "Broken resistance often becomes support. Often, not always."), q("Why draw a zone rather than a line?", ["It looks nicer", "Price rarely turns at exactly the same pip", "MT5 can’t draw lines"], 1, "Turns happen in an area."), q("How many levels should you keep on a chart?", ["As many as you can find", "Three to five clear ones", "Exactly one"], 1, "Only the ones you’d really act on.")])],
    ["Draw them in MT5", todo("draw", "On a real chart", ["Open EURUSD on H4. Look away while each person marks three zones on their own copy.", "Compare. Where did you all choose the same area? Those are the ones other traders see too.", "Save the best three. You’ll check them on Saturday."])],
  ],
  challenge: ["Draw, press play, find out", levels("one", "Your three levels", ["Mark the three prices where you expect the market to turn. Then lock them in and let it run.", "Look for places where price has already turned at least twice."], 1717), levels("two", "Another chart", "Use what the first one taught you.", 1719), levels("three", "Last one", "Same again. Did you get closer?", 1723)],
  reveal: ["Which ones held?", explain("why", "Held, broke or never tested", ["Count your levels that held. Nobody gets all of them. A good level gives you a place where being wrong is cheap: just the other side of it.", "That’s its real use. It tells you where to put your stop."])],
  journal: ["What did your best level have in common with your worst one, and what was different?"],
  tutor: ["support and resistance as zones, not lines; broken levels often flip; round numbers and yesterday’s high and low attract orders; mark three to five clear zones from a higher timeframe.", "Why would a price turn at the same place twice?", "What does it mean for a level to flip?", "Why is a level useful even when it breaks?"],
});
