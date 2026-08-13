import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { VIEWPORT_REVEAL } from "../../lib/motion";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: ReactNode;
  /** Use on cream/light backgrounds */
  dark?: boolean;
  centered?: boolean;
}

export function SectionHeader({
  label,
  title,
  description,
  dark = false,
  centered = false,
}: SectionHeaderProps) {
  return (
    <motion.header
      className={centered ? "mb-12 text-center" : "mb-12"}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_REVEAL}
      transition={{ duration: 0.6 }}
    >
      <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold">
        {label}
      </p>
      <h2
        className={`font-display text-3xl leading-tight md:text-5xl ${
          dark ? "text-espresso" : "text-cream"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-xl text-base font-light text-muted ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </motion.header>
  );
}
