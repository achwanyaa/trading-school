// Sliders with a sum behind them. Each lab is plain maths, so it can be tested without a screen.
// Anything random uses fixed seeds: move a slider and only the thing you moved changes.
import { formatMoney } from "../engine/money";
import { normalFrom } from "../market/shape";
import { rng } from "../market/simulate";
import type { Curve } from "./rounds";

export type LabInput = { key: string; label: string; min: number; max: number; step: number; value: number; unit?: string };
export type LabResult = { stats: [name: string, value: string, note?: string][]; curves?: { unit: string; lines: Curve[]; from?: string; to?: string }; say: string };
type Lab = { inputs: LabInput[]; run: (v: Record<string, number>) => LabResult };

const usd = (n: number) => formatMoney(Math.abs(n) < 0.005 ? 0 : n, "USD"), pct = (n: number, d = 0) => `${n.toFixed(d)}%`.replace("-", "−"), r2 = (n: number) => `${n < 0 ? "−" : "+"}${Math.abs(n).toFixed(2)}R`;
const input = (key: string, label: string, value: number, min: number, max: number, step: number, unit = ""): LabInput => ({ key, label, value, min, max, step, unit });
const median = (l: number[]) => [...l].sort((a, b) => a - b)[Math.floor(l.length / 2)]!;

/** The money left after each trade. `luck` is one number from 0 to 1 for each trade. */
export function balanceAfter(luck: readonly number[], win: number, reward: number, riskPct: number, cost = 0): number[] {
  const out = [100];
  for (const u of luck) out.push(Math.max(0, out.at(-1)! * (1 + ((u < win ? reward : -1) - cost) * (riskPct / 100))));
  return out;
}
export function worstFall(line: readonly number[]): number {
  let high = line[0]!, worst = 0;
  for (const x of line) { high = Math.max(high, x); worst = Math.max(worst, high > 0 ? 1 - x / high : 0); }
  return worst * 100;
}
const lucks = (runs: number, trades: number, seed = 11) => { const random = rng(seed); return Array.from({ length: runs }, () => Array.from({ length: trades }, () => random())); };
const longestLosing = (luck: readonly number[], win: number) => { let now = 0, most = 0; for (const u of luck) { now = u < win ? 0 : now + 1; most = Math.max(most, now); } return most; };
/** Trades needed to win back a fall. */
export const gainToRecover = (lossPct: number) => (lossPct >= 100 ? Infinity : (lossPct / (100 - lossPct)) * 100);
/** The range a true win rate probably sits in (95%, Wilson's method). */
export function winRange(wins: number, n: number): [number, number] {
  const z = 1.96, p = wins / n, mid = (p + (z * z) / (2 * n)) / (1 + (z * z) / n), half = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / (1 + (z * z) / n);
  return [Math.max(0, mid - half) * 100, Math.min(1, mid + half) * 100];
}
export const kellyPct = (win: number, reward: number) => (win - (1 - win) / reward) * 100;
/** Total risk of trades that partly move together, in percent. */
export const joinedRisk = (n: number, each: number, link: number) => each * Math.sqrt(n + n * (n - 1) * link);

/** Plays a challenge many times. Each day has up to three trades, and stops at the daily limit. */
export function propChance(o: { risk: number; win: number; reward: number; target: number; daily: number; total: number }, runs = 400) {
  const random = rng(5);
  let passed = 0, failed = 0;
  for (let i = 0; i < runs; i++) {
    let money = 100;
    for (let day = 0; day < 120 && money > 100 - o.total && money < 100 + o.target; day++) {
      const start = money;
      for (let t = 0; t < 3; t++) {
        const u = random();
        if (money <= start - o.daily || money <= 100 - o.total || money >= 100 + o.target) continue;
        money += (u < o.win ? o.reward : -1) * o.risk;
      }
      if (money <= start - o.daily) { money = 0; break; }
    }
    if (money >= 100 + o.target) passed++;
    else if (money <= 100 - o.total) failed++;
  }
  return { pass: (passed / runs) * 100, fail: (failed / runs) * 100 };
}

