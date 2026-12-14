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

/* Shared Book Card Frame */
function BookCardShell({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col rounded-xl sm:rounded-2xl overflow-hidden bg-gradient-to-b from-[#101b3a] via-[#0b1328] to-[#070d1d] border border-primary-400/35 shadow-[0_10px_28px_rgba(0,0,0,0.55),0_0_18px_rgba(37,99,235,0.18)]">
      {/* Binding Strip */}
      <div className="relative h-4 sm:h-5 bg-gradient-to-r from-primary-700 via-primary-500 to-secondary/70 flex items-center justify-center gap-2 sm:gap-2.5 z-30">
        <span className="w-1.5 h-2.5 sm:w-2 sm:h-3 rounded-full bg-dark/90 border border-white/50 -mt-1" />
        <span className="w-1.5 h-2.5 sm:w-2 sm:h-3 rounded-full bg-dark/90 border border-white/50 -mt-1" />
        <span className="w-1.5 h-2.5 sm:w-2 sm:h-3 rounded-full bg-dark/90 border border-white/50 -mt-1" />
      </div>

      {/* Stage */}
      <div
        className="relative h-20 sm:h-24 md:h-28 w-full overflow-hidden bg-gradient-to-b from-white/[0.03] via-transparent to-black/25"
        style={{ perspective: "800px" }}
      >
        {children}

        {/* Center Crease */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1.5px] bg-dark/95 shadow-[0_0_6px_rgba(0,0,0,0.9)] z-20" />
        <div className="pointer-events-none absolute inset-x-0 top-1/2 translate-y-[1px] h-[1px] bg-white/10 z-20" />
      </div>

      {/* Label Page */}
      <div className="py-1.5 sm:py-2 bg-black/35 border-t border-white/5 flex items-center justify-center">
        <span className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.2em] text-primary-200/90 font-bold">
          {label}
        </span>
      </div>
    </div>
  );
}

/* Book fold for Days / Hours / Minutes */
function BookFoldValue({ value }: { value: string }) {
  const [current, setCurrent] = useState(value);
  const [prev, setPrev] = useState(value);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");

  useEffect(() => {
    if (value === current) return;
    setPrev(current);
    setCurrent(value);
    setPhase("out");
    const t1 = setTimeout(() => setPhase("in"), 240);
    const t2 = setTimeout(() => setPhase("idle"), 480);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [value, current]);

  return (
    <>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tabular-nums leading-none text-gradient">
          {current}
        </span>
      </div>
      {phase === "out" && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#162858] via-[#0f1b3d] to-[#0b142c] full-page-fold-out border-b border-secondary/50">
          <span className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tabular-nums leading-none text-primary-300">
            {prev}
          </span>
        </div>
      )}
      {phase === "in" && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-[#162858] via-[#0f1b3d] to-[#0b142c] full-page-fold-in">
          <span className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tabular-nums leading-none text-gradient">
            {current}
          </span>
        </div>
      )}
    </>
  );
}

/* Seconds: TRUE top-to-bottom reel using CSS transform on a 2-digit vertical strip */
function RollUpDownValue({ value }: { value: string }) {
  const [current, setCurrent] = useState(value);
  const [prev, setPrev] = useState(value);
  const [animKey, setAnimKey] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (value === current) return;
    setPrev(current);
    setCurrent(value);
    setAnimKey((k) => k + 1);
    setAnimating(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAnimating(false), 500);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [value, current]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {animating ? (
        /* Two-row reel: new on top (starts at -100%), old below (starts at 0%) -> slides to 0% */
        <div
          key={animKey}
          className="absolute inset-x-0 top-0 flex flex-col"
          style={{
            height: "200%",
            animation: "rollUpToDown 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards",
          }}
        >
          {/* NEW digit (above) */}
          <div className="h-1/2 w-full flex items-center justify-center">
            <span className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tabular-nums leading-none text-gradient drop-shadow-[0_0_12px_rgba(0,246,255,0.4)]">
              {current}
            </span>
          </div>
          {/* OLD digit (below) */}
          <div className="h-1/2 w-full flex items-center justify-center">
            <span className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tabular-nums leading-none text-primary-300/85">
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
    <div className="mt-6 sm:mt-8">
      <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-gray-300 font-semibold mb-3">
        Conference Begins In
      </p>

      <div className="grid grid-cols-4 gap-2 sm:gap-3.5 max-w-md sm:max-w-lg mx-auto">
        <BookCardShell label="Days">
          <BookFoldValue value={pad(display.days)} />
        </BookCardShell>
        <BookCardShell label="Hours">
          <BookFoldValue value={pad(display.hours)} />
        </BookCardShell>
        <BookCardShell label="Minutes">
          <BookFoldValue value={pad(display.minutes)} />
        </BookCardShell>
        <BookCardShell label="Seconds">
          <RollUpDownValue value={pad(display.seconds)} />
        </BookCardShell>
      </div>

      {/* Global keyframes for the roll */}
      <style jsx global>{`
        @keyframes rollUpToDown {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0%);
          }
        }
      `}</style>
    </div>
  );
}
