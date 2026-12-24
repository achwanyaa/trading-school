import { describe, expect, it } from "vitest";
import { ACCOUNTS, SYMBOLS } from "@/lib/engine/config";
import { convert, margin, pipValue, profit, riskOf, sizeFor, stopOutReached } from "@/lib/engine/money";

const { EURUSD, USDJPY, XAUUSD } = SYMBOLS;
const standard = ACCOUNTS.standard;
const pips = (n: number) => n * EURUSD.pipSize;

describe("check values from HANDOFF section 6", () => {
  it("1. buy 0.10 at the ask, bid rises to 1.1020: +$19.00", () => {
    expect(profit({ symbol: EURUSD, side: "buy", lots: 0.1, entry: 1.1001, exit: 1.102, account: standard })).toBeCloseTo(19, 6);
  });
  it("2. sell 0.10 at the bid, bid falls to 1.0980 (ask 1.0981): +$19.00", () => {
    expect(profit({ symbol: EURUSD, side: "sell", lots: 0.1, entry: 1.1, exit: 1.0981, account: standard })).toBeCloseTo(19, 6);
  });
  it("3. buy 0.10 and close at once with a 1 pip spread: -$1.00", () => {
    expect(profit({ symbol: EURUSD, side: "buy", lots: 0.1, entry: 1.1001, exit: 1.1, account: standard })).toBeCloseTo(-1, 6);
  });
  it("4. one pip on 0.10 lots of USDJPY at 150.00: $0.67", () => {
    expect(pipValue(USDJPY, 0.1, standard, { USDJPY: 150 })).toBeCloseTo(0.67, 2);
  });
  it("5. gold 0.01 lots moves $1.00: $1.00", () => {
    expect(profit({ symbol: XAUUSD, side: "buy", lots: 0.01, entry: 2600, exit: 2601, account: standard })).toBeCloseTo(1, 6);
  });
  it("6. $10,000, 0.5% risk, 25-pip stop: 0.20 lots", () => {
    expect(sizeFor({ symbol: EURUSD, account: standard, balance: 10_000, riskPct: 0.5, stopDistance: pips(25) })).toMatchObject({ ok: true, lots: 0.2 });
  });
  it("7. $200, 0.5% risk, 20-pip stop: refused, because the smallest trade risks $2.00", () => {
    const r = sizeFor({ symbol: EURUSD, account: standard, balance: 200, riskPct: 0.5, stopDistance: pips(20) });
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.smallestRisk).toBeCloseTo(2, 6);
    expect(r.reason).toContain("$2.00");
    expect(r.reason).toContain("$1.00");
  });
  it("8. $100 career account, 0.5% risk, 20-pip stop: 0.0025 lots", () => {
    expect(sizeFor({ symbol: EURUSD, account: ACCOUNTS.career, balance: 100, riskPct: 0.5, stopDistance: pips(20) })).toMatchObject({ ok: true, lots: 0.0025 });
  });
  it("9. KES 1,700 at 130, 0.5% risk, 20-pip stop, cent account: 0.03 cent lots, about KES 8", () => {
    const r = sizeFor({ symbol: EURUSD, account: { ...ACCOUNTS.cent, currency: "KES" }, balance: 1700, riskPct: 0.5, stopDistance: pips(20), rates: { USDKES: 130 } });
    expect(r).toMatchObject({ ok: true, lots: 0.03 });
    if (r.ok) expect(r.risk).toBeCloseTo(7.8, 6);
  });
});

