"use client";

import { useEffect, useRef, useState } from "react";

interface CountdownProps {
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
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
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

/* Single Album/Calendar Page Card — top-to-bottom rolling transition */
function RollCard({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const [current, setCurrent] = useState(value);
  const [prev, setPrev] = useState(value);
  const [rollKey, setRollKey] = useState(0);
  const [rolling, setRolling] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (value === current) return;
    setPrev(current);
    setCurrent(value);
    setRollKey((k) => k + 1);
    setRolling(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setRolling(false), 460);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [value, current]);

  return (
    <div className="relative flex flex-col rounded-xl sm:rounded-2xl overflow-hidden bg-gradient-to-b from-[#101b3a] via-[#0b1328] to-[#070d1d] border border-primary-400/35 shadow-[0_10px_28px_rgba(0,0,0,0.55),0_0_18px_rgba(37,99,235,0.18)]">
      {/* Album Binding Rings Strip */}
      <div className="relative h-4 sm:h-5 bg-gradient-to-r from-primary-700 via-primary-500 to-secondary/70 flex items-center justify-center gap-2 sm:gap-2.5 z-30 shrink-0">
        <span className="w-1.5 h-2.5 sm:w-2 sm:h-3 rounded-full bg-dark/90 border border-white/50 -mt-1" />
        <span className="w-1.5 h-2.5 sm:w-2 sm:h-3 rounded-full bg-dark/90 border border-white/50 -mt-1" />
        <span className="w-1.5 h-2.5 sm:w-2 sm:h-3 rounded-full bg-dark/90 border border-white/50 -mt-1" />
      </div>

      {/* Clipped Page Window */}
      <div className="relative h-16 sm:h-20 md:h-24 w-full overflow-hidden bg-gradient-to-b from-white/[0.03] via-transparent to-black/25">
        {rolling ? (
          <div
            key={rollKey}
            className="absolute inset-x-0 top-0 h-[200%] flex flex-col will-change-transform"
            style={{
              animation: "tgenRollDown 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards",
            }}
          >
            {/* NEW value — comes from UP */}
            <div className="h-1/2 w-full flex items-center justify-center">
              <span className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tabular-nums leading-none text-gradient drop-shadow-[0_0_10px_rgba(0,246,255,0.35)]">
                {current}
              </span>
            </div>
            {/* OLD value — pushed DOWN */}
            <div className="h-1/2 w-full flex items-center justify-center">
              <span className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tabular-nums leading-none text-primary-300/80">
                {prev}
              </span>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tabular-nums leading-none text-gradient">
              {current}
            </span>
          </div>
        )}

        {/* Center book crease line */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-dark/80 z-10" />
      </div>

      {/* Bottom Label Page */}
      <div className="py-1.5 bg-black/35 border-t border-white/5 flex items-center justify-center shrink-0">
        <span className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.2em] text-primary-200/90 font-bold">
          {label}
        </span>
      </div>
    </div>
  );
}

export default function Countdown({ targetDate }: CountdownProps) {
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTime(calcTimeLeft(targetDate));
    const id = setInterval(() => {
      setTime(calcTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const display: TimeLeft =
    time ?? { days: 0, hours: 0, minutes: 0, seconds: 0, done: false };

  if (time?.done) {
    return (
      <div className="inline-flex items-center space-x-2 glass px-6 py-3 rounded-full text-secondary font-semibold mt-6">
        <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
        <span>The conference is live! 🎉</span>
      </div>
    );
  }

  return (
    <div className="mt-5 sm:mt-7">
      <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-gray-300 font-semibold mb-2.5">
        Conference Begins In
      </p>

      <div className="grid grid-cols-4 gap-2 sm:gap-3.5 max-w-md sm:max-w-lg mx-auto">
        <RollCard value={pad(display.days)} label="Days" />
        <RollCard value={pad(display.hours)} label="Hours" />
        <RollCard value={pad(display.minutes)} label="Minutes" />
        <RollCard value={pad(display.seconds)} label="Seconds" />
      </div>

      {/* Global inline keyframes so it works in production build */}
      <style>{`
        @keyframes tgenRollDown {
          0% {
            transform: translateY(-50%);
            filter: blur(1px);
          }
          100% {
            transform: translateY(0%);
            filter: blur(0px);
          }
        }
      `}</style>
    </div>
  );
}
