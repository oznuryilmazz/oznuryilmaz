"use client";

import { Bug, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { count } from "@/i18n/text";
import { Result, useBest } from "./shared";

type Cell = { kind: "bug" | "feature"; until: number; hit?: boolean } | null;

const SECONDS = 20;
const EMPTY: Cell[] = Array(9).fill(null);
// One bug waits in the middle; squashing it starts the clock.
const READY: Cell[] = EMPTY.map((_, i) => (i === 4 ? { kind: "bug", until: Infinity } : null));

/** Index into the verdicts, from modest to great. */
const grade = (score: number) => (score >= 22 ? 2 : score >= 12 ? 1 : 0);

export default function BugHunt() {
  const t = useLang().t.play.bugs;
  const [phase, setPhase] = useState<"ready" | "play" | "over">("ready");
  const [cells, setCells] = useState<Cell[]>(READY);
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(SECONDS);
  const [best, submit] = useBest("bugs");
  const live = useRef({ cells: READY, score: 0 });

  useEffect(() => {
    if (phase !== "play") return;
    const begin = performance.now();
    let nextSpawn = begin + 300;
    const id = window.setInterval(() => {
      const now = performance.now();
      const t = (now - begin) / 1000;
      if (t >= SECONDS) {
        window.clearInterval(id);
        submit(live.current.score);
        setPhase("over");
        return;
      }
      setLeft(Math.ceil(SECONDS - t));
      const progress = t / SECONDS;
      let next = live.current.cells;
      if (next.some((c) => c && c.until < now)) next = next.map((c) => (c && c.until < now ? null : c));
      const free = next.flatMap((c, i) => (c ? [] : [i]));
      if (now >= nextSpawn && free.length > 3) {
        const at = free[Math.floor(Math.random() * free.length)];
        next = next.map((c, i) =>
          i === at ? { kind: Math.random() < 0.24 ? "feature" : "bug", until: now + 1250 - progress * 550 } : c
        );
        nextSpawn = now + 720 - progress * 340;
      }
      if (next !== live.current.cells) {
        live.current.cells = next;
        setCells(next);
      }
    }, 50);
    return () => window.clearInterval(id);
  }, [phase, submit]);

  const start = () => {
    live.current = { cells: READY, score: 0 };
    setCells(READY);
    setScore(0);
    setLeft(SECONDS);
    setPhase("ready");
  };

  const hit = (i: number) => {
    const cell = live.current.cells[i];
    if (!cell || cell.hit) return;
    const s = Math.max(0, live.current.score + (cell.kind === "bug" ? 1 : -2));
    const next = live.current.cells.map((c, j) => (j === i ? { ...cell, hit: true, until: performance.now() + 180 } : c));
    live.current = { cells: next, score: s };
    setCells(next);
    setScore(s);
    if (phase === "ready") setPhase("play");
  };

  if (phase === "over")
    return <Result score={count(score, t.unit)} message={t.verdicts[grade(score)]} best={count(best, t.unit)} onAgain={start} />;

  return (
    <div className="game-play">
      <p className="game-hint">{phase === "ready" ? t.ready : t.playing}</p>
      <p className="game-hud">
        <span>{count(score, t.unit)}</span>
        <span>{left} {t.seconds}</span>
      </p>
      <div className="bug-grid">
        {cells.map((c, i) => (
          <button
            key={i}
            type="button"
            aria-label={c ? (c.kind === "bug" ? t.bug : t.feature) : t.empty}
            data-kind={c?.kind}
            data-hit={c?.hit || undefined}
            // pointerdown feels instant; click covers the keyboard (detail is 0 there).
            onPointerDown={() => hit(i)}
            onClick={(e) => e.detail === 0 && hit(i)}
          >
            {c?.kind === "bug" && <Bug aria-hidden />}
            {c?.kind === "feature" && (
              <>
                <Sparkles aria-hidden />
                {t.feature}
              </>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