describe("numbers from the week 1 lessons", () => {
  it("margin: 0.10 lots at 1.1000 holds $110 at 1:100 and $27.50 at 1:400, and a pip is still $1", () => {
    expect(margin(EURUSD, 0.1, 1.1, { ...standard, leverage: 100 })).toBeCloseTo(110, 6);
    expect(margin(EURUSD, 0.1, 1.1, { ...standard, leverage: 400 })).toBeCloseTo(27.5, 6);
    expect(pipValue(EURUSD, 0.1, standard)).toBeCloseTo(1, 9);
  });
  it("Tuesday's two accounts: the big one is closed in the dip, the small one is not", () => {
    const at = (lots: number) => {
      const held = margin(EURUSD, lots, 1.1, { ...standard, leverage: 400 });
      const equity = 200 + profit({ symbol: EURUSD, side: "buy", lots, entry: 1.1, exit: 1.0965, account: standard });
      return stopOutReached(equity, held, 0.5);
    };
    expect(margin(EURUSD, 0.5, 1.1, { ...standard, leverage: 400 })).toBeCloseTo(137.5, 6);
    expect(at(0.5)).toBe(true);
    expect(at(0.05)).toBe(false);
  });
  it("Thursday: each of the three trades risks about $1", () => {
    expect(riskOf({ symbol: EURUSD, lots: 0.01, stopDistance: 0.001, account: standard })).toBeCloseTo(1, 6);
    expect(riskOf({ symbol: USDJPY, lots: 0.01, stopDistance: 0.15, account: standard, rates: { USDJPY: 150 } })).toBeCloseTo(1, 6);
    expect(riskOf({ symbol: XAUUSD, lots: 0.01, stopDistance: 1, account: standard })).toBeCloseTo(1, 6);
  });
  it("Wednesday: $7 a lot adds 0.7 pips to a EURUSD trade", () => {
    const account = { ...standard, commissionPerLot: 7 };
    const withCost = riskOf({ symbol: EURUSD, lots: 1, stopDistance: pips(10), account });
    expect((withCost - 100) / pipValue(EURUSD, 1, account)).toBeCloseTo(0.7, 6);
  });
});

describe("sizing is safe", () => {
  it("never risks more than allowed, and never leaves a whole step unused", () => {
    for (const balance of [150, 999.99, 10_000, 73_211])
      for (const riskPct of [0.25, 0.5, 1, 2])
        for (let p = 3; p <= 120; p += 0.7) {
          const r = sizeFor({ symbol: EURUSD, account: standard, balance, riskPct, stopDistance: pips(p) });
          const allowed = (balance * riskPct) / 100;
          if (r.ok) {
            expect(r.risk).toBeLessThanOrEqual(allowed * 1.00001);
            const next = riskOf({ symbol: EURUSD, lots: r.lots + EURUSD.lotStep, stopDistance: pips(p), account: standard });
            expect(next).toBeGreaterThan(allowed);
          } else expect(r.smallestRisk).toBeGreaterThan(allowed);
        }
  });
  it("isn't fooled by tiny computer rounding: 1.1001 - 1.0976 is a 25-pip stop", () => {
    expect(sizeFor({ symbol: EURUSD, account: standard, balance: 10_000, riskPct: 0.5, stopDistance: 1.1001 - 1.0976 })).toMatchObject({ lots: 0.2 });
  });
  it("counts commission as part of the risk", () => {
    const r = sizeFor({ symbol: EURUSD, account: { ...standard, commissionPerLot: 7 }, balance: 10_000, riskPct: 0.5, stopDistance: pips(25) });
    expect(r).toMatchObject({ ok: true, lots: 0.19 });
  });
  it("refuses a stop distance or balance that makes no sense", () => {
    for (const bad of [0, -1, NaN, Infinity]) {
      expect(sizeFor({ symbol: EURUSD, account: standard, balance: 1000, riskPct: 0.5, stopDistance: bad }).ok).toBe(false);
      expect(sizeFor({ symbol: EURUSD, account: standard, balance: bad, riskPct: 0.5, stopDistance: 0.002 }).ok).toBe(false);
    }
  });
});

it("converts both ways and through the dollar, and says so when it can't", () => {
  expect(convert(150, "JPY", "USD", { USDJPY: 150 })).toBeCloseTo(1, 9);
  expect(convert(1, "EUR", "USD", { EURUSD: 1.1 })).toBeCloseTo(1.1, 9);
  expect(convert(150, "JPY", "KES", { USDJPY: 150, USDKES: 130 })).toBeCloseTo(130, 9);
  expect(() => convert(1, "JPY", "USD", {})).toThrow(/JPY.*USD/);
});
