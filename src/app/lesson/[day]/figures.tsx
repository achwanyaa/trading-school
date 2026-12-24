"use client";
import { type ReactNode, useState } from "react";
import { ACCOUNTS, EXAMPLE_SWAP, SYMBOLS } from "@/lib/engine/config";
import { formatMoney, margin, pipValue, type Side } from "@/lib/engine/money";
import { hourName } from "@/lib/lesson/hunt";
import type { Figure } from "@/lib/lesson/types";
import { SPREAD_BY_HOUR } from "@/lib/market/simulate";

const usd = (n: number) => formatMoney(n, "USD"), EUR = SYMBOLS.EURUSD, PRICE = 1.1;
const deposit = (lots: number, leverage: number) => margin(EUR, lots, PRICE, { ...ACCOUNTS.standard, leverage });
const pip = (lots: number) => pipValue(EUR, lots, ACCOUNTS.standard);

const Big = ({ name, value, children, tone }: { name: string; value: string; children?: ReactNode; tone?: "up" | "down" }) => <div>{name}<b className={tone}>{value}</b>{children}</div>;
function Choose<T extends string | number>({ label, value, options, onChange }: { label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (v: T) => void }) {
  return <div className="field"><span>{label}</span><div className="seg" role="group" aria-label={label}>{options.map(([v, text]) => <button key={v} aria-pressed={v === value} onClick={() => onChange(v)}>{text}</button>)}</div></div>;
}
const Slide = ({ label, value, min, max, step = 1, onChange }: { label: ReactNode; value: number; min: number; max: number; step?: number; onChange: (n: number) => void }) =>
  <label className="field"><span>{label}</span><input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} /></label>;
const LOTS = [[0.01, "0.01"], [0.1, "0.10"], [1, "1.00"]] as const;

const MID = [129.5, 130.9, 132.6, 131.2, 128.4, 127.1, 129.8, 133.4, 132.0, 130.1];
function Bureau() {
  const [b, set] = useState({ day: 0, kes: 15_000, usd: 0 });
  const mid = MID[b.day % MID.length]!, bid = mid - 1, ask = mid + 1, k = (n: number) => `KSh ${Math.round(n).toLocaleString("en-US")}`;
  const now = Math.round(b.kes + b.usd * bid - 15_000), way = now < 0 ? "down" : "up";
  return (
    <div className="board">
      <h3>USD / KES, day {b.day + 1}</h3>
      <div><span>We buy dollars at</span><b>{bid.toFixed(2)}</b></div>
      <div><span>We sell dollars at</span><b>{ask.toFixed(2)}</b></div>
      <div><span>Your pocket</span><b className="pocket">{k(b.kes)}{b.usd ? ` + $${b.usd}` : ""}</b></div>
      <p role="status">{b.usd ? `If you sold now you’d be ${way} ${k(Math.abs(now))} overall.` : now ? `You’re ${way} ${k(Math.abs(now))} overall.` : "You start with 15,000 shillings."}</p>
      <div className="seg">
        <button disabled={b.usd > 0 || b.kes < ask * 100} onClick={() => set({ ...b, kes: b.kes - ask * 100, usd: 100 })}>Buy $100</button>
        <button disabled={!b.usd} onClick={() => set({ ...b, kes: b.kes + bid * 100, usd: 0 })}>Sell $100</button>
        <button onClick={() => set({ ...b, day: b.day + 1 })}>Next day</button>
      </div>
      <small>Example rates, not today’s</small>
    </div>
  );
}

function MovePrice() {
  const [side, setSide] = useState<Side>("buy"), [lots, setLots] = useState(0.01), [mv, setMv] = useState(0);
  const long = side === "buy", pips = (long ? mv : -mv) - 1, money = pips * pip(lots), inAt = long ? 1 : 0, outAt = long ? mv : mv + 1;
  const x = (p: number) => ((p + 55) / 110) * 100, price = (p: number) => (PRICE + p / 1e4).toFixed(4), tone = money < 0 ? "down" : "up";
  return (
    <div className="sim">
      <div className="ctl">
        <Choose label="Your trade" value={side} onChange={setSide} options={[["buy", "Buy euros"], ["sell", "Sell euros"]]} />
        <Choose label="Size in lots" value={lots} onChange={setLots} options={LOTS} />
        <Slide label={<>Price moves: <b>{mv ? `${Math.abs(mv)} ${Math.abs(mv) === 1 ? "pip" : "pips"} ${mv > 0 ? "up" : "down"}` : "not yet"}</b></>} min={-50} max={50} value={mv} onChange={setMv} />
      </div>
      <div>
        <div className={`huge ${tone}`} aria-live="polite">{usd(money)}</div>
        <p>{pips < 0 ? "−" : ""}{Math.abs(pips)} {Math.abs(pips) === 1 ? "pip" : "pips"} × {usd(pip(lots))} a pip, with a 1 pip spread already taken off.</p>
        <div className="track" aria-hidden="true">
          <i className={tone} style={{ left: `${Math.min(x(inAt), x(outAt))}%`, width: `${Math.abs(x(inAt) - x(outAt))}%` }} />
          <span className={`e ${inAt > outAt ? "" : "flip"}`} style={{ left: `${x(inAt)}%` }}>In at<br />{price(inAt)}</span>
          <span className={inAt > outAt ? "flip" : ""} style={{ left: `${x(outAt)}%` }}>Out at<br />{price(outAt)}</span>
        </div>
        <p>{mv === 0 ? "Price hasn’t moved and you’re already down one pip. That’s the spread."
          : money > 0 ? (long ? "You bought euros and the euro got stronger, so you sell them back for more." : "You sold euros first and the euro got weaker, so buying them back costs less.")
          : pips === 0 ? "Price moved one pip your way, which only covers the spread."
          : (long ? "You bought euros and the euro got weaker, so you sell them back for less." : "You sold euros and the euro got stronger, so buying them back costs more.")}</p>
      </div>
    </div>
  );
}

