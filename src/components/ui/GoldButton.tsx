"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BaseProps {
  children: ReactNode;
  className?: string;
  variant?: "solid" | "outline";
  icon?: ReactNode;
}

type GoldButtonProps = BaseProps &
  (
    | { href: string; onClick?: never; type?: never; disabled?: never }
    | { href?: never; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean }
  );

const styles = {
  solid:
    "sheen text-ivory shadow-gold bg-[linear-gradient(120deg,#9a773a_0%,#c6a15b_35%,#e2c78a_55%,#b08b47_80%,#8f6d33_100%)] ring-1 ring-inset ring-gold-light/60",
  outline:
    "text-gold-deep bg-ivory/70 backdrop-blur-sm ring-1 ring-inset ring-gold/70 hover:bg-gold-pale/60",
};

/** Primary call-to-action with gentle hover lift and press feedback. */
export function GoldButton({ children, className, variant = "solid", icon, ...rest }: GoldButtonProps) {
  const classes = cn(
    "relative inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 font-battambang text-[0.95rem] font-bold leading-normal transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60",
    styles[variant],
    className,
  );
  const motionProps = {
    whileHover: { y: -2, scale: 1.02 },
    whileTap: { scale: 0.97 },
    transition: { type: "spring" as const, stiffness: 300, damping: 22 },
  };
  const content = (
    <>
      {icon && <span className="relative z-10 flex">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </>
  );

  if (rest.href) {
    return (
      <motion.a href={rest.href} target="_blank" rel="noopener noreferrer" className={classes} {...motionProps}>
        {content}
      </motion.a>
    );
  }
  return (
    <motion.button
      type={rest.type ?? "button"}
      onClick={rest.onClick}
      disabled={rest.disabled}
      className={classes}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
