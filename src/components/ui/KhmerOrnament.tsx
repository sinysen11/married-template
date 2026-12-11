import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

/*
 * Khmer-inspired ornaments drawn as SVG.
 * Motifs: lotus (ផ្កាឈូក), flame-leaf "kbach" (ក្បាច់ភ្ញីទេស) and curling
 * scroll-work, all painted with the shared gold gradient from <GoldDefs />.
 */

type SvgProps = SVGProps<SVGSVGElement>;

const LOTUS_PATHS = {
  outerL: "M50 66 C36 66 16 58 6 40 C24 40 40 50 50 66Z",
  outerR: "M50 66 C64 66 84 58 94 40 C76 40 60 50 50 66Z",
  sideL: "M50 66 C38 58 26 42 28 20 C40 28 48 44 50 66Z",
  sideR: "M50 66 C62 58 74 42 72 20 C60 28 52 44 50 66Z",
  center: "M50 6 C62 24 62 48 50 66 C38 48 38 24 50 6Z",
};

function LotusShapes({ variant = "fill" }: { variant?: "fill" | "line" }) {
  if (variant === "line") {
    return (
      <g fill="none" stroke="url(#kh-gold)" strokeWidth="1.6" strokeLinejoin="round">
        {Object.values(LOTUS_PATHS).map((d) => (
          <path key={d} d={d} />
        ))}
        <path d="M28 71 Q50 79 72 71" strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g stroke="#FFFDF5" strokeWidth="1.1" strokeLinejoin="round">
      <path d={LOTUS_PATHS.outerL} fill="url(#kh-gold)" opacity="0.75" />
      <path d={LOTUS_PATHS.outerR} fill="url(#kh-gold)" opacity="0.75" />
      <path d={LOTUS_PATHS.sideL} fill="url(#kh-gold)" opacity="0.9" />
      <path d={LOTUS_PATHS.sideR} fill="url(#kh-gold)" opacity="0.9" />
      <path d={LOTUS_PATHS.center} fill="url(#kh-gold)" />
      <path
        d="M28 71 Q50 79 72 71"
        fill="none"
        stroke="url(#kh-gold)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </g>
  );
}

export function Lotus({
  className,
  variant = "fill",
  ...props
}: SvgProps & { variant?: "fill" | "line" }) {
  return (
    <svg viewBox="0 0 100 80" aria-hidden="true" className={className} {...props}>
      <LotusShapes variant={variant} />
    </svg>
  );
}

/** Corner flourish, drawn for the top-left corner; rotate for the others. */
export function CornerOrnament({ className, ...props }: SvgProps) {
  const curl = "M14 66 C30 66 42 56 42 41 C42 29 32 22 23 28 C17 33 20 43 28 41";
  const leaf = "M72 14 C82 25 98 27 114 20 C102 31 86 33 72 14Z";
  const tendril = "M114 20 C126 16 136 18 146 25";
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" className={className} {...props}>
      <g fill="none" stroke="url(#kh-gold)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 156 V5 H156" strokeWidth="1.6" />
        <path d="M13 156 V13 H156" strokeWidth="0.8" />
        <path d={curl} strokeWidth="1.4" />
        <path d={curl} strokeWidth="1.4" transform="matrix(0 1 1 0 0 0)" />
        <path d={tendril} strokeWidth="1.1" />
        <path d={tendril} strokeWidth="1.1" transform="matrix(0 1 1 0 0 0)" />
      </g>
      <g fill="url(#kh-gold)">
        <path d="M21 21 C40 25 57 40 63 63 C51 55 37 53 26 57 C34 46 32 32 21 21Z" />
        <path d="M40 40 C47 44 52 50 54 56 C48 53 43 52 38 53 C41 49 41 45 40 40Z" fill="#FFFDF5" opacity="0.6" />
        <path d={leaf} />
        <path d={leaf} transform="matrix(0 1 1 0 0 0)" />
        <circle cx="150" cy="13" r="2.2" />
        <circle cx="13" cy="150" r="2.2" />
        <circle cx="68" cy="68" r="2.6" />
        <rect x="5" y="5" width="8" height="8" transform="rotate(45 9 9)" />
      </g>
    </svg>
  );
}

