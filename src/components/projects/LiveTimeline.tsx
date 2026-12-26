"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Kind = "song" | "ad" | "stock" | "special";
type Slot = { id: number; name: string; kind: Kind; start: number; end: number };

const LABEL: Record<Kind, string> = { song: "Song", ad: "Ad", stock: "Stock ad", special: "Special day" };

// Made-up programme: the real panel holds customers' campaigns.
const PROGRAMME: [string, Kind, number][] = [
  ["Morning Light", "song", 194],
  ["Weekend offer", "ad", 30],
  ["Slow Harbour", "song", 221],
  ["Paper Lanterns", "song", 178],
  ["Store hours", "stock", 25],
  ["City After Rain", "song", 206],
  ["New Year greeting", "special", 40],
  ["Golden Hour", "song", 187],
  ["Coffee of the day", "ad", 30],
  ["Blue Window", "song", 215],
];
const LOOP = PROGRAMME.reduce((sum, [, , length]) => sum + length, 0);

/** Seconds the ruler shows before and after the current moment. */
const BEFORE = 90;
const SPAN = 720;

/** Local time in seconds. Counting from 1970 keeps midnight from being a jump. */
const localNow = () => Math.floor(Date.now() / 1000) - new Date().getTimezoneOffset() * 60;

const two = (n: number) => String(n).padStart(2, "0");
const clock = (s: number) => `${two(Math.floor(s / 3600) % 24)}:${two(Math.floor(s / 60) % 60)}`;
const length = (s: number) => `${Math.floor(s / 60)}:${two(s % 60)}`;

const slotsAround = (now: number): Slot[] => {
  const slots: Slot[] = [];
  let start = (Math.floor(now / LOOP) - 1) * LOOP;
  for (let i = 0; start < now + SPAN; i++) {
    const [name, kind, duration] = PROGRAMME[i % PROGRAMME.length];
    // The start time is unique, so a block keeps its element while it moves.
    if (start + duration > now - BEFORE - 5) slots.push({ id: start, name, kind, start, end: start + duration });
    start += duration;
  }
  return slots;
};

/** The AI Music broadcast flow, running on the visitor's own clock. */
export default function LiveTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [now, setNow] = useState(0);
  const origin = useRef(0);

  useEffect(() => {
    if (!inView) return;
    const tick = () => setNow(localNow());
    origin.current = localNow();
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [inView]);

  const slots = now ? slotsAround(now) : [];
  const at = slots.findIndex((s) => s.start <= now && now < s.end);
  const live = slots[at];
  const pct = (s: number) => `${(s / SPAN) * 100}%`;
  const firstTick = Math.ceil((now - BEFORE) / 120) * 120;

  return (
    <div ref={ref} className="air" role="img" aria-label="Live broadcast timeline with sample songs and ads">
      {live && (
        <>
          <div className="air-head">
            <strong>Broadcast flow</strong>
            <span className="air-live">Live</span>
            <span className="air-clock">
              {clock(now)}:{two(now % 60)}
            </span>
          </div>

          <div className="air-ruler">
            <div className="air-track" style={{ transform: `translateX(-${pct(now - origin.current)})` }}>
              {Array.from({ length: 7 }, (_, i) => firstTick + i * 120).map((t) => (
                <span key={t} className="air-tick" style={{ left: pct(t - origin.current + BEFORE) }}>
                  {clock(t)}
                </span>
              ))}
              {slots.map((s) => (
                <span
                  key={s.id}
                  className="air-block"
                  data-kind={s.kind}
                  data-live={s === live || undefined}
                  style={{ left: pct(s.start - origin.current + BEFORE), width: pct(s.end - s.start) }}
                >
                  {s.kind === "song" && s.name}
                </span>
              ))}
            </div>
            <i className="air-now" style={{ left: pct(BEFORE) }} />
          </div>

          <div className="air-body">
            <div className="air-player">
              <div className="air-bars" aria-hidden>
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <strong>{live.name}</strong>
              <div className="air-progress">
                <i style={{ transform: `scaleX(${(now - live.start) / (live.end - live.start)})` }} />
              </div>
              <p>
                <span>{length(now - live.start)}</span>
                <span>{length(live.end - live.start)}</span>
              </p>
            </div>
            <ul className="air-next">
              {slots.slice(at + 1, at + 5).map((s) => (
                <li key={s.id}>
                  <time>{clock(s.start)}</time>
                  <span>{s.name}</span>
                  <em data-kind={s.kind}>{LABEL[s.kind]}</em>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
