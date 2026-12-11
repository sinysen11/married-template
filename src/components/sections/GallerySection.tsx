"use client";

import { motion } from "motion/react";
import { ZoomIn } from "lucide-react";
import { useCallback, useState } from "react";
import { wedding } from "@/config/wedding";
import { EASE_ELEGANT } from "@/lib/motion";
import { SECTION_IDS } from "@/components/layout/SectionNav";
import { Lightbox } from "@/components/ui/Lightbox";
import { Photo } from "@/components/ui/Photo";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function GallerySection() {
  const { photos, title, subtitle } = wedding.gallery;
  const [view, setView] = useState<{ index: number | null; direction: number }>({ index: null, direction: 0 });

  const close = useCallback(() => setView((v) => ({ ...v, index: null })), []);
  const navigate = useCallback(
    (step: 1 | -1) =>
      setView((v) =>
        v.index === null ? v : { index: (v.index + step + photos.length) % photos.length, direction: step },
      ),
    [photos.length],
  );

  return (
    <section id={SECTION_IDS.gallery} className="relative px-4 py-20 sm:px-5 sm:py-28">
      <SectionTitle title={title} subtitle={subtitle} />

      <div className="mx-auto mt-12 max-w-6xl columns-1 gap-3 min-[380px]:columns-2 sm:gap-5 lg:columns-3">
        {photos.map((photo, index) => (
          <motion.button
            key={photo.src}
            type="button"
            onClick={() => setView({ index, direction: 0 })}
            aria-label={photo.alt}
            className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-lg bg-cream-deep shadow-card ring-1 ring-gold/25 sm:mb-5"
            initial={{ opacity: 0, y: 40, clipPath: "inset(12% 0% 12% 0%)" }}
            whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.1, ease: EASE_ELEGANT, delay: (index % 3) * 0.08 }}
          >
            <Photo
              photo={photo}
              sizes="(min-width: 1024px) 380px, (min-width: 380px) 50vw, 100vw"
              className="h-auto w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
            />
            <span className="absolute inset-0 bg-[linear-gradient(to_top,rgb(73_59_44/0.55),transparent_45%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
            <span className="absolute inset-2 rounded-md border border-ivory/0 transition-colors duration-500 group-hover:border-ivory/60" />
            <span className="absolute bottom-3 left-3 right-3 flex translate-y-2 items-center justify-between text-left text-sm text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <span className="truncate">{photo.caption}</span>
              <ZoomIn className="size-4 shrink-0" aria-hidden="true" />
            </span>
          </motion.button>
        ))}
      </div>

      <Lightbox photos={photos} index={view.index} direction={view.direction} onClose={close} onNavigate={navigate} />
    </section>
  );
}
