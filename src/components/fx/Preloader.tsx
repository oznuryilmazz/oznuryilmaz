"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useIntro } from "./IntroProvider";

const SESSION_KEY = "intro-seen";
const DURATION = 1400;

const Preloader = () => {
  const { finishIntro } = useIntro();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {}

    if (seen || reduceMotion) {
      setVisible(false);
      finishIntro();
      return;
    }

    document.documentElement.classList.add("is-loading");
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / DURATION, 1);
      // easeOutCubic so the counter slows down near 100
      setCount(Math.round((1 - Math.pow(1 - progress, 3)) * 100));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        try {
          window.sessionStorage.setItem(SESSION_KEY, "1");
        } catch {}
        setTimeout(() => setVisible(false), 250);
      }
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.classList.remove("is-loading");
        finishIntro();
      }}
    >
      {visible && (
        <motion.div
          className="preloader"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="preloader-inner">
            <div className="preloader-name" aria-hidden>
              {"Öznur Yılmaz".split("").map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.05 + i * 0.035, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {char === " " ? " " : char}
                </motion.span>
              ))}
            </div>
            <div className="preloader-bar">
              <motion.span style={{ scaleX: count / 100 }} />
            </div>
            <div className="preloader-meta">
              <span>Loading portfolio</span>
              <span className="preloader-count">{String(count).padStart(3, "0")}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
