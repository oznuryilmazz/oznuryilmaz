"use client";

import { useRef, useState } from "react";
import { FIELD_H, useField, useLoop } from "./field";
import { Result, useBest } from "./shared";

/** x is the distance of the block's centre from the middle of the field. */
type Block = { x: number; w: number; tone: number };
type Scrap = Block & { id: number; y: number; vy: number };
type World = { tower: Block[]; moving: Block | null; t: number; camera: number; scraps: Scrap[]; streak: number; perfect: number; ending: number };

const H = 34;
const BASE_W = 150;
const FLOOR_Y = 396;
const PERFECT = 5;
const TONES = ["var(--laptop)", "var(--shirt)", "var(--a2)", "var(--paper)"];

const fresh = (): World => ({
  tower: [{ x: 0, w: BASE_W, tone: 0 }],
  moving: { x: -118, w: BASE_W, tone: 1 },
  t: 0,
  camera: 0,
  scraps: [],
  streak: 0,
  perfect: 0,
  ending: 0,
});

const layers = (n: number) => `${n} ${n === 1 ? "layer" : "layers"}`;
const verdict = (n: number) =>
  n >= 25 ? "Now that's a full stack." : n >= 10 ? "Solid architecture. It might even scale." : "A bit of a legacy stack. Refactor?";

const Slab = ({ x, y, w, tone }: { x: number; y: number; w: number; tone: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 + 1.5} width={Math.max(1, w - 3)} height={H} rx={Math.min(7, w / 4)} fill={TONES[tone % TONES.length]} stroke="var(--outline)" strokeWidth="3" />
    {w > 58 && (
      <g fill="var(--outline)">
        <circle cx={-w / 2 + 15} cy={H / 2} r="3" />
        <circle cx={-w / 2 + 25} cy={H / 2} r="3" />
        <circle cx={-w / 2 + 35} cy={H / 2} r="3" />
      </g>
    )}
  </g>
);

export default function FullStack() {
  const { ref, visible, width } = useField<HTMLButtonElement>();
  const [over, setOver] = useState(false);
  const world = useRef<World>(fresh());
  const [view, setView] = useState<World>(world.current);
  const [best, submit] = useBest("stack");
  const score = view.tower.length - 1;

  useLoop(!over && width > 0, visible, (dt) => {
    const w = world.current;
    const level = w.tower.length;
    if (w.moving) {
      w.t += dt * Math.min(3.6, 1.5 + level * 0.07);
      // Starts at one side and swings across; it never leaves a narrow phone field entirely.
      w.moving.x = -Math.cos(w.t) * Math.min(165, width / 2 - 20);
    }
    w.camera += (Math.max(0, level - 6) * H - w.camera) * Math.min(1, dt * 7);
    w.scraps = w.scraps.filter((s) => {
      s.vy += 1100 * dt;
      s.y += s.vy * dt;
      return s.y < FIELD_H + 60;
    });
    w.perfect = Math.max(0, w.perfect - dt);
    if (w.ending && (w.ending -= dt) <= 0) {
      submit(level - 1);
      setOver(true);
    }
    setView({ ...w });
  });

  const drop = () => {
    const w = world.current;
    const m = w.moving;
    if (!m) return;
    const top = w.tower[w.tower.length - 1];
    const y = FLOOR_Y - (w.tower.length + 1) * H + w.camera;
    const off = m.x - top.x;
    const overlap = (m.w + top.w) / 2 - Math.abs(off);
    const scrap = (b: Block) => w.scraps.push({ ...b, id: w.tower.length, y, vy: 0 });

    if (overlap <= 4) {
      scrap(m);
      w.moving = null;
      w.ending = 0.8;
      return;
    }
    let next: Block;
    if (Math.abs(off) <= PERFECT) {
      w.streak++;
      w.perfect = 0.7;
      // Three clean drops in a row win back some width.
      next = { x: top.x, w: w.streak % 3 === 0 ? Math.min(BASE_W, top.w + 16) : top.w, tone: m.tone };
    } else {
      w.streak = 0;
      const side = Math.sign(off);
      next = { x: top.x + off / 2, w: overlap, tone: m.tone };
      const cut = m.w - overlap;
      scrap({ x: next.x + side * (overlap / 2 + cut / 2), w: cut, tone: m.tone });
    }
    w.tower = [...w.tower, next];
    w.t = 0;
    w.moving = { x: -Math.min(165, width / 2 - 20), w: next.w, tone: m.tone + 1 };
  };

  const again = () => {
    world.current = fresh();
    setView(world.current);
    setOver(false);
  };

  if (over) return <Result score={layers(score)} message={verdict(score)} best={layers(best)} onAgain={again} />;

  return (
    <div className="game-play">
      <p className="game-hint">{score ? "Line it up. What hangs over gets cut." : "Tap to drop the block on the stack."}</p>
      <p className="game-hud" aria-live="polite">
        <span>{layers(score)}</span>
        <span>{view.perfect > 0 ? "Perfect!" : ""}</span>
      </p>
      <button
        ref={ref}
        type="button"
        className="field"
        aria-label="Drop the block"
        onPointerDown={(e) => e.button === 0 && drop()}
        // detail is 0 only for the keyboard; the pointer has already dropped it.
        onClick={(e) => e.detail === 0 && drop()}
        onKeyDown={(e) => e.repeat && e.preventDefault()}
      >
        {width > 0 && (
          <svg viewBox={`${-width / 2} 0 ${width} ${FIELD_H}`} aria-hidden>
            {view.tower.map((b, i) => {
              const y = FLOOR_Y - (i + 1) * H + view.camera;
              return y < FIELD_H && <Slab key={i} {...b} y={y} />;
            })}
            {view.scraps.map((s) => (
              <Slab key={s.id} x={s.x} y={s.y} w={s.w} tone={s.tone} />
            ))}
            {view.moving && <Slab {...view.moving} y={FLOOR_Y - (view.tower.length + 1) * H + view.camera} />}
          </svg>
        )}
      </button>
    </div>
  );
}
