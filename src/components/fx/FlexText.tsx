"use client";

import { useEffect, useRef } from "react";

const STOPS = [50, 75, 100, 125, 150];

/**
 * Lines of letters that always fill the full width. Letters near the pointer
 * stretch along the font's width axis and the rest of the line gives way, so
 * the line length never changes. Decorative: pair it with real heading text.
 */
export default function FlexText({
  lines,
  className = "",
  maxVh,
}: {
  lines: string[];
  className?: string;
  /** Largest font size, as a share of the viewport height. */
  maxVh: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rows = Array.from(root.children) as HTMLElement[];
    const letters = rows.map((r) => Array.from(r.children) as HTMLElement[]);

    let table: Record<string, number[]> = {};
    let W = 0;
    let size = 0;
    let frame = 0;
    let visible = false;
    // The focus is a virtual pointer; strength fades it in and out.
    const focus = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 };
    let sweepStart = 0;

    const em = (ch: string, w: number) => {
      const t = table[ch];
      const p = Math.min(Math.max((w - 50) / 25, 0), 3.9999);
      const i = Math.floor(p);
      return t[i] + (t[i + 1] - t[i]) * (p - i);
    };

    /** Finds the offset that makes the line exactly as wide as the box. */
    const solve = (chars: string[], bias: number[]) => {
      const target = W / size;
      let lo = -160;
      let hi = 260;
      for (let n = 0; n < 22; n++) {
        const mid = (lo + hi) / 2;
        const sum = chars.reduce((acc, ch, i) => acc + em(ch, mid + bias[i]), 0);
        if (sum > target) hi = mid;
        else lo = mid;
      }
      return bias.map((b) => Math.min(150, Math.max(50, lo + b)));
    };

    const draw = () => {
      rows.forEach((row, r) => {
        const chars = lines[r].split("");
        const rowDist = Math.abs(focus.y - (r + 0.5) / rows.length) * 1.3;
        const bias = chars.map((_, i) => {
          const d = Math.hypot(((i + 0.5) / chars.length - focus.x) * 2.4, rowDist);
          return Math.exp(-d * d * 2.2) * 100 * focus.s;
        });
        solve(chars, bias).forEach((w, i) => {
          letters[r][i].style.fontStretch = `${w.toFixed(1)}%`;
        });
      });
    };

    const measure = () => {
      W = root.clientWidth;
      const probe = document.createElement("div");
      probe.style.cssText = "position:absolute;visibility:hidden;font-size:100px;white-space:nowrap;left:0;top:0";
      const chars = [...new Set(lines.join(""))];
      const spans = chars.map((ch) =>
        STOPS.map((w) => {
          const s = document.createElement("span");
          s.textContent = ch;
          s.style.cssText = `display:inline-block;font-stretch:${w}%`;
          probe.appendChild(s);
          return s;
        })
      );
      root.appendChild(probe);
      table = {};
      chars.forEach((ch, i) => (table[ch] = spans[i].map((s) => s.getBoundingClientRect().width / 100)));
      probe.remove();
      // Leave slack so letters can still grow: the longest line fits at 78% width.
      const longest = Math.max(...lines.map((l) => l.split("").reduce((a, ch) => a + em(ch, 78), 0)));
      size = Math.min(window.innerHeight * maxVh, W / longest);
      root.style.fontSize = `${size}px`;
      draw();
    };

    const loop = (now: number) => {
      frame = 0;
      if (sweepStart) {
        const t = (now - sweepStart) / 2200;
        if (t >= 1) {
          sweepStart = 0;
          focus.ts = 0;
        } else {
          focus.tx = -0.15 + t * 1.3;
          focus.ty = 0.5;
          focus.ts = Math.sin(t * Math.PI);
        }
      }
      focus.x += (focus.tx - focus.x) * 0.14;
      focus.y += (focus.ty - focus.y) * 0.14;
      focus.s += (focus.ts - focus.s) * 0.1;
      draw();
      const moving =
        Math.abs(focus.tx - focus.x) + Math.abs(focus.ty - focus.y) + Math.abs(focus.ts - focus.s) > 0.003;
      if (visible && (sweepStart || moving)) wake();
    };
    const wake = () => {
      if (!frame && !reduce) frame = requestAnimationFrame(loop);
    };
    const sweep = () => {
      sweepStart = performance.now();
      wake();
    };

    const onMove = (e: PointerEvent) => {
      if (!visible) return;
      const box = root.getBoundingClientRect();
      const near = e.clientY > box.top - 60 && e.clientY < box.bottom + 60;
      if (near) sweepStart = 0;
      if (sweepStart) return;
      if (near) {
        focus.tx = (e.clientX - box.left) / box.width;
        focus.ty = (e.clientY - box.top) / box.height;
      }
      focus.ts = near ? 1 : 0;
      wake();
    };
    const onMood = () => {
      measure();
      sweep();
    };

    const ro = new ResizeObserver(() => {
      if (root.clientWidth !== W) measure();
    });
    let seen = false;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !seen) {
        seen = true;
        sweep();
      }
    });

    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      measure();
      root.dataset.ready = "";
      ro.observe(root);
      io.observe(root);
    });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("moodchange", onMood);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("moodchange", onMood);
    };
    // Lines are static per instance.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={ref} className={`flex-text ${className}`} aria-hidden>
      {lines.map((line) => (
        <div key={line} className="flex-line">
          {line.split("").map((ch, i) => (
            <span key={i}>{ch}</span>
          ))}
        </div>
      ))}
    </div>
  );
}