/** Price that is pure coin flips, for showing how easily a rule can be tuned to noise. */
const FLIPS = (() => { const n = normalFrom(rng(77)), l = [0]; for (let i = 0; i < 1600; i++) l.push(l.at(-1)! + n() * 6); return l; })();
/** Buys when the fast average is above the slow one, sells when it's below. Returns the running total in pips. */
export function crossover(fast: number, slow: number, from: number, to: number, cost = 1): number[] {
  const mean = (end: number, n: number) => { let s = 0; for (let i = end - n + 1; i <= end; i++) s += FLIPS[i]!; return s / n; };
  const out = [0];
  let side = 0;
  for (let i = from; i < to; i++) {
    const want = mean(i, fast) >= mean(i, slow) ? 1 : -1;
    out.push(out.at(-1)! + want * (FLIPS[i + 1]! - FLIPS[i]!) - (want === side ? 0 : cost));
    side = want;
  }
  return out;
}
const HALF = 850;

const LABS = {
  losses: {
    inputs: [input("risk", "Risk on each trade", 2, 0.25, 10, 0.25, "%"), input("n", "Losses in a row", 10, 1, 20, 1)],
    run: ({ risk, n }) => {
      const line = [100];
      for (let i = 0; i < n!; i++) line.push(line.at(-1)! * (1 - risk! / 100));
      const fall = 100 - line.at(-1)!;
      return { stats: [["Left from $100", usd(line.at(-1)!)], ["Fall", pct(fall, 1)], ["Gain needed to get back", pct(gainToRecover(fall), 1)]], curves: { unit: "$", lines: [{ name: "Balance", points: line }], from: "Start", to: `${n} losses` }, say: fall > 30 ? "Getting back from here takes a much bigger gain than the loss." : "Still close to where you started. You can carry on calmly." };
    },
  },
  edge: {
    inputs: [input("win", "Trades that win", 40, 20, 80, 1, "%"), input("reward", "A win pays", 2, 0.5, 5, 0.1, "R")],
    run: ({ win, reward }) => {
      const w = win! / 100, e = w * reward! - (1 - w), line = [0];
      for (const u of lucks(1, 200, 4)[0]!) line.push(line.at(-1)! + (u < w ? reward! : -1));
      return { stats: [["Average for each trade", r2(e)], ["Break-even win rate", pct(100 / (1 + reward!), 1)], ["Expected after 200 trades", r2(e * 200)]], curves: { unit: "R", lines: [{ name: "One run", points: line }], from: "Trade 0", to: "Trade 200" }, say: e > 0 ? "On average this makes money. One run of 200 can still look rough." : e < 0 ? "On average this loses money, however good a lucky stretch looks." : "This breaks even before costs, so after costs it loses." };
    },
  },
  cost_r: {
    inputs: [input("stop", "Stop distance", 20, 3, 60, 1, " pips"), input("spread", "Spread", 1, 0.1, 4, 0.1, " pips"), input("fee", "Commission, as pips", 0.7, 0, 1.5, 0.1, " pips"), input("edge", "Average before costs", 0.15, 0, 0.5, 0.01, "R")],
    run: ({ stop, spread, fee, edge }) => {
      const cost = (spread! + fee!) / stop!, left = edge! - cost, points = Array.from({ length: 58 }, (_, i) => edge! - (spread! + fee!) / (i + 3)), even = edge! > 0 ? (spread! + fee!) / edge! : Infinity;
      return { stats: [["Cost of each trade", r2(-cost)], ["Average after costs", r2(left)], ["Smallest stop that still pays", even === Infinity ? "None" : `${even.toFixed(1)} pips`]], curves: { unit: "R", lines: [{ name: "Average after costs", points: points.map((x) => Math.max(-1, x)) }], from: "3 pip stop", to: "60 pip stop" }, say: left > 0 ? "The system survives its costs." : "Costs have eaten the whole advantage. The idea is the same, but it loses." };
    },
  },
  futures: {
    inputs: [input("win", "Trades that win", 45, 30, 70, 1, "%"), input("reward", "A win pays", 1.5, 0.5, 3, 0.1, "R"), input("risk", "Risk on each trade", 1, 0.25, 5, 0.25, "%")],
    run: ({ win, reward, risk }) => {
      const all = lucks(100, 100), w = win! / 100, runs = all.map((l) => balanceAfter(l, w, reward!, risk!)), ends = runs.map((r) => r.at(-1)!), order = ends.map((e, i) => [e, i] as const).sort((a, b) => a[0] - b[0]);
      const at = (n: number) => runs[order[n]![1]]!;
      return { stats: [["Futures that end lower", `${ends.filter((e) => e < 100).length} of 100`], ["Usual worst fall", pct(median(runs.map(worstFall)), 1)], ["Ugliest fall", pct(Math.max(...runs.map(worstFall)), 1)], ["Longest losing run", `${Math.max(...all.map((l) => longestLosing(l, w)))} trades`]], curves: { unit: "$", lines: [{ name: "Middle", points: at(50) }, { name: "Best", points: at(99) }, { name: "Worst", points: at(0) }], from: "Trade 0", to: "Trade 100" }, say: "Same system, same rules. Only the order and the luck changed." };
    },
  },
  prop: {
    inputs: [input("risk", "Risk on each trade", 1, 0.25, 4, 0.25, "%"), input("win", "Trades that win", 45, 30, 65, 1, "%"), input("reward", "A win pays", 1.5, 0.5, 3, 0.1, "R"), input("target", "Profit target", 8, 4, 12, 1, "%"), input("total", "Total loss limit", 10, 4, 12, 1, "%"), input("fee", "Fee", 60, 20, 500, 10, "$")],
    run: ({ risk, win, reward, target, total, fee }) => {
      const at = (r: number) => propChance({ risk: r, win: win! / 100, reward: reward!, target: target!, total: total!, daily: 5 }).pass, now = at(risk!), tries = now > 0 ? 100 / now : Infinity;
      const points = Array.from({ length: 16 }, (_, i) => at((i + 1) * 0.25));
      return { stats: [["Chance of passing phase 1", pct(now)], ["Usual fees before one pass", tries === Infinity ? "Never passes" : usd(tries * fee!)], ["Average for each trade", r2((win! / 100) * reward! - (1 - win! / 100))]], curves: { unit: "%", lines: [{ name: "Chance of passing", points }], from: "0.25% risk", to: "4% risk" }, say: "The daily limit here is 5%, with up to three trades a day and 120 trading days. A pass isn’t a payout: many firms have a second phase, and funded accounts can still be lost." };
    },
  },
  best_of: {
    inputs: [input("people", "Coin-flippers", 100, 1, 500, 1), input("trades", "Trades each", 50, 10, 300, 10)],
    run: ({ people, trades }) => {
      const runs = lucks(people!, trades!, 21).map((l) => l.reduce<number[]>((a, u) => [...a, a.at(-1)! + (u < 0.5 ? 1 : -1)], [0])), order = runs.toSorted((a, b) => b.at(-1)! - a.at(-1)!), up = runs.filter((r) => r.at(-1)! > 0).length;
      return { stats: [["The luckiest one made", `${order[0]!.at(-1)! < 0 ? "−" : "+"}${Math.abs(order[0]!.at(-1)!)}R`], ["Ended in profit", `${up} of ${people}`]], curves: { unit: "R", lines: [{ name: "Luckiest", points: order[0]! }, ...(people! > 1 ? [{ name: "Unluckiest", points: order.at(-1)! }] : [])], from: "Trade 0", to: `Trade ${trades}` }, say: "Nobody here has any skill. More people means a better-looking winner." };
    },
  },
  certainty: {
    inputs: [input("win", "Win rate so far", 55, 30, 75, 1, "%"), input("n", "Trades so far", 40, 10, 1000, 10), input("reward", "A win pays", 1, 0.5, 3, 0.1, "R")],
    run: ({ win, n, reward }) => {
      const [low, high] = winRange((win! / 100) * n!, n!), even = 100 / (1 + reward!), size = Array.from({ length: 100 }, (_, i) => winRange((win! / 100) * (i + 1) * 10, (i + 1) * 10));
      return { stats: [["True win rate is probably", `${low.toFixed(0)}% to ${high.toFixed(0)}%`], ["You need more than", pct(even, 1), "to break even before costs"]], curves: { unit: "%", lines: [{ name: "Top of the range", points: size.map((s) => s[1]) }, { name: "Bottom", points: size.map((s) => s[0]) }], from: "10 trades", to: "1,000 trades" }, say: low > even ? "Even the bottom of the range is above break-even. That’s real evidence." : high < even ? "Even the top of the range is below break-even. This loses." : "Break-even sits inside the range, so you can’t tell yet." };
    },
  },
  backtest_costs: {
    inputs: [input("cost", "Cost of each trade", 0, 0, 3, 0.1, " pips"), input("trades", "Trades a year", 400, 50, 2000, 50), input("edge", "Average before costs", 0.8, 0, 5, 0.1, " pips")],
    run: ({ cost, trades, edge }) => {
      const at = (c: number) => { const n = normalFrom(rng(31)), l = [0]; for (let i = 0; i < 200; i++) l.push(l.at(-1)! + ((edge! - c) * trades!) / 200 + n() * 12 * Math.sqrt(trades! / 200) * 0.6); return l; };
      return { stats: [["Pips before costs", (edge! * trades!).toFixed(0)], ["Costs", (-cost! * trades!).toFixed(0).replace("-", "−")], ["Expected for the year", ((edge! - cost!) * trades!).toFixed(0).replace("-", "−")]], curves: { unit: " pips", lines: [{ name: "With costs", points: at(cost!) }, { name: "No costs", points: at(0) }], from: "January", to: "December" }, say: cost! >= edge! ? "The test looked good only because it traded for free." : "It still works, but costs took a share of every trade." };
    },
  },
  overfit: {
    inputs: [input("fast", "Fast average", 10, 2, 40, 1, " candles"), input("slow", "Slow average", 60, 45, 200, 5, " candles"), input("show", "Show new data (0 no, 1 yes)", 0, 0, 1, 1)],
    run: ({ fast, slow, show }) => {
      const past = crossover(fast!, slow!, 200, HALF), next = crossover(fast!, slow!, HALF, 1500), s = (l: number[]) => `${l.at(-1)!.toFixed(0).replace("-", "−")} pips`;
      return { stats: [["Result on the past", s(past)], ["Result on new data", show ? s(next) : "Hidden"]], curves: { unit: " pips", lines: [{ name: "Past", points: past }, ...(show ? [{ name: "New data", points: next }] : [])], from: "Start", to: "End" }, say: show ? "These prices were coin flips. Any setting that looked good on the past was tuned to noise." : "Tune it until the past looks as good as you can get it. Then show the new data, and don’t touch the sliders again." };
    },
  },
  compound: {
    inputs: [input("avg", "Average month", 3, 0, 10, 0.5, "%"), input("swing", "Usual swing either way", 10, 0, 40, 1, "%")],
    run: ({ avg, swing }) => {
      const go = (s: number) => { const l = [100]; for (let i = 0; i < 60; i++) l.push(l.at(-1)! * (1 + (avg! + (i % 2 ? s : -s)) / 100)); return l; }, a = go(0), b = go(swing!);
      return { stats: [["Steady, after 5 years", usd(a.at(-1)!)], ["Swinging, after 5 years", usd(b.at(-1)!)], ["Deepest fall", pct(worstFall(b), 1)]], curves: { unit: "$", lines: [{ name: "Swinging", points: b }, { name: "Steady", points: a }], from: "$100", to: "Month 60" }, say: "Both have the same average month. The swings alone make the difference." };
    },
  },
  kelly: {
    inputs: [input("win", "Trades that win", 50, 30, 70, 1, "%"), input("reward", "A win pays", 1.5, 0.5, 3, 0.1, "R"), input("part", "Share of Kelly", 100, 5, 200, 5, "%")],
    run: ({ win, reward, part }) => {
      const k = Math.max(0, kellyPct(win! / 100, reward!)), risk = (k * part!) / 100, runs = lucks(60, 200, 8).map((l) => balanceAfter(l, win! / 100, reward!, Math.min(risk, 100))), mid = runs.toSorted((a, b) => a.at(-1)! - b.at(-1)!)[30]!;
      return { stats: [["Full Kelly", pct(k, 1)], ["You’d risk", pct(risk, 1), "on each trade"], ["Usual worst fall", pct(median(runs.map(worstFall)))], ["Chance of halving at some point", pct((runs.filter((r) => worstFall(r) >= 50).length / 60) * 100)]], curves: { unit: "$", lines: [{ name: "Middle run", points: mid }], from: "Trade 0", to: "Trade 200" }, say: k === 0 ? "There’s no advantage here, so Kelly says bet nothing." : part! > 100 ? "Past full Kelly you take more pain and grow more slowly." : risk > 5 ? "Fast growth on paper, with falls most people can’t sit through." : "Slower, and far easier to live with. It also forgives you if your win rate is a guess." };
    },
  },
  garch: {
    inputs: [input("shock", "Today’s move", 150, 0, 300, 10, " pips"), input("react", "How much it reacts", 0.15, 0, 0.4, 0.01), input("memory", "How long it remembers", 0.8, 0.3, 0.95, 0.01)],
    run: ({ shock, react, memory }) => {
      const usual = 60, keep = Math.min(0.99, react! + memory!), next = (v: number, move: number) => (1 - keep) * usual * usual + react! * move * move + (keep - react!) * v;
      const line = [usual];
      let v = next(usual * usual, shock!);
      for (let i = 0; i < 30; i++) { line.push(Math.sqrt(v)); v = (1 - keep) * usual * usual + keep * v; }
      const half = line.findIndex((x, i) => i > 1 && Math.abs(x - usual) <= Math.abs(line[1]! - usual) / 2);
      return { stats: [["Usual day", `${usual} pips`], ["Forecast for tomorrow", `${line[1]!.toFixed(0)} pips`], ["Days until half of it fades", half < 0 ? "Over 30" : String(half - 1)]], curves: { unit: " pips", lines: [{ name: "Expected daily move", points: line }], from: "Today", to: "In 30 days" }, say: "It says how far, not which way. An up move and a down move of the same size give the same forecast." };
    },
  },
  vol_size: {
    inputs: [input("storm", "Storms are this much wilder", 2.5, 1, 5, 0.5, " times"), input("edge", "Average for each trade", 0.1, -0.1, 0.3, 0.01, "R")],
    run: ({ storm, edge }) => {
      const n = normalFrom(rng(19)), fixed = [100], sized = [100];
      for (let i = 0; i < 240; i++) { const wild = Math.floor(i / 40) % 3 === 1 ? storm! : 1, x = edge! + n(); fixed.push(fixed.at(-1)! * (1 + (x * wild) / 100)); sized.push(sized.at(-1)! * (1 + x / 100)); }
      return { stats: [["Same lots always: worst fall", pct(worstFall(fixed), 1)], ["Sized by volatility: worst fall", pct(worstFall(sized), 1)], ["Ends at", `${usd(fixed.at(-1)!)} and ${usd(sized.at(-1)!)}`]], curves: { unit: "$", lines: [{ name: "Sized by volatility", points: sized }, { name: "Same lots", points: fixed }], from: "Trade 0", to: "Trade 240" }, say: "Smaller size in storms keeps each trade’s risk about equal. It smooths the ride. It doesn’t create an advantage." };
    },
  },
  averages: {
    inputs: [input("chart", "Chart", 1, 1, 8, 1), input("length", "Candles in the average", 20, 5, 60, 1), input("avg", "Show the average (0 no, 1 yes)", 1, 0, 1, 1), input("rsi", "Show RSI (0 no, 1 yes)", 1, 0, 1, 1), input("atr", "Show ATR (0 no, 1 yes)", 1, 0, 1, 1)],
    run: ({ chart, length, avg, rsi, atr }) => {
      const n = normalFrom(rng(chart! * 131)), way = [0.7, -0.6, 0, 0.35, -0.3, 0, 0.9, -0.8][chart! - 1]!, p = [0];
      let wobble = 0;
      for (let i = 1; i < 160; i++) { wobble = wobble * 0.9 + n() * 5; p.push(i * way + wobble); }
      const seen = p.slice(60), mean = seen.map((_, i) => { const w = p.slice(i + 61 - length!, i + 61); return w.reduce((a, b) => a + b, 0) / w.length; });
      const moves = p.slice(-15).slice(1).map((x, i) => x - p.slice(-15)[i]!), up = moves.reduce((a, m) => a + Math.max(0, m), 0), down = moves.reduce((a, m) => a + Math.max(0, -m), 0);
      return { stats: [["Price against its average", avg ? (seen.at(-1)! > mean.at(-1)! ? "Above" : "Below") : "Hidden"], ["RSI, 14 candles", rsi ? (up + down ? (100 * up) / (up + down) : 50).toFixed(0) : "Hidden"], ["Average move of a candle", atr ? `${(moves.reduce((a, m) => a + Math.abs(m), 0) / 14).toFixed(1)} pips` : "Hidden"]], curves: { unit: " pips", lines: [{ name: "Price", points: seen }, ...(avg ? [{ name: "Average", points: mean }] : [])], from: "100 candles ago", to: "Now" }, say: length! > 40 ? "A long average is smooth and slow. It turns long after price does." : length! < 10 ? "A short average hugs price. It turns quickly and often for nothing." : "Everything here is worked out from past prices. Nothing on it knows the next one." };
    },
  },
  exposure: {
    inputs: [input("n", "Open trades", 5, 1, 10, 1), input("each", "Risk on each", 1, 0.1, 2, 0.1, "%"), input("link", "How closely they move together", 0.8, 0, 1, 0.05)],
    run: ({ n, each, link }) => {
      const real = joinedRisk(n!, each!, link!);
      return { stats: [["If you add them up", pct(n! * each!, 1)], ["If they had no link", pct(joinedRisk(n!, each!, 0), 1)], ["Closer to the truth", pct(real, 1)], ["Risk each to stay near 1%", pct(each! / real, 2)]], curves: { unit: "%", lines: [{ name: "Total risk", points: Array.from({ length: 21 }, (_, i) => joinedRisk(n!, each!, i / 20)) }], from: "No link", to: "Identical" }, say: link! >= 0.7 ? "This is nearly one big trade wearing several names." : link! <= 0.2 ? "These spread the risk, as long as the link stays low. In a panic it often rises." : "Part of it is spread, and part of it is the same bet." };
    },
  },
  carry: {
    inputs: [input("gap", "Interest gap a year", 5, 0, 12, 0.5, "%"), input("lever", "Leverage used", 5, 1, 20, 1, " times"), input("crash", "Crash at the end", 6, 0, 15, 1, "%")],
    run: ({ gap, lever, crash }) => {
      const n = normalFrom(rng(40)), l = [100], swap = (gap! * lever!) / 2;
      for (let i = 1; i <= 124; i++) l.push(Math.max(0, l.at(-1)! + (gap! * lever!) / 248 + n() * 0.12 * lever!));
      const before = l.at(-1)!, after = Math.max(0, before - crash! * lever!);
      l.push(Math.max(0, before - crash! * lever! * 0.55), after);
      return { stats: [["Six months of interest", pct(swap, 1)], ["Two crash days", pct(-crash! * lever!, 1)], ["Balance from $100", usd(after)]], curves: { unit: "$", lines: [{ name: "Balance", points: l }], from: "Month 0", to: "Month 6" }, say: after <= 0 ? "The account is gone. In reality the broker would have closed it on the way down." : crash! * lever! > swap ? "Two days took more than six months earned." : "The interest covered this crash. A bigger one, or more leverage, wouldn’t be covered." };
    },
  },
  scalp: {
    inputs: [input("target", "Target", 5, 2, 40, 1, " pips"), input("stop", "Stop", 5, 2, 40, 1, " pips"), input("cost", "Spread and commission", 1.2, 0.2, 3, 0.1, " pips")],
    run: ({ target, stop, cost }) => {
      const need = (t: number) => Math.min(100, ((stop! + cost!) / (t + stop!)) * 100), free = (stop! / (target! + stop!)) * 100;
      return { stats: [["Cost as a share of the target", pct((cost! / target!) * 100)], ["Win rate needed, no costs", pct(free, 1)], ["Win rate needed, with costs", pct(need(target!), 1)]], curves: { unit: "%", lines: [{ name: "Win rate needed", points: Array.from({ length: 39 }, (_, i) => need(i + 2)) }], from: "2 pip target", to: "40 pip target" }, say: need(target!) - free > 8 ? "Costs alone demand a big jump in skill. Most small-target ideas die here." : "Costs matter less here, because the target is large next to them." };
    },
  },
  maker: {
    inputs: [input("spread", "Your spread", 1, 0.2, 4, 0.2, " pips"), input("sharp", "Traders who know something", 15, 0, 60, 5, "%"), input("jump", "Price moves after they trade", 4, 0, 10, 0.5, " pips")],
    run: ({ spread, sharp, jump }) => {
      const l = [0];
      for (const u of lucks(1, 100, 14)[0]!) l.push(l.at(-1)! + spread! / 2 - (u < sharp! / 100 ? jump! : 0));
      const each = spread! / 2 - (sharp! / 100) * jump!;
      return { stats: [["Average for each trade", `${each < 0 ? "−" : "+"}${Math.abs(each).toFixed(2)} pips`], ["Spread needed to break even", `${((sharp! / 100) * jump! * 2).toFixed(1)} pips`], ["After 100 trades", `${l.at(-1)!.toFixed(0).replace("-", "−")} pips`]], curves: { unit: " pips", lines: [{ name: "Your profit", points: l }], from: "Trade 0", to: "Trade 100" }, say: each < 0 ? "Informed traders are taking more than the spread earns. A real market maker would widen it." : "The spread pays for the times you trade with someone who knows more." };
    },
  },
  slippage: {
    inputs: [input("slip", "Slippage on each fill", 0.5, 0, 5, 0.1, " pips"), input("stop", "Stop", 20, 5, 60, 1, " pips"), input("win", "Trades that win", 45, 30, 65, 1, "%"), input("reward", "A win pays", 1.5, 0.5, 3, 0.1, "R")],
    run: ({ slip, stop, win, reward }) => {
      const w = win! / 100, luck = lucks(1, 200, 33)[0]!, sum = (c: number) => luck.reduce<number[]>((a, u) => [...a, a.at(-1)! + (u < w ? reward! : -1) - c], [0]), cost = (2 * slip!) / stop!, e = w * reward! - (1 - w);
      return { stats: [["Average in the test", r2(e)], ["Average with bad fills", r2(e - cost)], ["Slippage it can survive", e > 0 ? `${((e * stop!) / 2).toFixed(1)} pips a fill` : "None"]], curves: { unit: "R", lines: [{ name: "Bad fills", points: sum(cost) }, { name: "Perfect fills", points: sum(0) }], from: "Trade 0", to: "Trade 200" }, say: e - cost > 0 ? "It bends but doesn’t break." : "Small slips on every fill turned a winner into a loser." };
    },
  },
  accounts: {
    inputs: [input("n", "Accounts", 5, 1, 10, 1), input("fail", "Chance one fails this month", 10, 1, 50, 1, "%"), input("link", "How alike the trades are", 1, 0, 1, 0.1)],
    run: ({ n, fail, link }) => {
      const p = fail! / 100, all = link! * p + (1 - link!) * p ** n!, any = link! * p + (1 - link!) * (1 - (1 - p) ** n!);
      return { stats: [["Chance they all fail together", pct(all * 100, 2)], ["Chance at least one fails", pct(any * 100, 1)]], curves: { unit: "%", lines: [{ name: "All fail together", points: Array.from({ length: 11 }, (_, i) => ((i / 10) * p + (1 - i / 10) * p ** n!) * 100) }], from: "Different trades", to: "Copied trades" }, say: link! > 0.7 ? "Copied trades fail as one. More accounts means more fees at risk, not more safety." : "Different trades make losing everything at once much rarer." };
    },
  },
  live_gap: {
    inputs: [input("test", "Average in the test", 0.2, 0, 0.5, 0.01, "R"), input("live", "Average live", 0.05, -0.5, 0.5, 0.01, "R"), input("n", "Live trades", 40, 10, 500, 10)],
    run: ({ test, live, n }) => {
      const spread = 1.2 / Math.sqrt(n!), gap = (test! - live!) / spread, low = Array.from({ length: 50 }, (_, i) => test! - (2 * 1.2) / Math.sqrt((i + 1) * 10));
      return { stats: [["Gap", r2(live! - test!)], ["Normal luck covers about", `${(2 * spread).toFixed(2)}R either way`], ["Size of the gap", `${Math.abs(gap).toFixed(1)} times the usual wobble`]], curves: { unit: "R", lines: [{ name: "Lowest average luck explains", points: low }], from: "10 trades", to: "500 trades" }, say: gap > 2 ? "Too big for normal luck. Switch it off and find out why." : gap > 1 ? "Worth watching. Check fills and costs now, before it grows." : "Within normal luck. Keep going, and keep counting." };
    },
  },
} satisfies Record<string, Lab>;

