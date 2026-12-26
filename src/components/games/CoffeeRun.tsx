"use client";

import { memo, useEffect, useRef, useState } from "react";
import { FIELD_H, useField, useLoop } from "./field";
import { Result, useBest } from "./shared";

type Item = { id: number; kind: "coffee" | "bug"; x: number; y: number };
type Mood = "calm" | "happy" | "ouch";
type World = {
  x: number;
  target: number;
  keys: number;
  items: Item[];
  score: number;
  lives: number;
  wait: number;
  lastX: number;
  nextId: number;
  mood: Mood;
  moodFor: number;
};

const LIVES = 3;
const TRAY_Y = 262;
const FLOOR_Y = 408;
const REACH = 58; // half the tray, plus a little kindness
const EDGE = 56;

const fresh = (width: number): World => ({
  x: width / 2,
  target: width / 2,
  keys: 0,
  items: [{ id: 0, kind: "coffee", x: width / 2, y: 60 }],
  score: 0,
  lives: LIVES,
  wait: 0.9,
  lastX: width / 2,
  nextId: 1,
  mood: "calm",
  moodFor: 0,
});

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const cups = (n: number) => `${n} ${n === 1 ? "coffee" : "coffees"}`;
const verdict = (n: number) =>
  n >= 40 ? "Fully caffeinated. Ship everything." : n >= 15 ? "Enough coffee to get through a sprint." : "That's one slow Monday. Another cup?";

const Cup = () => (
  <g stroke="var(--outline)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-5-23c-4-5 4-7 0-13M6-23c-4-5 4-7 0-13" fill="none" />
    <path d="M14-9c13-3 13 15-2 14" fill="none" />
    <path d="M-17-14h32v14c0 10-6 15-16 15s-16-5-16-15Z" fill="var(--paper)" />
    <path d="M-17-14h32v7h-32Z" fill="var(--laptop)" />
  </g>
);

const BugShape = () => (
  <g stroke="var(--outline)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-13-4-23-10M-14 4h-11M-12 11l-9 7M13-4l10-6M14 4h11M12 11l9 7M-5-17l-5-8M5-17l5-8" fill="none" />
    <circle cy="-12" r="8" fill="var(--outline)" />
    <ellipse cy="4" rx="14" ry="15" fill="var(--shirt)" />
    <path d="M0-10v28" />
  </g>
);

/** Öznur from the hero, head and shoulders, holding a tray. Drawn in the hero's own units. */
const Waiter = memo(function Waiter({ mood }: { mood: Mood }) {
  const arms = "M432 742C300 660 296 330 398 44M752 742C884 660 888 330 786 44";
  return (
    <g transform="translate(-154 -10) scale(.26)" stroke="var(--outline)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
      <path
        fill="var(--hair)"
        d="M366 330C358 180 440 74 586 75c64 1 108 32 124 76 88-10 140 58 140 160-3 104 88 112 82 196-3 46-25 52-8 92 0 40-30 66-70 74L332 640c14-64-30-78-29-146 4-76 68-92 63-164Z"
      />
      <path fill="var(--skin)" d="M530 500v130l62 50 70-50V500Z" />
      <path fill="var(--shirt)" d="M390 860c0-130 40-216 136-246l66 60 66-60c96 30 136 116 136 246Z" />
      <path fill="var(--skin)" d="m532 612 60 62 64-62-18-14h-88Z" stroke="none" />
      <path fill="none" d="m526 612 66 66 66-66M592 678v180" />
      <path
        fill="var(--skin)"
        d="M452 262c-10 78-12 142 6 180 22 58 72 86 122 86 70 0 122-46 140-112 32 14 68-8 66-54-4-46-50-54-64-20-22-26-27-72-42-102-24-34-58-47-95-47-55 0-99 32-133 69Z"
      />
      <circle cx="742" cy="402" r="10" fill="var(--a2)" stroke="none" />
      {mood === "calm" && (
        <g fill="var(--outline)" stroke="none">
          <ellipse cx="497" cy="330" rx="14" ry="19" />
          <ellipse cx="619" cy="330" rx="14" ry="19" />
        </g>
      )}
      {mood === "happy" && <path fill="none" d="M473 339c12-18 34-18 46 0M596 339c12-18 34-18 46 0" />}
      {mood === "ouch" && <path fill="none" d="m480 316 32 14-32 14M638 316l-32 14 32 14" />}
      <path fill="none" d="M549 347c2 24-20 24-18 42 2 12 14 14 26 12" />
      <path fill="none" d={mood === "ouch" ? "M530 462c22-22 66-20 84 0" : "M525 441c24 24 76 20 94-14"} />
      <path fill="none" strokeWidth="74" d={arms} />
      <path fill="none" stroke="var(--shirt)" strokeWidth="50" d={arms} />
      <circle cx="398" cy="52" r="34" fill="var(--skin)" />
      <circle cx="786" cy="52" r="34" fill="var(--skin)" />
      <rect x="380" y="-10" width="424" height="38" rx="19" fill="var(--a2)" />
    </g>
  );
});

