"use client";

import { useEffect, useSyncExternalStore } from "react";

/* ── Ticking clock ───────────────────────────────────────────── */

const clockListeners = new Set<() => void>();
let clockTimer: ReturnType<typeof setInterval> | null = null;

function subscribeClock(listener: () => void) {
  clockListeners.add(listener);
  if (!clockTimer) {
    clockTimer = setInterval(() => clockListeners.forEach((l) => l()), 1000);
  }
  return () => {
    clockListeners.delete(listener);
    if (clockListeners.size === 0 && clockTimer) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
  };
}

/** Current time rounded to the second; stable between ticks. */
const getClockSnapshot = () => Math.floor(Date.now() / 1000) * 1000;
const getClockServerSnapshot = () => null;

/**
 * Returns the current timestamp (ms), updated every second.
 * Returns `null` during server rendering / hydration so that the
 * prerendered HTML never contains a time-dependent value.
 */
export function useNow(): number | null {
  return useSyncExternalStore(subscribeClock, getClockSnapshot, getClockServerSnapshot);
}

/* ── Guest name from ?to= query parameter ───────────────────── */

const noopSubscribe = () => () => {};

function getGuestSnapshot(): string | null {
  const value = new URLSearchParams(window.location.search).get("to");
  return value && value.trim() ? value.trim().slice(0, 60) : null;
}

/** Personalised guest name, e.g. `/?to=លោក សុខា`. */
export function useGuestName(): string | null {
  return useSyncExternalStore(noopSubscribe, getGuestSnapshot, () => null);
}

/* ── Body scroll lock ───────────────────────────────────────── */

export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const { body, documentElement } = document;
    const previous = body.style.overflow;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      body.style.overflow = previous;
      body.style.paddingRight = "";
    };
  }, [locked]);
}
