"use client";
import { type AutoscaleInfo, CandlestickSeries, ColorType, createChart, createSeriesMarkers, CrosshairMode, type IChartApi, type IPriceLine, type ISeriesApi, type ISeriesMarkersPluginApi, LineSeries, LineStyle, type Time, type UTCTimestamp } from "lightweight-charts";
import { useEffect, useRef } from "react";
import { DAY_OFFSET_HOURS } from "@/lib/engine/config";
import type { Candle } from "@/lib/engine/replay";

export type Line = { price: number; name: string; look: "entry" | "stop" | "target" | "waiting" };
export type Mark = { at: number; side: "buy" | "sell"; text: string; out?: boolean };
const COLORS = { entry: "#ffffff", stop: "#ff9a9a", target: "#ffcb1f", waiting: "#b9c8ff" };
export const UP = "#ffcb1f", DOWN = "#8fa9ff";

type Props = { candles: Candle[]; at: number; view: "line" | "candles"; ask?: boolean; lines?: Line[]; marks?: Mark[]; label: string; hideTime?: boolean; /** Leaves room for the whole chart from the start, instead of scrolling along. */ whole?: boolean };
type Parts = { chart: IChartApi; bid: ISeriesApi<"Line"> | ISeriesApi<"Candlestick">; ask: ISeriesApi<"Line"> | null; marks: ISeriesMarkersPluginApi<Time>; lines: IPriceLine[]; prices: number[]; shown: number };

/** The chart draws UTC, so times are moved to Nairobi first. */
const timeOf = (k: Candle) => (k.time / 1000 + DAY_OFFSET_HOURS * 3600) as UTCTimestamp;

export function PriceChart({ candles, at, view, ask = false, lines = [], marks = [], label, whole = false, hideTime = false }: Props) {
  const box = useRef<HTMLDivElement>(null), parts = useRef<Parts | null>(null);

  // Yen and gold are quoted to fewer decimals.
  const digits = candles[0]!.bid.o > 1000 ? 2 : candles[0]!.bid.o > 20 ? 3 : 5;

  useEffect(() => {
    const chart = createChart(box.current!, {
      autoSize: true,
      // The TradingView logo is their licence's condition for using this chart.
      layout: { background: { type: ColorType.Solid, color: "#0f1c4d" }, textColor: "#fff", fontSize: 13, attributionLogo: true },
      grid: { vertLines: { visible: false }, horzLines: { color: "#26356f" } },
      rightPriceScale: { borderColor: "#45549a" },
      timeScale: { borderColor: "#45549a", timeVisible: true, visible: !hideTime, secondsVisible: false, rightOffset: 6, shiftVisibleRangeOnNewBar: !whole },
      crosshair: { mode: CrosshairMode.Normal },
      handleScroll: { mouseWheel: false, vertTouchDrag: false },
      handleScale: { mouseWheel: false },
    });
    const priceFormat = { type: "price" as const, precision: digits, minMove: 10 ** -digits };
    const top = ask ? chart.addSeries(LineSeries, { color: DOWN, lineWidth: 1, priceFormat, lastValueVisible: true, priceLineVisible: false, title: "Buy" }) : null;
    const bid = view === "line"
      ? chart.addSeries(LineSeries, { color: UP, lineWidth: 3, priceFormat, priceLineVisible: false, title: ask ? "Sell" : "" })
      : chart.addSeries(CandlestickSeries, { upColor: UP, borderUpColor: UP, wickUpColor: UP, downColor: "#0f1c4d", borderDownColor: DOWN, wickDownColor: DOWN, priceFormat });
    parts.current = { chart, bid, ask: top, marks: createSeriesMarkers(bid as ISeriesApi<"Line">, []), lines: [], prices: [], shown: -1 };
    // Keeps the entry, stop and target in view, not just the candles.
    bid.applyOptions({ autoscaleInfoProvider: (usual: () => AutoscaleInfo | null) => {
      const seen = usual(), prices = parts.current?.prices ?? [];
      if (!seen?.priceRange || !prices.length) return seen;
      return { ...seen, priceRange: { minValue: Math.min(seen.priceRange.minValue, ...prices), maxValue: Math.max(seen.priceRange.maxValue, ...prices) } };
    } });
    return () => { chart.remove(); parts.current = null; };
  }, [view, ask, candles, whole, hideTime, digits]);

  useEffect(() => {
    const p = parts.current;
    if (!p) return;
    const point = (k: Candle) => (view === "line" ? { time: timeOf(k), value: k.bid.c } : { time: timeOf(k), open: k.bid.o, high: k.bid.h, low: k.bid.l, close: k.bid.c });
    const askPoint = (k: Candle) => ({ time: timeOf(k), value: k.ask.c });
    if (at === p.shown + 1 && at > 0) {
      (p.bid as ISeriesApi<"Line">).update(point(candles[at]!) as never);
      p.ask?.update(askPoint(candles[at]!));
    } else if (at !== p.shown) {
      const seen = candles.slice(0, at + 1);
      (p.bid as ISeriesApi<"Line">).setData(seen.map(point) as never);
      p.ask?.setData(seen.map(askPoint));
      p.chart.timeScale().setVisibleLogicalRange(whole ? { from: -1, to: candles.length + 1 } : { from: Math.max(-2, at - 110), to: at + 6 });
    }
    p.shown = at;
  }, [candles, at, view, ask, whole]);

  const lineKey = JSON.stringify(lines), markKey = JSON.stringify(marks);
  useEffect(() => {
    const p = parts.current;
    if (!p) return;
    for (const l of p.lines) p.bid.removePriceLine(l);
    p.prices = (JSON.parse(lineKey) as Line[]).map((l) => l.price);
    p.lines = (JSON.parse(lineKey) as Line[]).map((l) => p.bid.createPriceLine({ price: l.price, color: COLORS[l.look], lineWidth: 2, lineStyle: l.look === "entry" ? LineStyle.Solid : LineStyle.Dashed, axisLabelVisible: true, axisLabelTextColor: "#17130b", title: l.name }));
  }, [lineKey, candles, view, ask]);
  useEffect(() => {
    parts.current?.marks.setMarkers((JSON.parse(markKey) as Mark[]).filter((m) => candles[m.at]).sort((x, y) => x.at - y.at).map((m) => ({
      time: timeOf(candles[m.at]!), position: m.side === "buy" ? "belowBar" : "aboveBar", shape: m.out ? "circle" : m.side === "buy" ? "arrowUp" : "arrowDown", color: "#fff", text: m.text,
    })));
  }, [markKey, candles, view, ask]);

  return <div className="chart" ref={box} role="img" aria-label={label} />;
}
