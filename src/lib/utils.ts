import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

const KHMER_DIGITS = ["០", "១", "២", "៣", "៤", "៥", "៦", "៧", "៨", "៩"];

/** Converts Western digits in a value to Khmer numerals (e.g. 2027 → ២០២៧). */
export function toKhmerNumerals(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => KHMER_DIGITS[Number(d)]);
}

export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

/**
 * Deterministic pseudo-random generator (mulberry32).
 * Decorative randomness must be identical on server and client to avoid
 * hydration mismatches, so we never call Math.random() during render.
 */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

export function getTimeRemaining(targetMs: number, nowMs: number): TimeRemaining {
  const total = Math.max(0, targetMs - nowMs);
  const seconds = Math.floor(total / 1000);
  return {
    total,
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}

function toCalendarStamp(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

/** Builds a Google Calendar "add event" link. */
export function buildGoogleCalendarUrl(options: {
  title: string;
  startIso: string;
  durationHours: number;
  location: string;
  details: string;
}): string {
  const start = new Date(options.startIso);
  const end = new Date(start.getTime() + options.durationHours * 3600 * 1000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: options.title,
    dates: `${toCalendarStamp(start)}/${toCalendarStamp(end)}`,
    location: options.location,
    details: options.details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function isSvg(src: string): boolean {
  return src.toLowerCase().endsWith(".svg");
}