const WORDS = [
  ["Pair", "Two currencies and one price. Buying EUR/USD means you want the first one, the euro, to get stronger."],
  ["Pip", "The standard small step in price. On EUR/USD it’s 0.0001. On yen pairs it’s 0.01."],
  ["Lot", "The size of the trade. One lot is 100,000 units, so 0.01 lots is 1,000. On EUR/USD that’s $0.10 a pip."],
  ["Spread", "The gap between the buy and sell price. You pay it on every trade, so every trade starts slightly down."],
] as const;
function Words() {
  const [on, setOn] = useState<string>(""), hi = (w: string) => (on === w ? "hi" : undefined);
  return (
    <>
      <div className="order">Buy <span className={hi("Lot")}>0.10 lots</span> <span className={hi("Pair")}>EUR/USD</span> <span className={hi("Spread")}>1.100<span className={hi("Pip")}>0</span> / 1.100<span className={hi("Pip")}>1</span></span></div>
      <dl className="words">{WORDS.map(([w, text]) => <div key={w}><dt><button aria-pressed={on === w} onClick={() => setOn(on === w ? "" : w)}>{w}</button></dt><dd>{text}</dd></div>)}</dl>
    </>
  );
}

const LEVERAGES = [[30, "1:30"], [100, "1:100"], [400, "1:400"]] as const;
function Margin() {
  const [lots, setLots] = useState(0.1), [lev, setLev] = useState(100), value = lots * EUR.contractSize * PRICE;
  return (
    <div className="sim">
      <div className="ctl"><Choose label="Size in lots" value={lots} onChange={setLots} options={LOTS} /><Choose label="Leverage" value={lev} onChange={setLev} options={LEVERAGES} /></div>
      <div className="nums" aria-live="polite"><Big name="The trade is worth" value={usd(value)} /><Big name="Deposit held" value={usd(deposit(lots, lev))}>{usd(value)} ÷ {lev}</Big></div>
    </div>
  );
}
function SamePip() {
  const [i, setI] = useState(1), steps = [30, 100, 200, 400, 500], lev = steps[i]!;
  return (
    <div className="sim">
      <div className="ctl"><p>0.10 lots of EUR/USD at 1.1000</p><Slide label={<>Leverage: <b>1:{lev}</b></>} min={0} max={steps.length - 1} value={i} onChange={setI} /></div>
      <div className="nums" aria-live="polite"><Big name="Deposit held" value={usd(deposit(0.1, lev))}>This changes.</Big><Big name="One pip is worth" value={usd(pip(0.1))}>This never does.</Big></div>
    </div>
  );
}
function MarginLevel() {
  const [down, setDown] = useState(0), held = deposit(0.5, 400), equity = 200 - down * pip(0.5), level = (equity / held) * 100, out = level <= 50;
  return (
    <div className="sim">
      <div className="ctl"><p>Baraka has $200 and bought 0.50 lots, with {usd(held)} held as margin.</p><Slide label={<>Price falls: <b>{down} pips</b></>} min={0} max={35} step={0.25} value={down} onChange={setDown} /></div>
      <div aria-live="polite">
        <div className="nums"><Big name="Equity" value={usd(equity)} /><Big name="Margin level" value={`${level.toFixed(0)}%`} tone={out ? "down" : undefined} /></div>
        <div className={`level ${out ? "down" : ""}`} aria-hidden="true"><i style={{ width: `${Math.min(100, level / 1.5)}%` }} /><span style={{ left: `${50 / 1.5}%` }}>50%</span></div>
        <p>{out ? "Closed. The broker shut the trade here, so whatever price does next can’t help." : level <= 100 ? "Margin call. No room left for new trades, and the end is close." : "Still open."}</p>
      </div>
    </div>
  );
}

