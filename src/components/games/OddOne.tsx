"use client";

import { useEffect, useRef, useState } from "react";
import { Result, useBest } from "./shared";

type Kind = "shade" | "corner" | "tilt" | "size";
type Round = { size: number; odd: number; kind: Kind; delta: number };

const START: Record<Kind, number> = { shade: 22, corner: 34, tilt: 16, size: 20 };
const FLOOR: Record<Kind, number> = { shade: 3, corner: 6, tilt: 2, size: 3 };
const KINDS = Object.keys(START) as Kind[];
const LIVES = 3;

const makeRound = (level: number): Round => {
  const size = Math.min(6, 2 + Math.ceil(level / 3));
  const kind = KINDS[Math.floor(Math.random() * KINDS.length)];
  return {
    size,
    kind,
    odd: Math.floor(Math.random() * size * size),
    delta: Math.max(FLOOR[kind], START[kind] * 0.88 ** (level - 1)),
  };
};

const styleFor = ({ kind, delta }: Round, odd: boolean): React.CSSProperties => {
  const d = odd ? delta : 0;
  return {
    background: `color-mix(in oklab, var(--ink) ${kind === "shade" ? 12 + d : 12}%, var(--bg))`,
    borderRadius: `${kind === "corner" ? 12 + d : 12}%`,
    transform: kind === "tilt" ? `rotate(${d}deg)` : kind === "size" ? `scale(${1 - d / 100})` : undefined,
  };
};

const verdict = (score: number) =>
  score >= 20 ? "That's a designer's eye. We should work together." : score >= 10 ? "Sharp. You'd catch my typos." : "Nice warm-up. It gets easier once you squint.";

export default function OddOne() {
  const [level, setLevel] = useState(1);
  const [lives, setLives] = useState(LIVES);
  const [round, setRound] = useState<Round | null>(null);
  const [misses, setMisses] = useState<number[]>([]);
  const [over, setOver] = useState(false);
  const [best, submit] = useBest("odd");
  const timer = useRef(0);
  useEffect(() => {
    // Dealt after mount, because the server cannot know the random tile.
    setRound(makeRound(1));
    return () => window.clearTimeout(timer.current);
  }, []);

  const go = (n: number) => {
    setLevel(n);
    setMisses([]);
    setRound(makeRound(n));
  };
  const start = () => {
    setLives(LIVES);
    setOver(false);
    go(1);
  };
  const pick = (i: number) => {
    if (!round || lives === 0 || misses.includes(i)) return;
    if (i === round.odd) return go(level + 1);
    setMisses((m) => [...m, i]);
    setLives(lives - 1);
    if (lives === 1) {
      submit(level - 1);
      // Show the answer for a moment before the result.
      timer.current = window.setTimeout(() => setOver(true), 1400);
    }
  };

  if (!round) return <div className="game-play" />;
  if (over) return <Result score={`${level - 1} found`} message={verdict(level - 1)} best={`${best} found`} onAgain={start} />;

  return (
    <div className="game-play">
      <p className="game-hint">One tile is slightly off. Tap it.</p>
      <p className="game-hud" aria-live="polite">
        <span>Round {level}</span>
        <span>{lives === 1 ? "1 life left" : `${lives} lives left`}</span>
      </p>
      <div className="odd-grid" style={{ gridTemplateColumns: `repeat(${round.size}, 1fr)` }}>
        {Array.from({ length: round.size ** 2 }, (_, i) => (
          <button
            key={`${level}-${i}`}
            type="button"
            aria-label={`Tile ${i + 1}`}
            data-miss={misses.includes(i) || undefined}
            data-answer={(lives === 0 && i === round.odd) || undefined}
            onClick={() => pick(i)}
          >
            <span style={styleFor(round, i === round.odd)} />
          </button>
        ))}
      </div>
    </div>
  );
}
