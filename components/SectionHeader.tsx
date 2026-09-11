"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export function SectionHeader({ eyebrow, title, text, align = "left", action }: { eyebrow: string; title: ReactNode; text?: string; align?: "left" | "center"; action?: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const viewport = { once: true, amount: 0.42 } as const;

  return (
    <div className={`section-header section-header--${align} section-header--motion`}>
      <div>
        <motion.span
          className="eyebrow section-header__eyebrow-motion"
          initial={reduceMotion ? false : { opacity: 0, y: 9 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.2, 0.72, 0.2, 1] }}
        >
          {eyebrow}
        </motion.span>
        <div className="section-header__title-mask">
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: "62%" }}
            whileInView={{ opacity: 1, y: "0%" }}
            viewport={viewport}
            transition={{ duration: reduceMotion ? 0 : 0.68, delay: reduceMotion ? 0 : 0.06, ease: [0.18, 0.82, 0.24, 1] }}
          >
            {title}
          </motion.h2>
        </div>
        {text ? (
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.16, ease: [0.2, 0.72, 0.2, 1] }}
          >
            {text}
          </motion.p>
        ) : null}
      </div>
      {action ? (
        <motion.div
          className="section-header__action"
          initial={reduceMotion ? false : { opacity: 0, x: 10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewport}
          transition={{ duration: reduceMotion ? 0 : 0.46, delay: reduceMotion ? 0 : 0.18 }}
        >
          {action}
        </motion.div>
      ) : null}
    </div>
  );
}
