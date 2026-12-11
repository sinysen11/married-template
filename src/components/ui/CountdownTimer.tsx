"use client";

import { AnimatePresence, motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { useNow } from "@/lib/hooks";
import { EASE_ELEGANT } from "@/lib/motion";
import { getTimeRemaining, pad2, toKhmerNumerals } from "@/lib/utils";

interface CountdownTimerProps {
  targetIso: string;
  labels: { days: string; hours: string; minutes: string; seconds: string };
  khmerNumerals?: boolean;
  arrivedMessage: string;
}

const UNITS = ["days", "hours", "minutes", "seconds"] as const;

export function CountdownTimer({ targetIso, labels, khmerNumerals = true, arrivedMessage }: CountdownTimerProps) {
  const now = useNow();
  const target = new Date(targetIso).getTime();
  const remaining = now === null ? null : getTimeRemaining(target, now);

  if (remaining && remaining.total === 0) {
    return (
      <motion.p
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-gold font-moul flex items-center justify-center gap-3 text-xl sm:text-2xl"
      >
        <Sparkles className="size-5 text-gold" aria-hidden="true" />
        {arrivedMessage}
        <Sparkles className="size-5 text-gold" aria-hidden="true" />
      </motion.p>
    );
  }

  const format = (value: number) => {
    const text = pad2(value);
    return khmerNumerals ? toKhmerNumerals(text) : text;
  };

  return (
    <div role="timer" aria-live="off" className="grid w-full max-w-xl grid-cols-4 gap-2 sm:gap-4">
      {UNITS.map((unit) => {
        const value = remaining ? format(remaining[unit]) : "––";
        return (
          <div
            key={unit}
            className="rounded-xl bg-[linear-gradient(145deg,#e8d3a2,#b08b47_45%,#ecdcb0_70%,#9a773a)] p-px shadow-card"
          >
            <div className="paper relative flex flex-col items-center overflow-hidden rounded-[11px] px-1 pb-2 pt-3 sm:pb-3 sm:pt-4">
              <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-gold/15" />
              <div className="relative h-[1.5em] w-full overflow-hidden text-center font-koulen text-[1.7rem] leading-[1.5] text-gold-deep sm:text-[2.6rem]">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.span
                    key={value}
                    className="absolute inset-0 block"
                    initial={{ y: "-70%", opacity: 0, filter: "blur(3px)" }}
                    animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: "70%", opacity: 0, filter: "blur(3px)" }}
                    transition={{ duration: 0.6, ease: EASE_ELEGANT }}
                  >
                    {value}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="mt-0.5 text-xs text-cocoa-soft sm:text-sm">{labels[unit]}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
