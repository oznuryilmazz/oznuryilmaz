"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Result, useBest } from "./shared";

const WORDS = ["TYPE", "WAVE", "LAYOUT", "KAYAK", "AVATAR"];

type Layout = { size: number; target: number[]; pos: number[]; widths: number[] };

const verdict = (score: number) =>
  score >= 92 ? "Beautifully spaced. Typographers would approve." : score >= 75 ? "Good rhythm, with a few gaps to argue about." : "Kerning is hard. That's why I care about it.";

/** Drag the middle letters until the gaps look even; compared with the font's own spacing. */
export default function KernIt() {
  const [index, setIndex] = useState(0);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [best, submit] = useBest("kern");
  const boxRef = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLSpanElement>(null);
  const word = WORDS[index];

  const deal = useCallback(() => {
    const box = boxRef.current;
    const text = probeRef.current?.firstChild;
    if (!box || !text) return;
    // Read where the browser itself puts each letter, kerning included, at 100px.
    const range = document.createRange();
    const rects = Array.from({ length: text.textContent!.length }, (_, i) => {
      range.setStart(text, i);
      range.setEnd(text, i + 1);
      return range.getBoundingClientRect();
    });
    const origin = rects[0].left;
    const total = rects[rects.length - 1].right - origin;
    const size = Math.min(190, (box.clientWidth / total) * 100);
    const k = size / 100;
    const target = rects.map((r) => (r.left - origin) * k);
    const pos = target.map((t, i) => {
      if (i === 0 || i === target.length - 1) return t;
      const amount = size * (0.09 + Math.random() * 0.1);
      return t + (Math.random() < 0.5 ? -amount : amount);
    });
    setLayout({ size, target, pos, widths: rects.map((r) => r.width * k) });
    setChecked(false);
  }, []);

  useEffect(() => {
    if (index >= WORDS.length) return;
    // Measure only once the headline font is in, or the letters land in the wrong places.
    let gone = false;
    document.fonts.ready.then(() => !gone && deal());
    // The headline font changes with the mood and the box with the window, so deal again.
    let w = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== w) deal();
      w = window.innerWidth;
    };
    window.addEventListener("moodchange", deal);
    window.addEventListener("resize", onResize);
    return () => {
      gone = true;
      window.removeEventListener("moodchange", deal);
      window.removeEventListener("resize", onResize);
    };
  }, [index, deal]);

  const move = (i: number, x: number) =>
    setLayout((l) => {
      if (!l) return l;
      const lo = l.pos[0];
      const hi = l.pos[l.pos.length - 1] + l.widths[l.pos.length - 1] - l.widths[i];
      return { ...l, pos: l.pos.map((p, j) => (j === i ? Math.min(hi, Math.max(lo, x)) : p)) };
    });

  const drag = (i: number) => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (checked || !layout) return;
    const el = e.currentTarget;
    const from = layout.pos[i] - e.clientX;
    el.setPointerCapture(e.pointerId);
    const onMove = (ev: PointerEvent) => move(i, ev.clientX + from);
    const end = () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", end);
      el.removeEventListener("pointercancel", end);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  };

  const check = () => {
    if (!layout) return;
    const inner = layout.pos.slice(1, -1);
    const off = inner.reduce((sum, p, i) => sum + Math.abs(p - layout.target[i + 1]), 0) / inner.length / layout.size;
    // A miss of about a sixth of the letter height scores zero.
    setScores((s) => [...s, Math.round(Math.max(0, 1 - off / 0.16) * 100)]);
    setChecked(true);
  };
  const average = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  const next = () => {
    if (index === WORDS.length - 1) submit(average);
    setLayout(null);
    setIndex(index + 1);
  };
  const start = () => {
    setScores([]);
    setLayout(null);
    setIndex(0);
  };

  if (index >= WORDS.length)
    return <Result score={`${average} / 100`} message={verdict(average)} best={`${best} out of 100`} onAgain={start} />;

  const last = word.length - 1;
  return (
    <div className="game-play">
      <p className="game-hint">Drag the middle letters until the gaps look even.</p>
      <p className="game-hud" aria-live="polite">
        <span>
          Word {index + 1} of {WORDS.length}
        </span>
        <span>{checked ? `${scores[scores.length - 1]} out of 100` : best ? `Your best: ${best}` : ""}</span>
      </p>
      <div className="kern-box" ref={boxRef}>
        <span ref={probeRef} className="kern-probe" aria-hidden>
          {word}
        </span>
        {layout && (
          <div className="kern-word" style={{ fontSize: layout.size, width: layout.target[last] + layout.widths[last] }}>
            {word.split("").map((ch, i) => (
              <button
                key={i}
                type="button"
                disabled={i === 0 || i === last}
                aria-label={`Letter ${ch}, use left and right arrows to move`}
                style={{ transform: `translateX(${layout.pos[i]}px)` }}
                onPointerDown={drag(i)}
                onKeyDown={(e) => {
                  const step = (e.shiftKey ? 8 : 2) * (e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0);
                  if (!step || checked) return;
                  e.preventDefault();
                  move(i, layout.pos[i] + step);
                }}
              >
                {ch}
              </button>
            ))}
            {checked &&
              word.split("").map((ch, i) => (
                <span key={i} className="kern-ghost" aria-hidden style={{ transform: `translateX(${layout.target[i]}px)` }}>
                  {ch}
                </span>
              ))}
          </div>
        )}
      </div>
      <button type="button" className="button-solid game-next" onClick={checked ? next : check}>
        {!checked ? "Check spacing" : index === WORDS.length - 1 ? "See result" : "Next word"}
      </button>
    </div>
  );
}
