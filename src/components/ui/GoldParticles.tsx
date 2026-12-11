import type { CSSProperties } from "react";
import { cn, seededRandom } from "@/lib/utils";

interface GoldParticlesProps {
  count?: number;
  seed?: number;
  className?: string;
}

type ParticleStyle = CSSProperties & Record<`--${string}`, string>;

/**
 * Softly drifting gold dust. Pure CSS animation (GPU transforms only),
 * with deterministic positions so server and client markup match.
 * Disabled automatically for prefers-reduced-motion (see globals.css).
 */
export function GoldParticles({ count = 28, seed = 7, className }: GoldParticlesProps) {
  const rand = seededRandom(seed);
  const particles = Array.from({ length: count }, (_, i) => {
    const size = 2 + rand() * 4;
    const style: ParticleStyle = {
      left: `${rand() * 100}%`,
      top: `${10 + rand() * 85}%`,
      width: `${size}px`,
      height: `${size}px`,
      animationDuration: `${9 + rand() * 10}s`,
      animationDelay: `${-rand() * 18}s`,
      "--dx": `${(rand() - 0.5) * 60}px`,
      "--o": `${0.35 + rand() * 0.55}`,
    };
    return <span key={i} className="kh-particle" style={style} />;
  });

  return (
    <div aria-hidden="true" className={cn("kh-motion pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {particles}
    </div>
  );
}
