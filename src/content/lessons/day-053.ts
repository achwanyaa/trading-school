import { drill, explain, lesson, OWN_RULES, q, replay, results, write } from "./build";

export const day053 = lesson(53, {
  open: ["Tired, rushed and watched", explain("open", "Your real trading conditions", ["You won’t always be calm. Your phone will ring. Someone will talk to you. You’ll be late for something.", "Today your partner is all of that at once."])],
  recall: [
    q("Your setup appears on a candle that hasn’t closed. What do you do?", ["Enter early", "Wait for the close", "Enter with half size"], 1, "It may look completely different in two minutes."),
    q("What does an alert let you do?", ["Trade automatically", "Stop staring", "See the future"], 1, "Staring makes people trade."),
    q("A session with no trades and no broken rules is…", ["a failure", "a good session"], 1, "You did the job."),
  ],
  learn: [
    ["What pressure does", explain("pressure", "Your head gets smaller", ["Under pressure you see less and hurry more. You skip the step you find dull, which is usually checking the size.", "You can’t stop pressure. You can make the steps so automatic that they survive it."])],
    ["If this, then that", explain("ifthen", "Decide the reaction in advance", ["Plans like “I’ll stay calm” don’t work. Plans like “if someone talks to me during a trade, then I take my hand off the mouse” do.", "The trigger is something you can notice. The action is something you can do."], { table: [["If…", "Then I…"], ["I feel rushed", "read the four lines out loud"], ["I miss an entry", "write it down and don’t chase"], ["My phone rings", "take no new trade until it’s over"]] })],
  ],
  practice: [
    ["Write three", write("plans", "Your if-then plans", "Think of the three things most likely to throw you.", ["If… then I… (1)", "If… then I… (2)", "If… then I… (3)"])],
    ["Sizes against the clock", drill("fast", ["lot_size", "stop_side"], "Someone reads the seconds out loud. Fifteen each. Right is still better than fast.", 12)],
  ],
  challenge: ["Fifteen trades while they distract you", replay("noise", "Keep the rules, whatever happens", ["Fifteen trades each. When it isn’t your turn, your job is to distract: ask questions, count backwards, say price is about to fly.", "No touching the mouse, and nothing cruel."], { seed: 5353, trades: 15, rules: OWN_RULES, minutes: 15 })],
  reveal: ["What broke first?", results("results", "noise", ["Compare today’s scores with Tuesday’s quiet block. Which check dropped the most: setup, risk, stop or exit?", "That’s the one that will go first when real money is involved."])],
  journal: ["Which rule broke first under pressure, and which if-then plan would have saved it?"],
  tutor: ["how pressure makes people skip steps, and if-then plans that fix the reaction in advance.", "What broke first today?", "Tell me one if-then plan and why you chose it.", "What’s the dullest step in your routine, and why does it matter?"],
});
