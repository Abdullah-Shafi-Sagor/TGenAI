"use client";

import { useEffect, useState } from "react";

interface CountdownProps {
  /** ISO target date string, e.g. "2027-04-09T00:00:00" */
  targetDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

function calcTimeLeft(target: string): TimeLeft {
  const diff = new Date(target).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: false,
  };
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default function Countdown({ targetDate }: CountdownProps) {
  // Start with null so server and client render identically (no hydration mismatch)
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    // Set immediately on client mount
    setTime(calcTimeLeft(targetDate));

    const id = setInterval(() => {
      setTime(calcTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(id);
  }, [targetDate]);

  // While not yet mounted on client, render placeholders
  const display: TimeLeft =
    time ?? { days: 0, hours: 0, minutes: 0, seconds: 0, done: false };

  const units = [
    { label: "Days", value: pad(display.days) },
    { label: "Hours", value: pad(display.hours) },
    { label: "Minutes", value: pad(display.minutes) },
    { label: "Seconds", value: pad(display.seconds) },
  ];

  if (time?.done) {
    return (
      <div className="inline-flex items-center space-x-2 glass px-6 py-3 rounded-full text-secondary font-semibold mt-12">
        <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
        <span>The conference is live! 🎉</span>
      </div>
    );
  }

  return (
    <div className="mt-14">
      <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-gray-500 font-semibold mb-4">
        Conference Begins In
      </p>
      <div className="flex justify-center gap-3 md:gap-5">
        {units.map((u) => (
          <div
            key={u.label}
            className="glass rounded-2xl w-20 h-24 md:w-24 md:h-28 flex flex-col items-center justify-center border border-primary-500/20 relative overflow-hidden group hover:border-primary-400/40 transition-all"
          >
            {/* Subtle glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary-500/0 via-primary-500/0 to-primary-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative font-display text-3xl md:text-4xl font-extrabold text-gradient tabular-nums">
              {u.value}
            </span>
            <span className="relative text-[10px] md:text-xs uppercase tracking-widest text-gray-400 mt-1">
              {u.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
