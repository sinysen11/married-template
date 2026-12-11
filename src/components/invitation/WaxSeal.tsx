import { seededRandom } from "@/lib/utils";

/** Irregular, hand-poured wax edge (deterministic so SSR markup is stable). */
const SEAL_EDGE = (() => {
  const rand = seededRandom(1307);
  const points = 30;
  const coords = Array.from({ length: points }, (_, i) => {
    const angle = (i / points) * Math.PI * 2;
    const r = 45 + rand() * 3.5;
    return [50 + Math.cos(angle) * r, 50 + Math.sin(angle) * r] as const;
  });
  // Smooth closed curve through the points (Catmull-Rom → cubic Bézier)
  const d = coords.map((p, i) => {
    const p0 = coords[(i - 1 + points) % points];
    const p1 = p;
    const p2 = coords[(i + 1) % points];
    const p3 = coords[(i + 2) % points];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    return `C${c1[0].toFixed(2)} ${c1[1].toFixed(2)} ${c2[0].toFixed(2)} ${c2[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  });
  return `M${coords[0][0].toFixed(2)} ${coords[0][1].toFixed(2)} ${d.join(" ")}Z`;
})();

const PETALS = Array.from({ length: 8 }, (_, i) => i * 45);

function Emblem() {
  return (
    <g>
      {PETALS.map((deg) => (
        <path
          key={deg}
          transform={`rotate(${deg} 50 50)`}
          d="M50 22 C55 30 55 38 50 43 C45 38 45 30 50 22Z"
        />
      ))}
      {PETALS.map((deg) => (
        <circle key={`dot-${deg}`} transform={`rotate(${deg + 22.5} 50 50)`} cx="50" cy="27" r="1.1" />
      ))}
      <circle cx="50" cy="50" r="5.5" />
    </g>
  );
}

/** Khmer-inspired floral wax seal with embossed lotus emblem. */
export function WaxSeal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <path d={SEAL_EDGE} fill="url(#kh-wax)" />
      <circle cx="50" cy="50" r="34" fill="url(#kh-wax-inner)" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="#5A2422" strokeOpacity="0.55" strokeWidth="1.4" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="#E2A79E" strokeOpacity="0.45" strokeWidth="0.7" strokeDasharray="1.5 2" />
      {/* Embossing: dark offset shadow, then a light highlight */}
      <g fill="#5A2422" opacity="0.6" transform="translate(0.7 0.9)">
        <Emblem />
      </g>
      <g fill="#EBB8AF" opacity="0.85">
        <Emblem />
      </g>
      {/* Specular highlight */}
      <ellipse cx="36" cy="30" rx="14" ry="7" fill="#FFFFFF" opacity="0.14" transform="rotate(-30 36 30)" />
    </svg>
  );
}
