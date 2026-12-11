"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { wedding } from "@/config/wedding";
import { EASE_ELEGANT } from "@/lib/motion";
import { GoldButton } from "@/components/ui/GoldButton";
import { KbachBand, Lotus, OrnamentDivider, OrnateFrame } from "@/components/ui/KhmerOrnament";

interface InvitationCardProps {
  onEnter: () => void;
  reduceMotion?: boolean;
}

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_ELEGANT } },
};

/** The card that emerges from the envelope, shown before entering the site. */
export function InvitationCard({ onEnter, reduceMotion }: InvitationCardProps) {
  const { couple, hero, date, opening } = wedding;
  const people = couple.order.map((key) => couple[key]);

  return (
    <motion.div
      className="absolute inset-0 z-20 flex items-center justify-center overflow-y-auto p-4 py-8"
      style={{ perspective: 1600 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    >
      <motion.article
        aria-label={hero.title}
        className="paper sheen relative my-auto w-[min(92vw,460px)] rounded-[3px] px-7 pt-12 pb-10 text-center shadow-[0_40px_80px_-30px_rgb(73_59_44/0.55),0_0_0_1px_rgb(198_161_91/0.25)] sm:px-10"
        style={{ transformStyle: "preserve-3d", transformOrigin: "50% 100%" }}
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 90, scale: 0.5, rotateX: -55 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        transition={{ duration: reduceMotion ? 0.5 : 1.6, ease: EASE_ELEGANT }}
      >
        <OrnateFrame inset="inset-3" cornerClassName="w-14 sm:w-16" />
        <KbachBand className="absolute inset-x-[4.5rem] top-[1.4rem] h-5 opacity-80" />
        <KbachBand className="absolute inset-x-[4.5rem] bottom-[1.4rem] h-5 rotate-180 opacity-80" />

        <motion.div
          className="relative flex flex-col items-center"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.14, delayChildren: reduceMotion ? 0 : 0.9 } },
          }}
        >
          <motion.div variants={item}>
            <Lotus className="h-9 w-12" />
          </motion.div>
          <motion.h1 variants={item} className="text-gold shimmer font-moul mt-1 text-[1.35rem] sm:text-2xl">
            {hero.title}
          </motion.h1>
          <motion.div variants={item} className="w-48">
            <OrnamentDivider className="w-full" />
          </motion.div>

          <div className="mt-4 grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
            {people.map((person, i) => (
              <div key={person.name} className="contents">
                {i === 1 && (
                  <motion.span variants={item} className="font-script px-1 pt-2 text-5xl text-rose-deep/80">
                    &amp;
                  </motion.span>
                )}
                <motion.div variants={item} className="flex flex-col items-center">
                  <span className="text-xs text-cocoa-soft sm:text-sm">{person.label}</span>
                  <span className="text-gold font-moul text-2xl leading-[2] sm:text-3xl">{person.name}</span>
                  <span className="font-script -mt-1 text-xl text-gold-dark">{person.nameLatin}</span>
                </motion.div>
              </div>
            ))}
          </div>

          <motion.p variants={item} className="mt-2 text-balance text-sm leading-loose text-cocoa sm:text-[0.95rem]">
            {date.displayKhmer}
          </motion.p>
          <motion.p variants={item} className="font-serif text-lg italic text-gold-deep">
            {date.displayGregorian} · {date.displayTime}
          </motion.p>

          <motion.div variants={item} className="mt-6">
            <GoldButton onClick={onEnter} icon={<ArrowRight className="size-4" aria-hidden="true" />}>
              {opening.enterButton}
            </GoldButton>
          </motion.div>
        </motion.div>
      </motion.article>
    </motion.div>
  );
}
