"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { languages, type Lang } from "@/i18n/languages";

type Kind = "song" | "ad" | "stock" | "special";
type Slot = { id: number; name: Record<Lang, string>; kind: Kind; start: number; end: number };

const COPY = {
  en: {
    title: "Broadcast flow",
    live: "Live",
    switch: "Panel language",
    label: "Live broadcast timeline with sample songs and ads",
    kinds: { song: "Song", ad: "Ad", stock: "Stock ad", special: "Special day" },
  },
  tr: {
    title: "Yayın akışı",
    live: "Canlı",
    switch: "Panel dili",
    label: "Örnek şarkı ve reklamlarla canlı yayın akışı",
    kinds: { song: "Şarkı", ad: "Reklam", stock: "Stok", special: "Özel gün" },
  },
  de: {
    title: "Sendeablauf",
    live: "Live",
    switch: "Sprache des Panels",
    label: "Live-Sendeablauf mit Beispielsongs und Werbung",
    kinds: { song: "Song", ad: "Werbung", stock: "Standard", special: "Festtag" },
  },
} satisfies Record<Lang, { title: string; live: string; switch: string; label: string; kinds: Record<Kind, string> }>;

// Made-up programme: the real panel holds customers' campaigns.
const PROGRAMME: [Record<Lang, string>, Kind, number][] = [
  [{ en: "Morning Light", tr: "Sabah Işığı", de: "Morgenlicht" }, "song", 194],
  [{ en: "Weekend offer", tr: "Hafta sonu fırsatı", de: "Wochenendangebot" }, "ad", 30],
  [{ en: "Slow Harbour", tr: "Sakin Liman", de: "Stiller Hafen" }, "song", 221],
  [{ en: "Paper Lanterns", tr: "Kâğıt Fenerler", de: "Papierlaternen" }, "song", 178],
  [{ en: "Store hours", tr: "Mağaza saatleri", de: "Öffnungszeiten" }, "stock", 25],
  [{ en: "City After Rain", tr: "Yağmurdan Sonra", de: "Stadt nach dem Regen" }, "song", 206],
  [{ en: "New Year greeting", tr: "Yeni yıl mesajı", de: "Neujahrsgruß" }, "special", 40],
  [{ en: "Golden Hour", tr: "Altın Saat", de: "Goldene Stunde" }, "song", 187],
  [{ en: "Coffee of the day", tr: "Günün kahvesi", de: "Kaffee des Tages" }, "ad", 30],
  [{ en: "Blue Window", tr: "Mavi Pencere", de: "Blaues Fenster" }, "song", 215],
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
  const [lang, setLang] = useState<Lang>(useLang().lang);
  const t = COPY[lang];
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
    <div ref={ref} className="air" role="group" lang={lang} aria-label={t.label}>
      {live && (
        <>
          <div className="air-head">
            <strong>{t.title}</strong>
            <span className="air-live">{t.live}</span>
            <span className="air-clock">
              {clock(now)}:{two(now % 60)}
            </span>
            <span className="air-lang" role="group" aria-label={t.switch}>
              {languages.map(({ code, name }) => (
                <button key={code} type="button" aria-pressed={lang === code} aria-label={name} onClick={() => setLang(code)}>
                  {code.toUpperCase()}
                </button>
              ))}
            </span>
          </div>

          <div className="air-ruler">
            <div className="air-track" style={{ transform: `translateX(-${pct(now - origin.current)})` }}>
              {Array.from({ length: 7 }, (_, i) => firstTick + i * 120).map((s) => (
                <span key={s} className="air-tick" data-minor={s % 240 !== 0 || undefined} style={{ left: pct(s - origin.current + BEFORE) }}>
                  {clock(s)}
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
                  {s.kind === "song" && s.name[lang]}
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
              <strong>{live.name[lang]}</strong>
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
                  <span>{s.name[lang]}</span>
                  <em data-kind={s.kind}>{t.kinds[s.kind]}</em>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
