"use client";
import { useState } from "react";
import type { Curve } from "@/lib/lesson/rounds";

/** Checked for colour-blind readers on this dark blue. Every line is also named at its end. */
const COLORS = ["#c79200", "#5f8ff0", "#e2605a", "#b678dd", "#22a67d"];
const W = 760, H = 300, L = 62, R = 128, T = 14, B = 30;

type Props = { lines: Curve[]; unit: string; from?: string; to?: string; label: string; /** Lines to draw thicker. */ strong?: string[] };

export function Curves({ lines, unit, from, to, label, strong = [] }: Props) {
  const [at, setAt] = useState<number | null>(null);
  const all = lines.flatMap((l) => l.points), low = Math.min(...all), high = Math.max(...all), pad = (high - low) * 0.06 || 1, lo = low - pad, hi = high + pad;
  const x = (i: number, n: number) => L + (i / Math.max(1, n - 1)) * (W - L - R), y = (v: number) => T + ((hi - v) / (hi - lo)) * (H - T - B);
  const show = (v: number) => { const a = Math.abs(v), t = a >= 100 ? a.toFixed(0) : a >= 10 ? a.toFixed(1) : a.toFixed(2); return `${v < 0 && Number(t) ? "−" : ""}${unit === "$" ? "$" : ""}${Number(t).toLocaleString("en-US")}${unit === "$" ? "" : unit}`; };
  // Names sit at the ends of the lines, moved apart when two finish close together.
  const ends = lines.map((l, i) => ({ name: l.name, i, y: y(l.points.at(-1)!) })).sort((a, b) => a.y - b.y);
  ends.forEach((e, i) => { if (i && e.y - ends[i - 1]!.y < 18) e.y = ends[i - 1]!.y + 18; });
  const over = (ends.at(-1)?.y ?? 0) - (H - B);
  if (over > 0) for (const e of ends) e.y -= over;
  const most = Math.max(...lines.map((l) => l.points.length)), mid = (low + high) / 2;
  return (
    <figure className="curves">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${label}. ${lines.map((l) => `${l.name} ends at ${show(l.points.at(-1)!)}`).join(". ")}.`}
        onPointerMove={(e) => { const box = e.currentTarget.getBoundingClientRect(), px = ((e.clientX - box.left) / box.width) * W; setAt(Math.max(0, Math.min(1, (px - L) / (W - L - R)))); }} onPointerLeave={() => setAt(null)}>
        {[high, mid, low].map((v, i) => <g key={i}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="rule" /><text x={L - 8} y={y(v) + 5} textAnchor="end">{show(v)}</text></g>)}
        {lo < 0 && hi > 0 && <line x1={L} x2={W - R} y1={y(0)} y2={y(0)} className="zero" />}
        {lines.map((l, i) => <polyline key={l.name} points={l.points.map((v, j) => `${x(j, l.points.length).toFixed(1)},${y(v).toFixed(1)}`).join(" ")} fill="none" stroke={COLORS[i % COLORS.length]} strokeWidth={strong.includes(l.name) ? 4 : 2} strokeLinejoin="round" />)}
        {ends.map((e) => <g key={e.name}><rect x={W - R + 8} y={e.y - 5} width="10" height="10" rx="3" fill={COLORS[e.i % COLORS.length]} /><text x={W - R + 23} y={e.y + 5} className={strong.includes(e.name) ? "b" : undefined}>{e.name.length > 14 ? `${e.name.slice(0, 13)}…` : e.name}</text></g>)}
        {at !== null && <line x1={L + at * (W - L - R)} x2={L + at * (W - L - R)} y1={T} y2={H - B} className="cross" />}
        <text x={L} y={H - 8}>{from ?? "Start"}</text><text x={W - R} y={H - 8} textAnchor="end">{to ?? "End"}</text>
      </svg>
      <figcaption>{at === null ? `Simulated. Point at the chart to read ${most > 1 ? "a value" : "it"}.` : lines.map((l) => `${l.name}: ${show(l.points[Math.round(at * (l.points.length - 1))]!)}`).join("   ")}</figcaption>
    </figure>
  );
}
