/**
 * Shared SVG paint servers (gradients and patterns), rendered once in the
 * root layout. Ornaments reference them with `url(#kh-gold)` etc.
 */
export function GoldDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
    >
      <defs>
        <linearGradient id="kh-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8A6A30" />
          <stop offset="28%" stopColor="#C6A15B" />
          <stop offset="50%" stopColor="#F4E4B8" />
          <stop offset="72%" stopColor="#C6A15B" />
          <stop offset="100%" stopColor="#94733A" />
        </linearGradient>
        <linearGradient id="kh-gold-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C6A15B" stopOpacity="0" />
          <stop offset="18%" stopColor="#B8924C" />
          <stop offset="50%" stopColor="#EED9A6" />
          <stop offset="82%" stopColor="#B8924C" />
          <stop offset="100%" stopColor="#C6A15B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="kh-envelope" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F1E2BE" />
          <stop offset="100%" stopColor="#DCC08A" />
        </linearGradient>
        <linearGradient id="kh-envelope-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E6D0A0" />
          <stop offset="100%" stopColor="#EFDDB4" />
        </linearGradient>
        <linearGradient id="kh-envelope-bottom" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#E9D4A6" />
          <stop offset="100%" stopColor="#F6EACB" />
        </linearGradient>
        <radialGradient id="kh-wax" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#C77F76" />
          <stop offset="45%" stopColor="#9E4E48" />
          <stop offset="100%" stopColor="#6B2D2A" />
        </radialGradient>
        <radialGradient id="kh-wax-inner" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#A9574F" />
          <stop offset="100%" stopColor="#7E3A35" />
        </radialGradient>
        <linearGradient id="kh-petal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F6DCD6" />
          <stop offset="100%" stopColor="#D9A6A0" />
        </linearGradient>
        {/* Row of kbach flames (ក្បាច់ភ្ញីទេស) on a fine baseline */}
        <pattern id="kh-band" width="36" height="24" patternUnits="userSpaceOnUse">
          <path d="M18 2 C23 7 24 13 18 20 C12 13 13 7 18 2Z" fill="url(#kh-gold)" />
          <path d="M18 20 C23 20 27 18 30 14 C26 15 22 16.5 18 20Z" fill="#C6A15B" opacity="0.7" />
          <path d="M18 20 C13 20 9 18 6 14 C10 15 14 16.5 18 20Z" fill="#C6A15B" opacity="0.7" />
          <circle cx="18" cy="12" r="1.3" fill="#FFFDF5" />
          <path d="M0 9.5 L2.5 12 L0 14.5 M36 9.5 L33.5 12 L36 14.5" fill="#B8924C" />
          <path d="M0 22.5 H36" stroke="#C6A15B" strokeOpacity="0.6" strokeWidth="0.7" />
        </pattern>
      </defs>
    </svg>
  );
}
