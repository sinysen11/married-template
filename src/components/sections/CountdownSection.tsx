"use client";

import { motion } from "motion/react";
import { CalendarPlus, Clock } from "lucide-react";
import { wedding } from "@/config/wedding";
import { fadeUp, scaleIn } from "@/lib/motion";
import { buildGoogleCalendarUrl } from "@/lib/utils";
import { SECTION_IDS } from "@/components/layout/SectionNav";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { GoldButton } from "@/components/ui/GoldButton";
import { OrnateFrame } from "@/components/ui/KhmerOrnament";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

function dateParts(iso: string, timeZone: string) {
  const date = new Date(iso);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-US", { timeZone, ...options }).format(date);
  return {
    weekday: part({ weekday: "long" }),
    day: part({ day: "numeric" }),
    month: part({ month: "long" }),
    year: part({ year: "numeric" }),
  };
}

export function CountdownSection() {
  const { date, couple, venue } = wedding;
  const parts = dateParts(date.iso, date.timeZone);
  const calendarUrl = buildGoogleCalendarUrl({
    title: `${couple.displayNameLatin} — Wedding`,
    startIso: date.iso,
    durationHours: date.durationHours,
    location: `${venue.type} ${venue.name}, ${venue.address}`,
    details: `${wedding.hero.title} · ${couple.displayName}`,
  });

  return (
    <section id={SECTION_IDS.date} className="relative px-5 py-20 sm:py-28">
      <SectionTitle title={date.title} subtitle={date.subtitle} />

      <Reveal variants={scaleIn} className="mx-auto mt-12 max-w-3xl">
        <div className="paper silk relative overflow-hidden rounded-sm px-4 py-12 text-center shadow-card sm:px-14 sm:py-16">
          <OrnateFrame inset="inset-3" cornerClassName="w-14 sm:w-20" />

          {/* Editorial date lockup */}
          <div className="relative mx-auto grid max-w-md grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-6">
            <span className="border-y border-gold/50 py-2 font-serif text-[0.72rem] uppercase leading-snug tracking-[0.14em] text-cocoa-soft sm:text-base sm:tracking-[0.25em]">
              {parts.weekday}
            </span>
            <span className="text-gold font-serif text-6xl font-medium leading-none sm:text-8xl">{parts.day}</span>
            <span className="flex flex-col border-y border-gold/50 py-2 font-serif text-[0.72rem] uppercase leading-snug tracking-[0.14em] text-cocoa-soft sm:text-base sm:tracking-[0.25em]">
              <span>{parts.month}</span>
              <span>{parts.year}</span>
            </span>
          </div>

          <p className="relative mt-6 font-serif text-lg italic text-gold-deep sm:text-xl">{date.displayGregorian}</p>
          <p className="relative mx-auto mt-3 max-w-lg text-balance text-[0.95rem] leading-[2.1] text-cocoa sm:text-lg">
            {date.displayKhmer}
          </p>
          <p className="relative mt-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ivory/70 px-5 py-1.5 font-serif text-lg text-cocoa">
            <Clock className="size-4 text-gold-dark" aria-hidden="true" />
            {date.displayTime}
          </p>

          <motion.div
            className="relative mt-10 flex justify-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
          >
            <CountdownTimer
              targetIso={date.iso}
              labels={date.countdownLabels}
              khmerNumerals={date.khmerNumerals}
              arrivedMessage={date.arrivedMessage}
            />
          </motion.div>

          <div className="relative mt-10 flex justify-center">
            <GoldButton href={calendarUrl} variant="outline" icon={<CalendarPlus className="size-4.5" aria-hidden="true" />}>
              {date.addToCalendarLabel}
            </GoldButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