export type LabId = keyof typeof LABS;
export const LAB_IDS = Object.keys(LABS) as LabId[];
export const labOf = (id: LabId): Lab => LABS[id];
export const labStart = (id: LabId, start: Record<string, number> = {}): Record<string, number> => Object.fromEntries(labOf(id).inputs.map((i) => [i.key, start[i.key] ?? i.value]));

/** One choice in a contest. `bots` splits the risk across several systems, and `link` is how often they share the same luck. */
export type ContestOption = { name: string; detail: string; win: number; reward: number; risk: number; bots?: number; link?: number };
export type ContestSpec = { q: string; seed: number; trades: number; options: ContestOption[] };

/** Every choice faces the same luck, so only the choice differs. */
export function runContest(c: ContestSpec) {
  const random = rng(c.seed);
  random();
  const luck = Array.from({ length: c.trades }, () => Array.from({ length: 13 }, () => random()));
  return c.options.map((o) => {
    const n = o.bots ?? 1, line = [100];
    for (const u of luck) {
      let r = 0;
      for (let b = 0; b < n; b++) { const mine = n === 1 || u[12]! < (o.link ?? 0) ? u[0]! : u[b + 1]!; r += (mine < o.win ? o.reward : -1) / n; }
      line.push(Math.max(0, line.at(-1)! * (1 + (r * o.risk) / 100)));
    }
    return { name: o.name, line, end: line.at(-1)!, fall: worstFall(line), /** Average gain for each trade, which is what a longer run tends towards. */ edge: o.win * o.reward - (1 - o.win) };
  });
}
