"use client";
import { useEffect, useRef, useState } from "react";

export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Moves something forward on a timer. Nothing moves until someone presses play, and pausing always works. */
export function usePlay(step: () => void, everyMs: number, allowed: boolean) {
  const [on, setOn] = useState(false);
  const latest = useRef(step);
  useEffect(() => { latest.current = step; });
  const playing = on && allowed;
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => latest.current(), everyMs);
    return () => clearInterval(t);
  }, [playing, everyMs]);
  return [playing, setOn] as const;
}
