"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MailOpen } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";
import { useGuestName } from "@/lib/hooks";
import { EASE_ELEGANT, EASE_SOFT } from "@/lib/motion";
import { GoldButton } from "@/components/ui/GoldButton";
import { GoldParticles } from "@/components/ui/GoldParticles";
import { Lotus, LotusMandala, OrnamentDivider, OrnateFrame } from "@/components/ui/KhmerOrnament";
import { InvitationCard } from "./InvitationCard";
import { WaxSeal } from "./WaxSeal";

type Phase = "intro" | "idle" | "seal" | "flap" | "rise" | "card";
const ORDER: Phase[] = ["intro", "idle", "seal", "flap", "rise", "card"];
const reached = (phase: Phase, target: Phase) => ORDER.indexOf(phase) >= ORDER.indexOf(target);

/** Timeline (ms after the guest taps "open"). */
const TIMELINE = { flap: 550, flapBehind: 1020, rise: 1500, card: 2750 };

interface OpeningEnvelopeProps {
  onComplete: () => void;
}

export function OpeningEnvelope({ onComplete }: OpeningEnvelopeProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const guestName = useGuestName();
  const [phase, setPhase] = useState<Phase>("intro");
  const [flapBehind, setFlapBehind] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const { opening, couple } = wedding;

  // Entrance choreography finishes → the guest can open the envelope.
  useEffect(() => {
    const t = setTimeout(() => setPhase((p) => (p === "intro" ? "idle" : p)), reduceMotion ? 300 : 2600);
    return () => clearTimeout(t);
  }, [reduceMotion]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const open = () => {
    if (reached(phase, "seal")) return;
    if (reduceMotion) {
      setPhase("card");
      return;
    }
    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));
    setPhase("seal");
    at(TIMELINE.flap, () => setPhase("flap"));
    at(TIMELINE.flapBehind, () => setFlapBehind(true));
    at(TIMELINE.rise, () => setPhase("rise"));
    at(TIMELINE.card, () => setPhase("card"));
  };

  const d = (seconds: number) => (reduceMotion ? 0 : seconds);

  return (
    <motion.div
      data-envelope
      role="dialog"
      aria-modal="true"
      aria-label={opening.greeting}
      className="paper fixed inset-0 z-100 flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 1.1, ease: EASE_SOFT } }}
      transition={{ duration: 0.9 }}
    >
      {/* Ambient layers */}
      <div aria-hidden="true" className="silk pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(198_161_91/0.16)_100%)]"
      />
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: d(0.25), ease: EASE_ELEGANT }}
      >
        <OrnateFrame cornerClassName="w-20 sm:w-28 md:w-32" />
      </motion.div>
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: d(0.6) }}
      >
        <GoldParticles count={34} seed={3} />
      </motion.div>

      {/* Faint mandala behind the envelope */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 w-[min(130vw,820px)] -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: phase === "card" ? 0.06 : 0.13, scale: 1 }}
        transition={{ duration: 2.4, delay: d(1.2), ease: EASE_ELEGANT }}
      >
        <LotusMandala className="slow-spin w-full" />
      </motion.div>

      <AnimatePresence>
        {phase !== "card" && (
          <motion.div
            key="stage"
            className="relative z-10 flex w-full flex-col items-center px-6"
            exit={{ opacity: 0, y: 70, scale: 0.94, transition: { duration: 0.9, ease: EASE_SOFT } }}
          >
            {/* Greeting */}
            <motion.div
              className="mb-6 flex flex-col items-center text-center sm:mb-8"
              initial={{ opacity: 0, y: -12 }}
              animate={reached(phase, "flap") ? { opacity: 0, y: -16 } : { opacity: 1, y: 0 }}
              transition={{ duration: reached(phase, "flap") ? 0.5 : 1.2, delay: reached(phase, "flap") ? 0 : d(1.1), ease: EASE_ELEGANT }}
            >
              <p className="text-gold shimmer font-moul text-xl sm:text-2xl">{opening.greeting}</p>
              <OrnamentDivider className="w-44 sm:w-52" />
              <p className="font-script mt-1 text-2xl text-gold-dark sm:text-3xl">{couple.displayNameLatin}</p>
            </motion.div>

            {/* Envelope entrance */}
            <motion.div
              style={{ perspective: 1400 }}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 160, rotateX: 28, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: d(1.6) || 0.5, delay: d(0.85), ease: EASE_ELEGANT }}
            >
              {/* Gentle idle float */}
              <motion.div
                animate={phase === "idle" && !reduceMotion ? { y: [0, -7, 0] } : { y: 0 }}
                transition={phase === "idle" ? { duration: 4.5, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
              >
                <Envelope
                  phase={phase}
                  flapBehind={flapBehind}
                  guest={guestName ?? opening.defaultGuest}
                  guestPrefix={opening.guestPrefix}
                  coupleName={couple.displayName}
                  onOpen={open}
                  openLabel={opening.openButton}
                  delay={d}
                />
              </motion.div>
            </motion.div>

            {/* Call to action */}
            <div className="mt-8 flex h-14 items-center justify-center sm:mt-10">
              <AnimatePresence>
                {phase === "idle" && (
                  <motion.div
                    key="cta"
                    className="relative"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8, transition: { duration: 0.35 } }}
                    transition={{ duration: 0.9, ease: EASE_ELEGANT }}
                  >
                    <span aria-hidden="true" className="pulse-ring absolute inset-0 rounded-full ring-2 ring-gold/60" />
                    <GoldButton onClick={open} icon={<MailOpen className="size-4.5" aria-hidden="true" />}>
                      {opening.openButton}
                    </GoldButton>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === "card" && <InvitationCard key="card" onEnter={onComplete} reduceMotion={reduceMotion} />}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────── */

interface EnvelopeProps {
  phase: Phase;
  flapBehind: boolean;
  guest: string;
  guestPrefix: string;
  coupleName: string;
  openLabel: string;
  onOpen: () => void;
  delay: (s: number) => number;
}

/**
 * Layered 3D envelope:
 *   back panel → letter → front pocket → top flap → wax seal
 * The flap rotates 180° on the X axis; halfway through, it drops behind
 * the letter so the letter can slide up and out.
 */
function Envelope({ phase, flapBehind, guest, guestPrefix, coupleName, openLabel, onOpen, delay }: EnvelopeProps) {
  const opened = reached(phase, "flap");
  const rising = reached(phase, "rise");

  return (
    <div className="relative isolate aspect-3/2 w-[min(84vw,440px,72svh)]">
      {/* Back panel */}
      <div className="absolute inset-0 rounded-md bg-[linear-gradient(160deg,#d9bd86,#c4a062)] shadow-[0_34px_60px_-24px_rgb(73_59_44/0.6),inset_0_0_0_1px_rgb(154_119_58/0.35)]" />
      <div className="absolute inset-[3%] rounded-sm bg-[repeating-linear-gradient(45deg,rgb(255_253_245/0.06)_0_6px,transparent_6px_12px)]" />

      {/* Letter inside */}
      <motion.div
        className="paper absolute inset-x-[5%] top-[5%] z-2 flex h-[90%] flex-col items-center justify-start rounded-[3px] pt-[6%] shadow-[0_-6px_20px_-10px_rgb(73_59_44/0.35)]"
        animate={rising ? { y: "-58%" } : { y: 0 }}
        transition={{ duration: 1.25, ease: EASE_ELEGANT }}
      >
        <div className="absolute inset-[5%] border border-gold/40" />
        <Lotus className="h-[18%] w-auto" />
        <p className="text-gold font-moul mt-[2%] text-[clamp(0.85rem,3.6vw,1.2rem)]">{coupleName}</p>
        <OrnamentDivider className="w-[46%]" />
      </motion.div>

      {/* Front pocket (side + bottom flaps) */}
      <svg
        viewBox="0 0 300 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-3 h-full w-full drop-shadow-[0_-2px_3px_rgb(73_59_44/0.12)]"
        aria-hidden="true"
      >
        <path d="M0 4 Q0 0 4 0 L152 114 L4 200 Q0 200 0 196Z" fill="url(#kh-envelope-side)" />
        <path d="M300 4 Q300 0 296 0 L148 114 L296 200 Q300 200 300 196Z" fill="url(#kh-envelope-side)" />
        <path d="M0 196 L150 98 L300 196 Q300 200 296 200 L4 200 Q0 200 0 196Z" fill="url(#kh-envelope-bottom)" />
        <g fill="none" stroke="#9A773A" strokeOpacity="0.35" strokeWidth="0.8">
          <path d="M2 198 L150 99 L298 198" />
        </g>
        <g fill="none" stroke="url(#kh-gold-h)" strokeWidth="0.9">
          <path d="M60 188 H240" />
        </g>
      </svg>

      {/* Guest name on the pocket */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-[6%] z-4 flex flex-col items-center text-center"
        animate={{ opacity: opened ? 0 : 1 }}
        transition={{ duration: 0.4 }}
      >
        <span className="text-[clamp(0.6rem,2.4vw,0.75rem)] text-gold-deep/80">{guestPrefix}</span>
        <span className="font-moul max-w-[70%] truncate text-[clamp(0.75rem,3.2vw,0.95rem)] leading-[1.9] text-gold-deep">
          {guest}
        </span>
      </motion.div>

      {/* Top flap */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[60%]"
        style={{
          transformOrigin: "50% 0%",
          transformPerspective: 900,
          zIndex: flapBehind ? 1 : 5,
        }}
        animate={{ rotateX: opened ? 180 : 0 }}
        transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
      >
        <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_3px_4px_rgb(73_59_44/0.22)]" aria-hidden="true">
          <path d="M4 0 H296 Q300 0 297 3 L160 114 Q150 121 140 114 L3 3 Q0 0 4 0Z" fill="url(#kh-envelope)" />
          <path d="M14 4 L150 110 L286 4" fill="none" stroke="url(#kh-gold)" strokeWidth="1" opacity="0.8" />
          <path d="M26 4 L150 101 L274 4" fill="none" stroke="#C6A15B" strokeWidth="0.5" opacity="0.5" />
        </svg>
      </motion.div>

      {/* Wax seal (also a button) */}
      <motion.button
        type="button"
        onClick={onOpen}
        aria-label={openLabel}
        disabled={reached(phase, "seal")}
        className="absolute left-1/2 top-[57%] z-6 aspect-square w-[23%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full disabled:cursor-default"
        initial={{ opacity: 0, scale: 0.4 }}
        animate={
          reached(phase, "seal")
            ? { opacity: 0, scale: 0.2, rotate: -35, transition: { duration: 0.55, ease: EASE_SOFT } }
            : { opacity: 1, scale: 1, rotate: 0 }
        }
        transition={{ duration: 0.9, delay: delay(1.9), ease: EASE_ELEGANT }}
        whileHover={phase === "idle" ? { scale: 1.06 } : undefined}
        whileTap={phase === "idle" ? { scale: 0.95 } : undefined}
      >
        <WaxSeal className={phase === "idle" ? "seal-glow h-full w-full" : "h-full w-full"} />
      </motion.button>
    </div>
  );
}
