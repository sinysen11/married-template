"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import {
  Flame,
  Flower2,
  Gem,
  Gift,
  HandHeart,
  MessagesSquare,
  Scissors,
  Sparkles,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { useRef } from "react";
import { wedding } from "@/config/wedding";
import { EASE_ELEGANT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ScheduleIconKey, ScheduleItem } from "@/types/wedding";
import { SECTION_IDS } from "@/components/layout/SectionNav";
import { SectionTitle } from "@/components/ui/SectionTitle";

const ICONS: Record<ScheduleIconKey, LucideIcon> = {
  procession: Gift,
  offering: Flame,
  speech: MessagesSquare,
  blessing: Flower2,
  haircut: Scissors,
  ring: Gem,
  tying: HandHeart,
  reception: UtensilsCrossed,
  sparkle: Sparkles,
};

export function ScheduleSection() {
  const { schedule } = wedding;
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.6 });

  return (
    <section id={SECTION_IDS.schedule} className="relative overflow-hidden px-5 py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgb(239_229_210/0.55)_20%,rgb(239_229_210/0.55)_80%,transparent)]" />
      <SectionTitle title={schedule.title} subtitle={schedule.subtitle} className="relative" />

      <ol ref={listRef} className="relative mx-auto mt-14 max-w-4xl">
        {/* Track + animated gold line */}
        <div aria-hidden="true" className="absolute bottom-0 left-6 top-0 w-px bg-gold/20 md:left-1/2 md:-translate-x-1/2" />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: reduceMotion ? 1 : progress }}
          className="absolute bottom-0 left-6 top-0 w-[2px] origin-top -translate-x-[0.5px] bg-[linear-gradient(180deg,#e8d3a2,#c6a15b_30%,#9a773a_70%,#e8d3a2)] md:left-1/2 md:-translate-x-1/2"
        />
        {schedule.items.map((item, index) => (
          <TimelineItem key={`${item.time}-${item.title}`} item={item} index={index} />
        ))}
      </ol>
    </section>
  );
}

function TimelineItem({ item, index }: { item: ScheduleItem; index: number }) {
  const Icon = ICONS[item.icon] ?? Sparkles;
  const isRight = index % 2 === 1;

  return (
    <li className="relative grid grid-cols-[3rem_1fr] gap-4 pb-8 last:pb-0 md:grid-cols-[1fr_4rem_1fr] md:gap-6 md:pb-12">
      {/* Icon medallion on the line */}
      <motion.div
        className="relative z-10 col-start-1 row-start-1 flex justify-center md:col-start-2"
        initial={{ opacity: 0, scale: 0.4 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.8, ease: EASE_ELEGANT }}
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-[linear-gradient(140deg,#f3e7c9,#c6a15b_55%,#9a773a)] p-[2px] shadow-gold md:size-14">
          <span className="flex h-full w-full items-center justify-center rounded-full bg-ivory text-gold-dark">
            <Icon className="size-5 md:size-6" strokeWidth={1.6} aria-hidden="true" />
          </span>
        </span>
      </motion.div>

      {/* Card */}
      <motion.div
        className={cn(
          "col-start-2 row-start-1",
          isRight ? "md:col-start-3" : "md:col-start-1 md:text-right",
        )}
        initial={{ opacity: 0, x: isRight ? 40 : -40, y: 10 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1, ease: EASE_ELEGANT, delay: 0.1 }}
      >
        <article className="paper group relative rounded-lg border border-gold/30 px-5 py-4 shadow-card transition-shadow duration-500 hover:shadow-[0_18px_40px_-16px_rgb(154_119_58/0.45)] sm:px-6 sm:py-5">
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-6 hidden size-3 rotate-45 border-gold/30 bg-ivory md:block",
              isRight ? "-left-[7px] border-b border-l" : "-right-[7px] border-r border-t",
            )}
          />
          <p className="inline-flex rounded-full bg-gold-pale/70 px-3 py-0.5 text-sm font-bold text-gold-deep">{item.time}</p>
          <h3 className="mt-2 text-lg font-bold leading-[1.9] text-cocoa sm:text-xl">{item.title}</h3>
          {item.description && (
            <p className="mt-1 text-sm leading-[1.95] text-cocoa-soft sm:text-[0.95rem]">{item.description}</p>
          )}
        </article>
      </motion.div>
    </li>
  );
}
