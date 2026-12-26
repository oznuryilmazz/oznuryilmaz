"use client";

import { useEffect, useRef, useState } from "react";

/** Every field is this many units tall; its width follows the shape of the box. */
export const FIELD_H = 420;

/** Measures the playing field and notes whether it is on screen. */
export function useField<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const visible = useRef(true);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const size = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      if (h) setWidth(Math.min(620, Math.round((w / h) * FIELD_H)));
    });
    const seen = new IntersectionObserver(([entry]) => {
      visible.current = entry.intersectionRatio >= 0.35;
    }, { threshold: [0, 0.35, 1] });
    size.observe(el);
    seen.observe(el);
    return () => {
      size.disconnect();
      seen.disconnect();
    };
  }, []);
  return { ref, visible, width };
}

/** Calls tick with the seconds since the last frame. Waits while the field is off screen. */
export function useLoop(running: boolean, visible: React.RefObject<boolean>, tick: (dt: number) => void) {
  const latest = useRef(tick);
  useEffect(() => {
    latest.current = tick;
  });
  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let id = requestAnimationFrame(function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible.current) latest.current(dt);
      id = requestAnimationFrame(frame);
    });
    return () => cancelAnimationFrame(id);
  }, [running, visible]);
}