/** Horizontal divider with a lotus at its centre. */
export function OrnamentDivider({ className, ...props }: SvgProps) {
  const curlL = "M116 20 C125 20 131 14 129 9 C127 4 119 6 121 12";
  const curlLb = "M116 20 C125 20 131 26 129 31 C127 36 119 34 121 28";
  const mirror = "matrix(-1 0 0 1 320 0)";
  return (
    <svg viewBox="0 0 320 40" aria-hidden="true" className={cn("h-auto", className)} {...props}>
      <g fill="none" stroke="url(#kh-gold-h)" strokeWidth="1.2" strokeLinecap="round">
        <path d="M6 20 H116" />
        <path d="M6 20 H116" transform={mirror} />
      </g>
      <g fill="none" stroke="#C6A15B" strokeWidth="1.2" strokeLinecap="round">
        <path d={curlL} />
        <path d={curlLb} />
        <path d={curlL} transform={mirror} />
        <path d={curlLb} transform={mirror} />
      </g>
      <g fill="#C6A15B">
        <circle cx="98" cy="20" r="1.8" />
        <circle cx="222" cy="20" r="1.8" />
        <circle cx="84" cy="20" r="1.1" />
        <circle cx="236" cy="20" r="1.1" />
      </g>
      <g transform="translate(138 3) scale(0.44)">
        <LotusShapes />
      </g>
    </svg>
  );
}

/** Large lotus mandala used as a faint background motif. */
export function LotusMandala({ className, ...props }: SvgProps) {
  const outer = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const inner = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" className={className} {...props}>
      <g fill="none" stroke="url(#kh-gold)" strokeWidth="0.6">
        <circle r="98" />
        <circle r="92" strokeDasharray="1 3" />
        {outer.map((deg) => (
          <path key={`o${deg}`} transform={`rotate(${deg})`} d="M0 -90 C11 -68 11 -46 0 -32 C-11 -46 -11 -68 0 -90Z" />
        ))}
        {inner.map((deg) => (
          <path key={`i${deg}`} transform={`rotate(${deg})`} d="M0 -62 C15 -44 15 -24 0 -14 C-15 -24 -15 -44 0 -62Z" />
        ))}
        {outer.map((deg) => (
          <circle key={`d${deg}`} transform={`rotate(${deg + 11.25})`} cx="0" cy="-80" r="1.4" fill="#C6A15B" />
        ))}
        <circle r="30" />
        <circle r="24" strokeDasharray="2 2" />
        <circle r="8" fill="#C6A15B" fillOpacity="0.4" />
      </g>
    </svg>
  );
}

/** Repeating kbach band, e.g. along the top of a card. */
export function KbachBand({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none h-6 overflow-hidden", className)}>
      <svg className="block h-full w-full">
        <rect width="100%" height="100%" fill="url(#kh-band)" />
      </svg>
    </div>
  );
}

/** Double gold border with corner flourishes; place inside a relative parent. */
export function OrnateFrame({
  className,
  cornerClassName = "w-16 sm:w-24",
  inset = "inset-3 sm:inset-5",
}: {
  className?: string;
  cornerClassName?: string;
  inset?: string;
}) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute", inset, className)}>
      <div className="absolute inset-0 border border-gold/50" />
      <div className="absolute inset-1.5 border border-gold/25" />
      <CornerOrnament className={cn("absolute -left-px -top-px", cornerClassName)} />
      <CornerOrnament className={cn("absolute -right-px -top-px -scale-x-100", cornerClassName)} />
      <CornerOrnament className={cn("absolute -bottom-px -left-px -scale-y-100", cornerClassName)} />
      <CornerOrnament className={cn("absolute -bottom-px -right-px -scale-100", cornerClassName)} />
    </div>
  );
}

/** Single falling petal shape. */
export function PetalShape({ className, ...props }: SvgProps) {
  return (
    <svg viewBox="0 0 24 32" aria-hidden="true" className={className} {...props}>
      <path
        d="M12 1 C20 8 23 18 12 31 C1 18 4 8 12 1Z"
        fill="url(#kh-petal)"
        stroke="#FFFDF5"
        strokeOpacity="0.7"
        strokeWidth="0.6"
      />
      <path d="M12 5 C13 13 13 21 12 28" stroke="#FFFDF5" strokeOpacity="0.55" strokeWidth="0.6" fill="none" />
    </svg>
  );
}
