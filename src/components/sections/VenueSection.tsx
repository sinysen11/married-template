"use client";

import { motion } from "motion/react";
import { Building2, Clock, MapPin, Navigation } from "lucide-react";
import { wedding } from "@/config/wedding";
import { EASE_ELEGANT } from "@/lib/motion";
import { SECTION_IDS } from "@/components/layout/SectionNav";
import { GoldButton } from "@/components/ui/GoldButton";
import { Lotus, OrnamentDivider } from "@/components/ui/KhmerOrnament";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function VenueSection() {
  const { venue, date } = wedding;

  return (
    <section id={SECTION_IDS.venue} className="relative px-5 py-20 sm:py-28">
      <SectionTitle title={venue.title} subtitle={venue.subtitle} />

      <div className="mx-auto mt-12 grid max-w-5xl items-stretch gap-6 md:grid-cols-[0.9fr_1.1fr] md:gap-8">
        {/* Venue card */}
        <motion.div
          className="rounded-2xl bg-[linear-gradient(150deg,#ecdcb0,#c6a15b_40%,#f3e7c9_65%,#9a773a)] p-px shadow-card"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: EASE_ELEGANT }}
        >
          <div className="paper relative flex h-full flex-col items-center rounded-[15px] px-6 py-10 text-center sm:px-8">
            <span className="flex size-16 items-center justify-center rounded-full border border-gold/40 bg-gold-pale/50">
              <Building2 className="size-7 text-gold-dark" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <p className="mt-5 text-sm text-cocoa-soft">{venue.type}</p>
            <h3 className="text-gold font-moul text-2xl leading-[1.9] sm:text-[1.7rem]">{venue.name}</h3>
            <OrnamentDivider className="my-2 w-44" />
            <p className="flex items-start gap-2 text-left text-[0.95rem] leading-[2] text-cocoa">
              <MapPin className="mt-1.5 size-4 shrink-0 text-gold-dark" aria-hidden="true" />
              <span>
                <span className="font-bold">{venue.addressLabel}</span> {venue.address}
              </span>
            </p>
            <p className="mt-2 flex items-center gap-2 text-[0.95rem] text-cocoa">
              <Clock className="size-4 text-gold-dark" aria-hidden="true" />
              <span className="font-serif text-lg">{date.displayGregorian} · {date.displayTime}</span>
            </p>
            <div className="mt-auto pt-8">
              <GoldButton href={venue.mapsUrl} icon={<Navigation className="size-4" aria-hidden="true" />}>
                {venue.mapButton}
              </GoldButton>
            </div>
          </div>
        </motion.div>

        {/* Map */}
        <motion.div
          className="relative min-h-[320px] overflow-hidden rounded-2xl border border-gold/40 bg-cream-deep shadow-card sm:min-h-[380px]"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: EASE_ELEGANT, delay: 0.1 }}
        >
          <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-gold-dark/60">
            <Lotus variant="line" className="h-12 w-16" />
            <MapPin className="size-6" aria-hidden="true" />
          </div>
          <iframe
            title={`${venue.type} ${venue.name}`}
            src={venue.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="relative h-full min-h-[320px] w-full border-0 [filter:sepia(0.25)_saturate(0.85)_contrast(0.95)] sm:min-h-[380px]"
            allowFullScreen
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-xl border border-ivory/70" />
        </motion.div>
      </div>
    </section>
  );
}
