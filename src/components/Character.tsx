"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";

/**
 * The illustrated Öznur, redrawn as SVG from hero-image-3.png so her eyes can
 * follow the pointer and her clothes can follow the page's mood.
 */
export default function Character({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const svgRef = useRef<SVGSVGElement>(null);
  const eyesRef = useRef<SVGGElement>(null);
  const [happy, setHappy] = useState(false);

  useEffect(() => {
    let timer = 0;
    const smile = () => {
      setHappy(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setHappy(false), 2600);
    };
    const onMove = (e: PointerEvent) => {
      const svg = svgRef.current;
      const eyes = eyesRef.current;
      if (!svg || !eyes) return;
      const box = svg.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width * 0.55);
      const dy = e.clientY - (box.top + box.height * 0.3);
      const d = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, d / 260);
      eyes.style.transform = `translate(${(dx / d) * 13 * reach}px, ${(dy / d) * 9 * reach}px)`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("moodchange", smile);
    const svg = svgRef.current;
    svg?.addEventListener("pointerdown", smile);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("moodchange", smile);
      svg?.removeEventListener("pointerdown", smile);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className={`character ${happy ? "is-happy" : ""} ${className}`}
      viewBox="40 62 932 884"
      role="img"
      aria-label={t.hero.portrait}
    >
      <g stroke="var(--outline)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
        <path
          fill="var(--hair)"
          d="M366 330C358 180 440 74 586 75c64 1 108 32 124 76 88-10 140 58 140 160-3 104 88 112 82 196-3 46-25 52-8 92 42 56 58 122-14 153L332 640c14-64-30-78-29-146 4-76 68-92 63-164Z"
        />
        <path fill="var(--skin)" d="M566 520 574 640l26 30 100-110-8-90Z" />
        <path fill="var(--outline)" stroke="none" d="M560 520c50 12 100-8 134-44-14 52-64 88-128 80Z" />
        <path
          fill="var(--shirt)"
          d="M440 640c30-34 58-54 92-67l34-24 32 104 112-110 32 19c86 18 130 58 150 122 18 70 30 130 28 190-2 44-24 66-62 66H520Z"
        />
        <path fill="var(--shirt)" d="M566 541c-22 10-32 24-36 44l-14 49 34-21 28 23 20 17c-18-34-28-70-32-112Z" />
        <path fill="var(--shirt)" d="m598 653 97-108c8-22 10-28 20-23l27 40-42 83-45-27" />
        <path fill="none" d="M598 653c-18 58-23 118-21 180M805 643c-46 36-36 118-14 192" />
        <circle cx="614" cy="682" r="6" fill="var(--outline)" stroke="none" />

        <path
          fill="var(--skin)"
          d="M452 262c-10 78-12 142 6 180 22 58 72 86 122 86 70 0 122-46 140-112 32 14 68-8 66-54-4-46-50-54-64-20-22-26-27-72-42-102-24-34-58-47-95-47-55 0-99 32-133 69Z"
        />
        <path fill="none" d="M440 276c4-10 8-14 14-18M756 350c-12-2-20 6-20 16m12-10c4 4 4 10 4 18" />
        <circle cx="742" cy="402" r="9" fill="var(--a2)" stroke="none" />

        <g className="brows" fill="none">
          <path d="M470 277c14-12 28-14 45-9M599 267c22-5 40-1 54 15" />
        </g>
        <g className="eyes-open">
          <g ref={eyesRef} className="eyes-track">
            <ellipse className="eye" cx="497" cy="334" rx="11" ry="16" fill="var(--outline)" stroke="none" />
            <ellipse className="eye" cx="619" cy="334" rx="11" ry="16" fill="var(--outline)" stroke="none" />
          </g>
        </g>
        <path className="eyes-happy" fill="none" d="M475 339c12-16 30-16 41 0M597 339c12-16 32-16 44 2" />
        <path fill="none" d="M549 347c2 24-20 24-18 42 2 12 14 14 26 12" />
        <path fill="none" d="M525 441c24 24 76 20 94-14" />

        <path fill="var(--laptop)" d="M540 908h176v14c0 12-6 16-16 16H540Z" />
        <path fill="none" d="M566 928h20m20 0h18" />
        <path
          fill="var(--skin)"
          d="M541 872c14-40 48-56 92-54 50 4 74 28 110 34v52l-26 8c-32 0-60-14-84-32l-26 22-54 2Z"
        />
        <path fill="none" d="M562 897c4-30 20-50 44-62M596 895c4-20 16-34 34-41" />
        <path fill="var(--shirt)" d="M706 844c38-10 66 2 71 30 6 34-8 60-38 62-10 0-18-6-20-14 22-14 22-58-13-78Z" />
        <path fill="none" d="M716 838c50-10 100 6 154-2M806 834c22 0 36 6 48 15" />

        <path fill="var(--laptop)" d="M116 918h424v20H134c-12 0-16-6-18-20Z" />
        <path
          fill="var(--laptop)"
          d="M52 642c-4-18 4-24 18-24h394c16 0 22 6 26 22l54 258c3 14-4 20-14 20H126c-12 0-17-6-20-18Z"
        />
        <path fill="none" d="m470 640 56 260" />
        <g className="laptop-mark" stroke="var(--a2)" strokeWidth="16" fill="none">
          <path d="m232 722-52 46 66 44M338 722l66 44-52 46M306 704l-22 126" />
        </g>
      </g>
    </svg>
  );
}
