"use client";

import { ArrowDown, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

/** Best score per game, kept in this browser only. */
export function useBest(game: string) {
  const key = `best:${game}`;
  const [best, setBest] = useState(0);
  useEffect(() => {
    try {
      setBest(Number(localStorage.getItem(key)) || 0);
    } catch {}
  }, [key]);
  const submit = useCallback(
    (score: number) =>
      setBest((b) => {
        if (score <= b) return b;
        try {
          localStorage.setItem(key, String(score));
        } catch {}
        return score;
      }),
    [key]
  );
  return [best, submit] as const;
}

export function Intro({ children, best, onStart }: { children: React.ReactNode; best: string | null; onStart: () => void }) {
  return (
    <div className="game-card">
      <p className="lead">{children}</p>
      <button type="button" className="button-solid" onClick={onStart}>
        Start
      </button>
      {best && <p>Your best: {best}</p>}
    </div>
  );
}

export function Result({ score, message, best, onAgain }: { score: string; message: string; best: string; onAgain: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);
  return (
    <div className="game-card" role="status">
      <p className="game-score">{score}</p>
      <p className="lead">{message}</p>
      <div className="game-actions">
        <button ref={ref} type="button" className="button-solid" onClick={onAgain}>
          <RotateCcw size={16} />
          Play again
        </button>
        <a href="#contact" className="button-ghost">
          Tell me your score
          <ArrowDown size={16} />
        </a>
      </div>
      <p>Your best: {best}</p>
    </div>
  );
}
