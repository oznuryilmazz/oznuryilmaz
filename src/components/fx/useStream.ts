"use client";

import { useEffect, useState } from "react";

/**
 * Reveals `text` a few characters at a time, the way a language model
 * streams tokens. Changing `text` or `key` restarts the stream.
 */
export function useStream(text: string, { run = true, instant = false, speed = 22, id = 0 } = {}) {
  const [count, setCount] = useState(instant ? text.length : 0);

  useEffect(() => {
    if (instant) {
      setCount(text.length);
      return;
    }
    setCount(0);
    if (!run || !text) return;
    let i = 0;
    let timer = 0;
    const step = () => {
      // Tokens are uneven: advance 1–5 characters, landing on word ends when possible.
      const chunk = 1 + Math.floor(Math.random() * 5);
      const nextSpace = text.indexOf(" ", i + chunk);
      i = nextSpace !== -1 && nextSpace - i < chunk + 3 ? nextSpace + 1 : Math.min(text.length, i + chunk);
      setCount(i);
      if (i < text.length) timer = window.setTimeout(step, speed + Math.random() * speed * 1.6);
    };
    timer = window.setTimeout(step, speed * 4);
    return () => window.clearTimeout(timer);
  }, [text, run, instant, speed, id]);

  return { shown: text.slice(0, count), done: count >= text.length };
}
