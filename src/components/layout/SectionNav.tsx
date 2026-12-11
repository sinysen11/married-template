"use client";

import { motion } from "motion/react";
import { CalendarHeart, House, Images, MapPin, MessageCircleHeart, ScrollText, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";
import { EASE_ELEGANT } from "@/lib/motion";
import { cn } from "@/lib/utils";

export const SECTION_IDS = {
  home: "home",
  date: "date",
  schedule: "schedule",
  venue: "venue",
  gallery: "gallery",
  wishes: "wishes",
} as const;

type SectionKey = keyof typeof SECTION_IDS;

const ITEMS: { key: SectionKey; icon: LucideIcon }[] = [
  { key: "home", icon: House },
  { key: "date", icon: CalendarHeart },
  { key: "schedule", icon: ScrollText },
  { key: "venue", icon: MapPin },
  { key: "gallery", icon: Images },
  { key: "wishes", icon: MessageCircleHeart },
];

/** Floating pill navigation shown after the envelope is opened. */
export function SectionNav() {
  const [active, setActive] = useState<SectionKey>("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id as SectionKey);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0, 0.25, 0.5] },
    );
    ITEMS.forEach(({ key }) => {
      const el = document.getElementById(SECTION_IDS[key]);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-3"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.9, delay: 1.4, ease: EASE_ELEGANT }}
    >
      <ul className="flex items-center gap-0.5 rounded-full border border-gold/40 bg-ivory/85 p-1.5 shadow-card backdrop-blur-md">
        {ITEMS.map(({ key, icon: Icon }) => {
          const isActive = active === key;
          return (
            <li key={key}>
              <a
                href={`#${SECTION_IDS[key]}`}
                aria-label={wedding.nav[key]}
                aria-current={isActive ? "true" : undefined}
                title={wedding.nav[key]}
                className={cn(
                  "relative flex size-11 items-center justify-center rounded-full transition-colors duration-300",
                  isActive ? "text-ivory" : "text-gold-dark hover:text-gold-deep",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#b08b47,#d9bd7f,#a37f3e)] shadow-gold"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                )}
                <Icon className="relative size-4.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}
