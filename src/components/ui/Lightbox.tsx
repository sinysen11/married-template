"use client";

import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Photo as PhotoType } from "@/types/wedding";
import { useBodyScrollLock } from "@/lib/hooks";
import { EASE_ELEGANT } from "@/lib/motion";
import { toKhmerNumerals } from "@/lib/utils";
import { Photo } from "./Photo";

interface LightboxProps {
  photos: PhotoType[];
  index: number | null;
  direction: number;
  onClose: () => void;
  onNavigate: (step: 1 | -1) => void;
}

const slide = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 80, scale: 0.97 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -80, scale: 0.97 }),
};

export function Lightbox({ photos, index, direction, onClose, onNavigate }: LightboxProps) {
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  useBodyScrollLock(open);

  const handleKey = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate(1);
      if (event.key === "ArrowLeft") onNavigate(-1);
    },
    [onClose, onNavigate],
  );

  useEffect(() => {
    if (!open) return;
    window.addEventListener("keydown", handleKey);
    closeRef.current?.focus();
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, handleKey]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) onNavigate(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) onNavigate(-1);
  };

  if (typeof document === "undefined") return null;

  const photo = open ? photos[index] : null;

  return createPortal(
    <AnimatePresence>
      {photo && index !== null && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={photo.alt}
          className="fixed inset-0 z-90 flex flex-col bg-[rgb(36_29_21/0.92)] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-4 py-3 text-gold-light sm:px-6">
            <span className="font-koulen text-lg">
              {toKhmerNumerals(index + 1)} / {toKhmerNumerals(photos.length)}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="បិទ"
              className="flex size-11 items-center justify-center rounded-full border border-gold/40 text-gold-light transition hover:bg-gold/20"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-2 pb-4 sm:px-20">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.figure
                key={index}
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: EASE_ELEGANT }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={handleDragEnd}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-full cursor-grab flex-col items-center active:cursor-grabbing"
              >
                <div className="rounded-sm bg-[linear-gradient(140deg,#e8d3a2,#9a773a)] p-[3px] shadow-2xl">
                  <Photo
                    photo={photo}
                    sizes="90vw"
                    className="pointer-events-none max-h-[72svh] w-auto max-w-[92vw] select-none object-contain sm:max-w-[80vw]"
                  />
                </div>
                {photo.caption && (
                  <figcaption className="mt-4 text-center text-base text-gold-light">{photo.caption}</figcaption>
                )}
              </motion.figure>
            </AnimatePresence>

            <NavButton side="left" onClick={() => onNavigate(-1)} />
            <NavButton side="right" onClick={() => onNavigate(1)} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <motion.button
      type="button"
      aria-label={side === "left" ? "រូបមុន" : "រូបបន្ទាប់"}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className={`absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-[rgb(36_29_21/0.5)] text-gold-light backdrop-blur sm:size-12 ${
        side === "left" ? "left-2 sm:left-5" : "right-2 sm:right-5"
      }`}
    >
      <Icon className="size-6" aria-hidden="true" />
    </motion.button>
  );
}
