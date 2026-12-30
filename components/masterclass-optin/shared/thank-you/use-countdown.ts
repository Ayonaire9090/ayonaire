"use client";

import { useEffect, useState } from "react";

export type CountdownParts = { days: string; hours: string; mins: string; secs: string; finished: boolean };

const pad = (n: number) => String(Math.max(0, Math.floor(n))).padStart(2, "0");

function partsUntil(targetMs: number): CountdownParts {
  const t = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
  return { days: pad(t / 86400), hours: pad((t % 86400) / 3600), mins: pad((t % 3600) / 60), secs: pad(t % 60), finished: t === 0 };
}

/** Live countdown to `target`. Returns null until mounted (so server and client HTML match) or when there's no target. */
export function useCountdown(target: Date | null): CountdownParts | null {
  const [parts, setParts] = useState<CountdownParts | null>(null);
  // Depend on the timestamp, not the Date object, which is new on every render.
  const targetMs = target ? target.getTime() : null;

  useEffect(() => {
    if (targetMs === null) return;
    const update = () => {
      const next = partsUntil(targetMs);
      setParts(next);
      return next.finished;
    };
    if (update()) return;
    const timer = setInterval(() => {
      if (update()) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [targetMs]);

  return parts;
}
