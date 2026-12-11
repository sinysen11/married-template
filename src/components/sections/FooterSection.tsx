"use client";

import { motion, type Variants } from "motion/react";
import { Heart, Phone } from "lucide-react";
import { wedding } from "@/config/wedding";
import { EASE_ELEGANT } from "@/lib/motion";
import { FloatingPetals } from "@/components/ui/FloatingPetals";
import { GoldParticles } from "@/components/ui/GoldParticles";
import { KbachBand, Lotus, LotusMandala, OrnamentDivider, OrnateFrame } from "@/components/ui/KhmerOrnament";

const item: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.4, ease: EASE_ELEGANT } },
};

export function FooterSection() {
  const { closing, couple, contacts } = wedding;

  return (
    <footer className="relative overflow-hidden px-5 pb-32 pt-20 sm:pb-36 sm:pt-28">
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgb(239_229_210/0.8)_35%,rgb(232_211_162/0.45))]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-1/3 left-1/2 w-[min(140vw,900px)] -translate-x-1/2 opacity-[0.12]">
        <LotusMandala className="slow-spin w-full" />
      </div>
      <FloatingPetals count={9} seed={44} />
      <GoldParticles count={16} seed={29} />

      <motion.div
        className="relative mx-auto max-w-2xl"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.22 } } }}
      >
        <div className="paper relative px-6 py-14 text-center shadow-card sm:px-12 sm:py-16">
          <OrnateFrame inset="inset-3" cornerClassName="w-16 sm:w-20" />
          <KbachBand className="absolute inset-x-[5.5rem] top-[1.4rem] h-5 opacity-70" />

          <motion.div variants={item} className="flex justify-center">
            <Lotus className="h-12 w-16" />
          </motion.div>
          <motion.p variants={item} className="text-gold font-moul mx-auto mt-3 max-w-md text-balance text-xl leading-[2] sm:text-2xl">
            {closing.thanks}
          </motion.p>
          <motion.div variants={item} className="mx-auto mt-2 w-56">
            <OrnamentDivider className="w-full" />
          </motion.div>
          <motion.p variants={item} className="mt-4 text-base text-cocoa-soft sm:text-lg">
            {closing.regards}
          </motion.p>
          <motion.p variants={item} className="text-gold shimmer font-moul mt-2 text-3xl leading-[2] sm:text-4xl">
            {couple.displayName}
          </motion.p>
          <motion.p variants={item} className="font-script text-3xl text-gold-dark">
            {couple.displayNameLatin}
          </motion.p>

          {contacts.length > 0 && (
            <motion.div variants={item} className="mt-10">
              <p className="text-sm font-bold text-cocoa">{closing.contactTitle}</p>
              <ul className="mt-3 flex flex-col justify-center gap-3 sm:flex-row">
                {contacts.map((contact) => (
                  <li key={contact.phone}>
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/40 bg-ivory/70 px-4 py-2 text-sm text-cocoa transition-colors hover:border-gold hover:bg-gold-pale/50"
                    >
                      <Phone className="size-4 text-gold-dark" aria-hidden="true" />
                      <span>
                        {contact.label} · <span className="font-serif text-base">{contact.phone}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>

        <motion.p variants={item} className="mt-10 flex items-center justify-center gap-2 font-serif text-sm italic text-cocoa-soft">
          Made with <Heart className="size-3.5 fill-rose text-rose" aria-label="love" /> for {couple.displayNameLatin}
        </motion.p>
      </motion.div>
    </footer>
  );
}
