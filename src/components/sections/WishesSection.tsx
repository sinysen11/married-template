"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, LoaderCircle, Quote, Send } from "lucide-react";
import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { wedding } from "@/config/wedding";
import { EASE_ELEGANT } from "@/lib/motion";
import { cn, toKhmerNumerals } from "@/lib/utils";
import { WISH_LIMITS, validateWish, wishesRepository, type WishErrors, type WishInput } from "@/lib/wishes";
import type { Wish } from "@/types/wedding";
import { SECTION_IDS } from "@/components/layout/SectionNav";
import { GoldButton } from "@/components/ui/GoldButton";
import { Lotus } from "@/components/ui/KhmerOrnament";
import { SectionTitle } from "@/components/ui/SectionTitle";

type Status = "idle" | "submitting" | "success" | "error";

export function WishesSection() {
  const config = wedding.wishes;
  const formId = useId();
  const [form, setForm] = useState<WishInput>({ name: "", message: "" });
  const [errors, setErrors] = useState<WishErrors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [wishes, setWishes] = useState<Wish[]>(config.samples);

  // Load wishes saved by the repository (localStorage in the demo).
  useEffect(() => {
    let active = true;
    wishesRepository
      .list()
      .then((stored) => {
        if (active && stored.length) setWishes([...stored, ...config.samples]);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [config.samples]);

  const update = (field: keyof WishInput, value: string) => {
    const next = { ...form, [field]: value };
    setForm(next);
    if (touched) setErrors(validateWish(next));
    if (status === "success" || status === "error") setStatus("idle");
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    const found = validateWish(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("submitting");
    try {
      const wish = await wishesRepository.create(form);
      setWishes((list) => [wish, ...list]);
      setForm({ name: "", message: "" });
      setTouched(false);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const nameId = `${formId}-name`;
  const messageId = `${formId}-message`;

  return (
    <section id={SECTION_IDS.wishes} className="relative px-5 py-20 sm:py-28">
      <SectionTitle title={config.title} subtitle={config.subtitle} />

      <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-[1fr_1.1fr]">
        {/* Form */}
        <motion.form
          noValidate
          onSubmit={submit}
          className="paper relative h-fit rounded-2xl border border-gold/35 p-6 shadow-card sm:p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: EASE_ELEGANT }}
        >
          <Lotus variant="line" className="absolute right-5 top-5 h-8 w-10 opacity-60" />

          <Field id={nameId} label={config.nameLabel} error={errors.name}>
            <input
              id={nameId}
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              maxLength={WISH_LIMITS.nameMax + 10}
              placeholder={config.namePlaceholder}
              onChange={(e) => update("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${nameId}-error` : undefined}
              className={inputClass(Boolean(errors.name))}
            />
          </Field>

          <Field id={messageId} label={config.messageLabel} error={errors.message} className="mt-5">
            <textarea
              id={messageId}
              name="message"
              rows={5}
              value={form.message}
              maxLength={WISH_LIMITS.messageMax + 50}
              placeholder={config.messagePlaceholder}
              onChange={(e) => update("message", e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? `${messageId}-error` : undefined}
              className={cn(inputClass(Boolean(errors.message)), "resize-none")}
            />
            <span
              className={cn(
                "absolute bottom-2.5 right-3 text-xs",
                form.message.trim().length > WISH_LIMITS.messageMax ? "text-rose-deep" : "text-cocoa-soft/70",
              )}
            >
              {toKhmerNumerals(form.message.trim().length)}/{toKhmerNumerals(WISH_LIMITS.messageMax)}
            </span>
          </Field>

          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <GoldButton
              type="submit"
              disabled={status === "submitting"}
              className="w-full sm:w-auto"
              icon={
                status === "submitting" ? (
                  <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="size-4" aria-hidden="true" />
                )
              }
            >
              {config.submitButton}
            </GoldButton>
            <div aria-live="polite" className="min-h-6 text-sm">
              <AnimatePresence>
                {status === "success" && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 text-gold-deep"
                  >
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                    {config.successMessage}
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-rose-deep">
                    សូមព្យាយាមម្តងទៀត
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.form>

        {/* Wishes list */}
        <div className="relative">
          <div className="no-scrollbar max-h-[560px] space-y-4 overflow-y-auto pb-6 pr-1 [mask-image:linear-gradient(to_bottom,black_85%,transparent)]">
            {wishes.length === 0 && <p className="text-center text-cocoa-soft">{config.emptyMessage}</p>}
            <AnimatePresence initial={false}>
              {wishes.map((wish, i) => (
                <motion.article
                  key={wish.id}
                  layout
                  initial={{ opacity: 0, y: -20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.7, ease: EASE_ELEGANT }}
                  className="paper relative rounded-xl border border-gold/25 px-5 py-4 shadow-card"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: Math.min(i, 4) * 0.08 }}
                  >
                    <Quote className="absolute right-4 top-4 size-6 text-gold/25" aria-hidden="true" />
                    <p className="pr-6 text-[0.95rem] leading-[2] text-cocoa">{wish.message}</p>
                    <p className="mt-2 flex items-center gap-2 text-sm font-bold text-gold-deep">
                      <span className="h-px w-6 bg-gold/60" aria-hidden="true" />
                      {wish.name}
                    </p>
                  </motion.div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function inputClass(invalid: boolean) {
  return cn(
    "w-full rounded-xl border bg-ivory/80 px-4 py-3 text-base leading-[1.9] text-cocoa placeholder:text-cocoa-soft/50 transition-[border-color,box-shadow] duration-300 focus:outline-none focus:ring-4",
    invalid
      ? "border-rose-deep/70 focus:border-rose-deep focus:ring-rose/25"
      : "border-gold/40 focus:border-gold focus:ring-gold/20",
  );
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-cocoa">
        {label}
      </label>
      <div className="relative">{children}</div>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1 text-sm text-rose-deep"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
