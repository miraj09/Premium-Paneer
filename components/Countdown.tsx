"use client";

import { useEffect, useState } from "react";
import { offersPage } from "@/src/data/content";

/**
 * Countdown — live time remaining until the referral deadline,
 * shown as DD:HH:MM (days : hours : minutes). Ticks every 20
 * seconds so the minute flips promptly. Renders a placeholder
 * until mounted, so the static export never hydrates with a
 * stale server-rendered time. After the deadline it holds at
 * 00:00:00 and swaps the label to the ended message.
 */
function remainingParts() {
  const diff = new Date(offersPage.countdownEndsAt).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, ended: true };
  const totalMinutes = Math.floor(diff / 60000);
  return {
    days: Math.floor(totalMinutes / (60 * 24)),
    hours: Math.floor((totalMinutes % (60 * 24)) / 60),
    minutes: totalMinutes % 60,
    ended: false,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown() {
  const [parts, setParts] = useState<ReturnType<typeof remainingParts> | null>(
    null,
  );

  useEffect(() => {
    setParts(remainingParts());
    const id = setInterval(() => setParts(remainingParts()), 20000);
    return () => clearInterval(id);
  }, []);

  const values = parts
    ? [pad(parts.days), pad(parts.hours), pad(parts.minutes)]
    : ["--", "--", "--"];

  return (
    <div
      className="inline-block rounded-[1.5rem] border-2 border-ink bg-cream px-6 py-4 shadow-[4px_4px_0_#1c1917]"
      role="timer"
      aria-label={
        parts
          ? `${offersPage.countdownLabel}: ${parts.days} days, ${parts.hours} hours, ${parts.minutes} minutes`
          : offersPage.countdownLabel
      }
    >
      <p className="text-center text-[11px] font-bold tracking-[0.22em] text-marigold-deep uppercase">
        {parts?.ended ? offersPage.countdownEnded : offersPage.countdownLabel}
      </p>
      <div className="mt-1 flex items-start justify-center gap-1.5 font-display text-5xl font-black tracking-tight text-ink tabular-nums sm:text-6xl">
        {values.map((value, i) => (
          <span key={offersPage.countdownUnits[i]} className="flex items-start gap-1.5">
            <span className="flex flex-col items-center">
              <span>{value}</span>
              <span className="mt-1 font-sans text-[10px] font-bold tracking-[0.18em] text-ink/50 uppercase">
                {offersPage.countdownUnits[i]}
              </span>
            </span>
            {i < values.length - 1 && <span aria-hidden="true">:</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
