"use client";

import { useEffect, useState } from "react";
import { formatTimer, getElapsedSeconds } from "@/lib/billing";

/** Real-time timer driven by start timestamp (survives refresh) */
export function useSessionTimer(startedAt: string | undefined, endedAt?: string) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!startedAt) {
      setSeconds(0);
      return;
    }
    const tick = () => setSeconds(getElapsedSeconds(startedAt, endedAt));
    tick();
    if (endedAt) return;
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [startedAt, endedAt]);

  return {
    seconds,
    formatted: formatTimer(seconds),
    minutes: Math.floor(seconds / 60),
  };
}
