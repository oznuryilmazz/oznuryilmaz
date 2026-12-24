"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Mood } from "@/data/moods";

type Origin = { x: number; y: number };
type Ctx = { mood: Mood; setMood: (mood: Mood, origin?: Origin) => void };

const MoodContext = createContext<Ctx | null>(null);

const paint = (mood: Mood) => {
  const root = document.documentElement;
  root.dataset.mood = mood.name;
  if (mood.hue !== undefined) root.style.setProperty("--hue", String(mood.hue));
};

export function MoodProvider({ children }: { children: React.ReactNode }) {
  const [mood, setState] = useState<Mood>({ name: "original" });

  // The inline script in layout.tsx has already painted the saved mood.
  useEffect(() => {
    const { mood: name } = document.documentElement.dataset;
    const hue = parseFloat(document.documentElement.style.getPropertyValue("--hue"));
    if (name) setState({ name: name as Mood["name"], hue: Number.isNaN(hue) ? undefined : hue });
  }, []);

  const setMood = useCallback((next: Mood, origin?: Origin) => {
    const apply = () => {
      paint(next);
      window.dispatchEvent(new Event("moodchange"));
    };
    setState(next);
    try {
      localStorage.setItem("mood", JSON.stringify(next));
    } catch {}

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) return apply();

    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? window.innerHeight / 2;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    document
      .startViewTransition(apply)
      .ready.then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 800, easing: "cubic-bezier(0.7, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
        )
      )
      .catch(() => {});
  }, []);

  return <MoodContext.Provider value={{ mood, setMood }}>{children}</MoodContext.Provider>;
}

export function useMood() {
  const ctx = useContext(MoodContext);
  if (!ctx) throw new Error("useMood must be used within a MoodProvider");
  return ctx;
}