function CandleFigure() {
  const one = (x: number, up: boolean) => {
    const top = 70, bottom = 170;
    return (
      <g key={x}>
        <path d={`M${x} 30V${top}M${x} ${bottom}V210`} className="ink" />
        <rect x={x - 26} y={top} width="52" height={bottom - top} className={up ? "cu" : "cd"} />
        <text x={x + 38} y="36">Highest price</text><text x={x + 38} y={top + 8}>{up ? "Ended here" : "Started here"}</text>
        <text x={x + 38} y={bottom}>{up ? "Started here" : "Ended here"}</text><text x={x + 38} y="212">Lowest price</text>
        <text x={x} y="246" textAnchor="middle" className="cap">{up ? "Price rose" : "Price fell"}</text>
      </g>
    );
  };
  return <svg className="candle" viewBox="0 0 460 256" role="img" aria-label="Two candles. A filled one where price rose, and a hollow one where price fell.">{one(60, true)}{one(290, false)}</svg>;
}

/** Bars for 24 hours, starting at midnight in Nairobi. */
export function SpreadBars({ day, at, marked = [] }: { day: readonly number[]; at?: number; marked?: { hour: number; name: string }[] }) {
  const top = Math.max(...day);
  return (
    <div className="bars" role="img" aria-label={`Spread for each hour. The lowest is ${Math.min(...day)} pips at ${hourName(day.indexOf(Math.min(...day)))} and the highest is ${top} pips at ${hourName(day.indexOf(top))}.`}>
      {day.map((s, h) => {
        const here = marked.filter((m) => m.hour === h);
        return <div key={h} className={h === at || here.length ? "on" : undefined}>{here.map((m) => <em key={m.name}>{m.name}</em>)}<i style={{ height: `${(s / top) * 100}%` }} /><small>{h % 6 === 0 ? hourName(h) : ""}</small></div>;
      })}
    </div>
  );
}
const NAIROBI_DAY = Array.from({ length: 24 }, (_, h) => SPREAD_BY_HOUR[(h + 21) % 24]!);
function SpreadDay() {
  const [h, setH] = useState(9), s = NAIROBI_DAY[h]!;
  return (
    <>
      <SpreadBars day={NAIROBI_DAY} at={h} />
      <Slide label={<>Time in Nairobi: <b>{hourName(h)}</b></>} min={0} max={23} value={h} onChange={setH} />
      <div className="nums" aria-live="polite"><Big name="Spread" value={`${s} pips`} /><Big name="Cost of a 0.10 lot trade" value={usd(s * pip(0.1))} /></div>
    </>
  );
}

function Commission() {
  const [fee, setFee] = useState(7), [spread, setSpread] = useState(0.2), extra = fee / pip(1), total = Number((spread + extra).toFixed(2));
  return (
    <div className="sim">
      <div className="ctl"><Slide label={<>Commission: <b>${fee} a lot</b></>} min={0} max={10} value={fee} onChange={setFee} /><Slide label={<>Spread: <b>{spread} pips</b></>} min={0} max={2} step={0.1} value={spread} onChange={setSpread} /></div>
      <div className="nums" aria-live="polite"><Big name="Commission in pips" value={extra.toFixed(1)}>${fee} ÷ $10 a pip</Big><Big name="Total cost in pips" value={total.toFixed(1)}>{usd(total * pip(0.1))} on 0.10 lots</Big></div>
    </div>
  );
}
const NIGHTS = ["Monday", "Tuesday", "Wednesday", "Thursday"];
function Swap() {
  const [side, setSide] = useState<Side>("buy"), [n, setN] = useState(1), rate = EXAMPLE_SWAP[side], count = NIGHTS.slice(0, n).reduce((a, d) => a + (d === "Wednesday" ? 3 : 1), 0), sum = rate * count;
  return (
    <div className="sim">
      <div className="ctl"><Choose label="1.00 lot of EUR/USD" value={side} onChange={setSide} options={[["buy", "Buy"], ["sell", "Sell"]]} /><Slide label={<>Held from Monday over <b>{NIGHTS.slice(0, n).join(", ")}</b></>} min={1} max={4} value={n} onChange={setN} /></div>
      <div className="nums" aria-live="polite"><Big name="Counts as" value={`${count} ${count === 1 ? "night" : "nights"}`}>{n >= 3 && "Wednesday counts three times."}</Big><Big name={sum < 0 ? "You pay" : "You earn"} value={usd(Math.abs(sum))} tone={sum < 0 ? "down" : "up"}>{usd(rate)} a lot each night, as an example</Big></div>
    </div>
  );
}

export const FIGURES: Record<Figure, () => ReactNode> = {
  bureau: Bureau, move_price: MovePrice, words: Words, margin: Margin, same_pip: SamePip, margin_level: MarginLevel,
  candle: CandleFigure, spread_day: SpreadDay, commission: Commission, swap: Swap,
};
