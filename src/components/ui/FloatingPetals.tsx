import type { CSSProperties } from "react";
import { cn, seededRandom } from "@/lib/utils";
import { PetalShape } from "./KhmerOrnament";

interface FloatingPetalsProps {
  count?: number;
  seed?: number;
  className?: string;
}

type PetalStyle = CSSProperties & Record<`--${string}`, string>;

/** Lotus petals drifting down with a gentle sway. CSS-only for performance. */
export function FloatingPetals({ count = 12, seed = 21, className }: FloatingPetalsProps) {
  const rand = seededRandom(seed);
  const petals = Array.from({ length: count }, (_, i) => {
    const size = 12 + rand() * 14;
    const duration = 14 + rand() * 12;
    const fall: PetalStyle = {
      left: `${rand() * 100}%`,
      animationDuration: `${duration}s`,
      animationDelay: `${-rand() * duration}s`,
    };
    const sway: PetalStyle = {
      width: `${size}px`,
      animationDuration: `${3.5 + rand() * 3}s`,
      animationDelay: `${-rand() * 4}s`,
      opacity: 0.45 + rand() * 0.4,
      "--sway": `${18 + rand() * 30}px`,
      "--spin": `${(rand() > 0.5 ? 1 : -1) * (120 + rand() * 200)}deg`,
    };
    return (
      <span key={i} className="kh-petal-fall" style={fall}>
        <span className="kh-petal-sway block" style={sway}>
          <PetalShape className="block w-full" />
        </span>
      </span>
    );
  });

  return (
    <div aria-hidden="true" className={cn("kh-motion pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {petals}
    </div>
  );
}
