"use client";

import type { Body, Engine } from "matter-js";
import { useEffect, useRef } from "react";

/**
 * Skills as objects with weight: they drop in, pile up, and can be thrown.
 * Until physics starts (or with reduced motion) it is a plain wrapped list.
 */
export default function SkillPit({ skills }: { skills: string[] }) {
  const pitRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const pit = pitRef.current;
    if (!pit || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = () => {};
    let cancelled = false;

    const start = async () => {
      const mod = await import("matter-js");
      const M = mod.default ?? mod;
      if (cancelled) return;
      const items = Array.from(pit.children) as HTMLElement[];
      const sizes = items.map((el) => ({ w: el.offsetWidth, h: el.offsetHeight }));
      pit.dataset.live = "";
      let W = pit.clientWidth;
      let H = pit.clientHeight;

      const engine: Engine = M.Engine.create({ enableSleeping: true });
      const wall = { isStatic: true, friction: 0.6 };
      let walls: Body[] = [];
      const build = () => {
        M.Composite.remove(engine.world, walls);
        walls = [
          M.Bodies.rectangle(W / 2, H + 100, W + 800, 200, wall),
          M.Bodies.rectangle(-100, H / 2 - 1000, 200, H + 3000, wall),
          M.Bodies.rectangle(W + 100, H / 2 - 1000, 200, H + 3000, wall),
        ];
        M.Composite.add(engine.world, walls);
      };
      build();

      const bodies = sizes.map(({ w, h }, i) =>
        M.Bodies.rectangle(w / 2 + Math.random() * Math.max(1, W - w), -60 - i * 42, w, h, {
          chamfer: { radius: h / 2 - 1 },
          restitution: 0.35,
          friction: 0.4,
          angle: (Math.random() - 0.5) * 0.9,
        })
      );
      M.Composite.add(engine.world, bodies);

      const wakeAll = () => bodies.forEach((b) => M.Sleeping.set(b, false));
      // Dragging uses a mouse only; a tap on touch screens tosses the pill so the page can still scroll.
      let grab: ReturnType<typeof M.Constraint.create> | null = null;
      const local = (e: PointerEvent) => {
        const box = pit.getBoundingClientRect();
        return { x: e.clientX - box.left, y: e.clientY - box.top };
      };
      const onDown = (e: PointerEvent) => {
        const i = items.indexOf((e.target as HTMLElement).closest("li") as HTMLElement);
        if (i < 0) return;
        wakeAll();
        if (e.pointerType !== "mouse") {
          M.Body.setVelocity(bodies[i], { x: (Math.random() - 0.5) * 12, y: -16 });
          return;
        }
        e.preventDefault();
        const p = local(e);
        const b = bodies[i];
        const offset = M.Vector.rotate(M.Vector.sub(p, b.position), -b.angle);
        grab = M.Constraint.create({ pointA: p, bodyB: b, pointB: M.Vector.rotate(offset, b.angle), stiffness: 0.12, damping: 0.1, length: 0 });
        M.Composite.add(engine.world, grab);
        pit.dataset.grabbing = "";
      };
      const onMove = (e: PointerEvent) => {
        if (!grab) return;
        const p = local(e);
        grab.pointA = { x: Math.min(W, Math.max(0, p.x)), y: Math.min(H, p.y) };
        wakeAll();
      };
      const onUp = () => {
        if (!grab) return;
        M.Composite.remove(engine.world, grab);
        grab = null;
        delete pit.dataset.grabbing;
      };

      let frame = 0;
      let visible = true;
      let last = performance.now();
      let debt = 0;
      const STEP = 1000 / 60;
      const loop = (now: number) => {
        debt = Math.min(debt + now - last, STEP * 3);
        last = now;
        while (debt >= STEP) {
          M.Engine.update(engine, STEP);
          debt -= STEP;
        }
        bodies.forEach((b, i) => {
          // A pill flung out of the pit comes back from the top.
          if (b.position.y > H + 150 || b.position.x < -150 || b.position.x > W + 150) {
            M.Body.setPosition(b, { x: W / 2, y: -80 });
            M.Body.setVelocity(b, { x: 0, y: 0 });
          }
          const { w, h } = sizes[i];
          items[i].style.transform = `translate(${b.position.x - w / 2}px, ${b.position.y - h / 2}px) rotate(${b.angle}rad)`;
        });
        if (visible) frame = requestAnimationFrame(loop);
      };
      frame = requestAnimationFrame(loop);

      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting === visible) return;
        visible = entry.isIntersecting;
        cancelAnimationFrame(frame);
        if (visible) {
          last = performance.now();
          frame = requestAnimationFrame(loop);
        }
      });
      io.observe(pit);
      const ro = new ResizeObserver(() => {
        if (pit.clientWidth === W && pit.clientHeight === H) return;
        W = pit.clientWidth;
        H = pit.clientHeight;
        build();
        bodies.forEach((b) => M.Body.setPosition(b, { x: Math.min(b.position.x, W - 40), y: Math.min(b.position.y, H - 30) }));
        wakeAll();
      });
      ro.observe(pit);
      pit.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);

      stop = () => {
        cancelAnimationFrame(frame);
        io.disconnect();
        ro.disconnect();
        pit.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        M.Engine.clear(engine);
        delete pit.dataset.live;
        items.forEach((el) => (el.style.transform = ""));
      };
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        start();
      },
      { threshold: 0.35 }
    );
    io.observe(pit);
    return () => {
      cancelled = true;
      io.disconnect();
      stop();
    };
  }, [skills]);

  return (
    <ul ref={pitRef} className="pit">
      {skills.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
