"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { RevealText } from "./RevealText";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  align?: "left" | "right";
}

const SectionHeading = ({ index, label, title, align = "left" }: SectionHeadingProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();

  return (
    <div ref={ref} className={`section-heading ${align === "right" ? "is-right" : ""}`}>
      <div className="section-heading-meta">
        <span className="section-index">{index}</span>
        <motion.span
          className="section-rule"
          initial={reduceMotion ? false : { scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : undefined}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
        <span className="section-label">{label}</span>
      </div>
      <RevealText text={title} className="section-title-big" delay={0.1} />
    </div>
  );
};

export default SectionHeading;
