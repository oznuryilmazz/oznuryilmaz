"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Fragment, useRef } from "react";

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** When provided, the animation is controlled externally instead of by viewport. */
  play?: boolean;
}

/** Words slide up from behind a mask, one after another. */
export const RevealText = ({ text, className, delay = 0, as = "h2", play }: RevealTextProps) => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduceMotion = useReducedMotion();
  const active = play ?? inView;
  const Tag = motion[as];

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className="reveal-mask" aria-hidden>
            <motion.span
              className="reveal-word"
              initial={reduceMotion ? false : { y: "110%", rotate: 4 }}
              animate={active ? { y: 0, rotate: 0 } : undefined}
              transition={{ duration: 0.9, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
};

/** Each word brightens as the paragraph scrolls through the viewport. */
export const ScrollRevealParagraph = ({ text, className }: { text: string; className?: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        return (
          <ScrollWord key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>
            {word}
          </ScrollWord>
        );
      })}
    </p>
  );
};

const ScrollWord = ({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const highlighted = children.startsWith("*");
  const word = children.replace(/\*/g, "");

  return (
    <motion.span style={{ opacity }} className={highlighted ? "scroll-word is-highlighted" : "scroll-word"}>
      {word}{" "}
    </motion.span>
  );
};
