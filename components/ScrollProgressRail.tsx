"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";

type ScrollProgressRailProps = {
  steps: string[];
  ariaLabel?: string;
};

export function ScrollProgressRail({ steps, ariaLabel = "Section progress" }: ScrollProgressRailProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 78%", "end 38%"],
  });

  return (
    <div ref={ref} className="scroll-progress-rail" aria-label={ariaLabel}>
      <div className="scroll-progress-rail__line" aria-hidden="true">
        <motion.span style={reduceMotion ? { scaleX: 1 } : { scaleX: scrollYProgress }} />
      </div>
      <div className="scroll-progress-rail__steps">
        {steps.map((step, index) => (
          <div className="scroll-progress-rail__step" key={step}>
            <i aria-hidden="true">{String(index + 1).padStart(2, "0")}</i>
            <span>{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
