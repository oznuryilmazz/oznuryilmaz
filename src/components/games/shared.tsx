"use client";

import { ArrowDown, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { fill } from "@/i18n/text";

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

export function Result({ score, message, best, onAgain }: { score: string; message: string; best: string; onAgain: () => void }) {
  const { t } = useLang();
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);
  return (
    <div className="game-card" role="status">
      <p className="game-score">{score}</p>
      <p className="lead">{message}</p>
      <div className="game-actions">
        <button ref={ref} type="button" className="button-solid" onClick={onAgain}>
          <RotateCcw size={16} />
          {t.play.again}
        </button>
        <a href="#contact" className="button-ghost">
          {t.play.tell}
          <ArrowDown size={16} />
        </a>
      </div>
      <p>{fill(t.play.best, { score: best })}</p>
    </div>
  );
}