export default function CoffeeRun() {
  const { ref, visible, width } = useField<HTMLDivElement>();
  const [phase, setPhase] = useState<"ready" | "play" | "over">("ready");
  const [view, setView] = useState<World | null>(null);
  const [best, submit] = useBest("coffee");
  const world = useRef<World | null>(null);

  useEffect(() => {
    if (!width) return;
    // A new width while waiting deals again; mid-game it only pulls things back in.
    if (!world.current || phase === "ready") world.current = fresh(width);
    else {
      const w = world.current;
      w.target = clamp(w.target, EDGE, width - EDGE);
      w.items.forEach((i) => (i.x = clamp(i.x, EDGE, width - EDGE)));
    }
    setView({ ...world.current });
  }, [width, phase]);

  useLoop(phase === "play", visible, (dt) => {
    const w = world.current;
    if (!w) return;
    const speed = Math.min(370, 150 + w.score * 6);
    const gap = Math.max(0.55, 1.15 - w.score * 0.016);

    if (w.keys) w.target = clamp(w.x + w.keys * 60, EDGE, width - EDGE);
    const step = (w.keys ? 430 : 1100) * dt;
    w.x += clamp(w.target - w.x, -step, step);

    w.wait -= dt;
    if (w.wait <= 0) {
      const bug = w.score >= 3 && Math.random() < 0.27;
      // The next coffee always lands where she can still get to in time.
      const far = Math.min(width, gap * 330);
      let x = bug
        ? EDGE + Math.random() * (width - EDGE * 2)
        : clamp(w.lastX + (Math.random() * 2 - 1) * far, EDGE, width - EDGE);
      if (bug && Math.abs(x - w.lastX) < REACH * 1.6) x = w.lastX > width / 2 ? w.lastX - REACH * 1.8 : w.lastX + REACH * 1.8;
      if (!bug) w.lastX = x;
      w.items.push({ id: w.nextId++, kind: bug ? "bug" : "coffee", x, y: -30 });
      w.wait = gap * (bug ? 0.6 : 1);
    }

    const feel = (mood: Mood) => {
      w.mood = mood;
      w.moodFor = 0.45;
    };
    w.items = w.items.filter((item) => {
      const before = item.y;
      item.y += speed * dt;
      if (before < TRAY_Y && item.y >= TRAY_Y && Math.abs(item.x - w.x) <= (item.kind === "bug" ? REACH - 14 : REACH)) {
        if (item.kind === "coffee") {
          w.score++;
          feel("happy");
        } else {
          w.lives--;
          feel("ouch");
        }
        return false;
      }
      if (item.y < FLOOR_Y) return true;
      if (item.kind === "coffee") {
        w.lives--;
        feel("ouch");
      }
      return false;
    });
    if (w.moodFor > 0 && (w.moodFor -= dt) <= 0) w.mood = "calm";
    w.lives = Math.max(0, w.lives);
    setView({ ...w });
    if (!w.lives) {
      submit(w.score);
      setPhase("over");
    }
  });

  const again = () => {
    world.current = null;
    setPhase("ready");
  };
  const aim = (e: React.PointerEvent<HTMLDivElement>) => {
    const w = world.current;
    if (!w) return;
    const box = e.currentTarget.getBoundingClientRect();
    w.target = clamp((e.clientX - box.left - box.width / 2) * (FIELD_H / box.height) + width / 2, EDGE, width - EDGE);
  };
  const onKey = (e: React.KeyboardEvent, down: boolean) => {
    const dir = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
    const w = world.current;
    if (!dir || !w) return;
    e.preventDefault();
    if (down) {
      w.keys = dir;
      if (phase === "ready") setPhase("play");
    } else if (w.keys === dir) {
      w.keys = 0;
      w.target = w.x;
    }
  };

  if (phase === "over" && view)
    return <Result score={cups(view.score)} message={verdict(view.score)} best={cups(best)} onAgain={again} />;

  return (
    <div className="game-play">
      <p className="game-hint">{phase === "ready" ? "Tap to start, then slide to catch the coffee." : "Catch the coffee. Dodge the bugs."}</p>
      <p className="game-hud">
        <span>{cups(view?.score ?? 0)}</span>
        <span>{view?.lives === 1 ? "1 life left" : `${view?.lives ?? LIVES} lives left`}</span>
      </p>
      <div
        ref={ref}
        className="field"
        data-playing={phase === "play" || undefined}
        role="application"
        aria-label="Coffee run. Use the left and right arrow keys to move."
        tabIndex={0}
        onPointerDown={(e) => {
          if (e.button) return;
          aim(e);
          if (phase === "ready") setPhase("play");
        }}
        onPointerMove={aim}
        onKeyDown={(e) => onKey(e, true)}
        onKeyUp={(e) => onKey(e, false)}
        onBlur={() => world.current && (world.current.keys = 0)}
      >
        {view && (
          <svg viewBox={`0 0 ${width} ${FIELD_H}`} aria-hidden>
            <g transform={`translate(${view.x} ${TRAY_Y})`}>
              <Waiter mood={view.mood} />
            </g>
            {view.items.map((i) => (
              <g key={i.id} transform={`translate(${i.x} ${i.y - 14})`}>
                {i.kind === "coffee" ? <Cup /> : <BugShape />}
              </g>
            ))}
          </svg>
        )}
      </div>
    </div>
  );
}
