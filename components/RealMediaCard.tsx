"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { RealMediaItem } from "@/data/realMedia";

type RealMediaCardProps = {
  item: RealMediaItem;
  className?: string;
  priority?: boolean;
  sizes?: string;
  showCaption?: boolean;
  reveal?: boolean;
  revealDelay?: number;
};

export function RealMediaCard({ item, className = "", priority = false, sizes = "(max-width: 800px) 100vw, 50vw", showCaption = false, reveal = false, revealDelay = 0 }: RealMediaCardProps) {
  const reduceMotion = useReducedMotion();
  const animateReveal = reveal && !reduceMotion;

  return (
    <motion.figure
      className={`real-media-card real-media-card--motion ${className}`.trim()}
      initial={animateReveal ? { opacity: 0.4, clipPath: "inset(0 0 24% 0 round 24px)" } : false}
      whileInView={{ opacity: 1, clipPath: "inset(0 0 0% 0 round 24px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: animateReveal ? 0.72 : 0, delay: animateReveal ? revealDelay / 1000 : 0, ease: [0.18, 0.78, 0.22, 1] }}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        priority={priority}
        sizes={sizes}
        style={{ objectPosition: item.objectPosition ?? "center" }}
      />
      <div className="real-media-card__wash" aria-hidden="true" />
      {showCaption && (item.label || item.caption) ? (
        <figcaption>
          {item.label ? <span>{item.label}</span> : null}
          {item.caption ? <strong>{item.caption}</strong> : null}
        </figcaption>
      ) : null}
    </motion.figure>
  );
}
