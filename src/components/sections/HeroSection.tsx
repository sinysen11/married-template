"use client";

import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";
import { wedding } from "@/config/wedding";
import { EASE_ELEGANT } from "@/lib/motion";
import type { Person } from "@/types/wedding";
import { useInvitationOpened } from "@/components/layout/WeddingExperience";
import { SECTION_IDS } from "@/components/layout/SectionNav";
import { FloatingPetals } from "@/components/ui/FloatingPetals";
import { GoldParticles } from "@/components/ui/GoldParticles";
import { KbachBand, Lotus, LotusMandala, OrnamentDivider } from "@/components/ui/KhmerOrnament";
import { Photo } from "@/components/ui/Photo";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.5 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.3, ease: EASE_ELEGANT } },
};

const ARCH = "M0 1 V0.36 C0 0.16 0.3 0.064 0.5 0 C0.7 0.064 1 0.16 1 0.36 V1Z";

export function HeroSection() {
  const opened = useInvitationOpened();
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mandalaY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 160]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 60]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  const { hero, couple } = wedding;
  const [first, second] = couple.order.map((key) => couple[key]);

  return (
    <section id={SECTION_IDS.home} ref={ref} className="relative overflow-hidden pb-24 pt-14 sm:pt-20">
      {/* Background */}
      <motion.div aria-hidden="true" style={{ opacity: glowOpacity }} className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[38%] h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(255_253_245)_0%,rgb(243_231_201/0.6)_40%,transparent_70%)]" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        style={{ y: mandalaY }}
        className="pointer-events-none absolute left-1/2 top-[30%] w-[min(150vw,1000px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.12]"
      >
        <LotusMandala className="slow-spin w-full" />
      </motion.div>
      <FloatingPetals count={14} />
      <GoldParticles count={18} seed={11} />
      <KbachBand className="absolute inset-x-0 top-0 h-6 opacity-60" />

      <motion.div
        className="relative mx-auto flex max-w-6xl flex-col items-center px-5 text-center"
        variants={container}
        initial="hidden"
        animate={opened ? "show" : "hidden"}
      >
        <motion.div variants={rise}>
          <Lotus className="h-10 w-14 sm:h-12 sm:w-16" />
        </motion.div>
        <motion.h1 variants={rise} className="text-gold shimmer font-moul mt-2 text-[1.85rem] leading-[1.9] sm:text-5xl md:text-6xl">
          {hero.title}
        </motion.h1>
        <motion.div variants={rise} className="mt-1 w-64 sm:w-80">
          <OrnamentDivider className="w-full" />
        </motion.div>
        <motion.p
          variants={rise}
          className="mt-5 max-w-2xl whitespace-pre-line text-[0.95rem] leading-[2.1] text-cocoa sm:text-lg"
        >
          {hero.invitation}
        </motion.p>

        {/* Couple: names flank the portrait on desktop; below it on mobile */}
        <div className="mt-12 grid w-full max-w-4xl grid-cols-2 items-center gap-x-4 gap-y-10 md:mt-16 md:grid-cols-[1fr_auto_1fr] md:gap-x-12">
          <motion.div variants={rise} className="md:pt-24">
            <PersonBlock person={first} />
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.94, y: 30 },
              show: { opacity: 1, scale: 1, y: 0, transition: { duration: 1.6, ease: EASE_ELEGANT } },
            }}
            className="order-first col-span-2 justify-self-center pt-9 pb-8 md:order-none md:col-span-1"
          >
            <motion.div style={{ y: photoY }}>
              <ArchPortrait />
            </motion.div>
          </motion.div>

          <motion.div variants={rise} className="md:pt-24">
            <PersonBlock person={second} />
          </motion.div>
        </div>

        <motion.a
          variants={rise}
          href={`#${SECTION_IDS.date}`}
          aria-label={wedding.nav.date}
          className="mt-14 flex flex-col items-center text-gold-dark"
        >
          <span className="font-serif text-xs uppercase tracking-[0.4em]">Scroll</span>
          <motion.span
            animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="size-5" aria-hidden="true" />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
}

function PersonBlock({ person }: { person: Person }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-sm text-cocoa-soft sm:text-base">{person.label}</span>
      <span className="text-gold font-moul text-[2rem] leading-[1.9] sm:text-5xl">{person.name}</span>
      <span className="font-script -mt-1 text-2xl text-gold-dark sm:text-3xl">{person.nameLatin}</span>
      {person.parents && person.parents.length > 0 && (
        <>
          <OrnamentDivider className="my-2 w-28 opacity-80" />
          <ul className="space-y-0.5 text-[0.8rem] leading-relaxed text-cocoa-soft sm:text-sm">
            {person.parents.map((parent) => (
              <li key={parent.name}>{parent.name}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function ArchPortrait() {
  return (
    <div className="relative aspect-4/5 w-[min(74vw,330px)]">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id="hero-arch" clipPathUnits="objectBoundingBox">
          <path d={ARCH} />
        </clipPath>
      </svg>
      {/* Outer gold frame */}
      <svg viewBox="0 0 100 125" preserveAspectRatio="none" className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)]" aria-hidden="true">
        <path d="M0.5 124.5 V45 C0.5 20 30 8 50 0.6 C70 8 99.5 20 99.5 45 V124.5Z" fill="none" stroke="url(#kh-gold)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
        <path d="M3.5 121.5 V46 C3.5 23 31 11.5 50 4.4 C69 11.5 96.5 23 96.5 46 V121.5Z" fill="none" stroke="#C6A15B" strokeOpacity="0.55" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute inset-0 overflow-hidden shadow-card" style={{ clipPath: "url(#hero-arch)" }}>
        <Photo photo={wedding.hero.couplePhoto} fill preload sizes="(min-width: 768px) 330px, 74vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(73_59_44/0.25),transparent_40%)]" />
      </div>
      <Lotus className="absolute -top-9 left-1/2 h-9 w-12 -translate-x-1/2" />
      <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-gold/50 bg-ivory px-4 py-1 shadow-card">
        <span className="font-script text-xl text-gold-deep">{wedding.couple.displayNameLatin}</span>
      </div>
    </div>
  );
}
