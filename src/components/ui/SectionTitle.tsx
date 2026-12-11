"use client";

import { motion } from "motion/react";
import { EASE_ELEGANT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Lotus, OrnamentDivider } from "./KhmerOrnament";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionTitle({ title, subtitle, className }: SectionTitleProps) {
  return (
    <motion.header
      className={cn("mx-auto flex max-w-2xl flex-col items-center text-center", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, scale: 0.6, y: 10 },
          show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.9, ease: EASE_ELEGANT } },
        }}
      >
        <Lotus className="h-7 w-9 sm:h-8 sm:w-10" />
      </motion.div>
      {subtitle && (
        <motion.p
          className="mt-2 font-serif text-sm uppercase tracking-[0.35em] text-gold-dark sm:text-base"
          variants={{
            hidden: { opacity: 0, letterSpacing: "0.6em" },
            show: { opacity: 1, letterSpacing: "0.35em", transition: { duration: 1.2, ease: EASE_ELEGANT } },
          }}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.h2
        className="text-gold shimmer font-moul mt-1 text-[1.6rem] leading-[1.9] sm:text-4xl"
        variants={{
          hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
          show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.1, ease: EASE_ELEGANT } },
        }}
      >
        {title}
      </motion.h2>
      <motion.div
        className="mt-2 w-56 sm:w-72"
        variants={{
          hidden: { opacity: 0, scaleX: 0.3 },
          show: { opacity: 1, scaleX: 1, transition: { duration: 1.2, ease: EASE_ELEGANT } },
        }}
      >
        <OrnamentDivider className="w-full" />
      </motion.div>
    </motion.header>
  );
}
