"use client";

import { useEffect, useState } from "react";

export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
  mounted: boolean;
}

function calculateTimeLeft(
  targetIso: string,
): Omit<CountdownValues, "mounted"> {
  const rawDiff = new Date(targetIso).getTime() - Date.now();
  const diff = Math.max(0, rawDiff);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: rawDiff <= 0,
  };
}

/** Hydration-safe countdown hook compatible with Next.js Cache Components. */
export function useInvitationCountdown(targetIso: string): CountdownValues {
  const [values, setValues] = useState<CountdownValues>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    expired: false,
    mounted: false,
  });

  useEffect(() => {
    const sync = () => {
      setValues({ ...calculateTimeLeft(targetIso), mounted: true });
    };
    sync();
    const id = window.setInterval(sync, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  return values;
}
