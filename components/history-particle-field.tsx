"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

const MotionContext = createContext({ paused: false, toggle: () => {} });

export function useBackgroundMotion() {
  return useContext(MotionContext);
}

export function MotionToggle() {
  const { paused, toggle } = useBackgroundMotion();
  const label = paused ? "Play previews and background animation" : "Pause previews and background animation";
  return (
    <button
      className="motion-toggle"
      type="button"
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
    </button>
  );
}

export function BackgroundMotion({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const field = useRef<ReturnType<typeof createField>>(null);
  useEffect(() => {
    field.current = createField(canvas.current!);
    return () => field.current?.dispose();
  }, []);
  useEffect(() => field.current?.setPaused(paused), [paused]);

  return (
    <MotionContext.Provider value={{ paused, toggle: () => setPaused(!paused) }}>
      <canvas ref={canvas} className="history-particle-field" aria-hidden="true" />
      {children}
    </MotionContext.Provider>
  );
}

const pointerRadius = 155;
const linkDistance = 78;

function makeStar(width: number, height: number) {
  const baseX = Math.random() * width;
  const baseY = Math.random() * height;
  return {
    baseX,
    baseY,
    x: baseX,
    y: baseY,
    displayY: baseY,
    vx: (Math.random() - 0.5) * 0.22,
    vy: (Math.random() - 0.5) * 0.22,
    size: 0.8 + Math.random() * 2.1,
    phase: Math.random() * Math.PI * 2,
  };
}

function createField(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return null;
  const pen = context;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { active: false, x: 0, y: 0 };
  let stars: ReturnType<typeof makeStar>[] = [];
  let width = 0;
  let height = 0;
  let paused = false;
  let tick = 0;
  let previous = 0;
  let time = 0;
  let lastMove = 0;

  function move(event: PointerEvent) {
    pointer.active =
      event.pointerType === "mouse" &&
      !(event.target instanceof Element && event.target.closest(".hero, .site-header"));
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    lastMove = performance.now();
  }

  function leave() {
    pointer.active = false;
  }

  // The original portfolio's spring, drift, pointer repulsion and scroll parallax.
  // Simulate at a fixed 60 Hz so the forces feel the same on high refresh displays.
  function advance() {
    time += 1000 / 60;
    const offset = -window.scrollY * 0.28;
    for (const star of stars) {
      const dx = star.x - pointer.x;
      const dy = star.displayY - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (pointer.active && distance < pointerRadius && distance > 0.01) {
        const force = (1 - distance / pointerRadius) * 0.58;
        star.vx += (dx / distance) * force;
        star.vy += (dy / distance) * force;
      }
      star.vx += (star.baseX - star.x) * 0.0025 + Math.sin(time * 0.00035 + star.phase) * 0.018;
      star.vy += (star.baseY - star.y) * 0.0025 + Math.cos(time * 0.00028 + star.phase) * 0.018;
      star.vx *= 0.94;
      star.vy *= 0.94;
      star.x += star.vx;
      star.y += star.vy;
      star.displayY = (((star.y + offset) % height) + height) % height;
    }
  }

  function draw() {
    const light = document.documentElement.dataset.theme === "light";
    pen.clearRect(0, 0, width, height);
    if (pointer.active && !paused && !reduced.matches) {
      const { x, y } = pointer;
      const halo = pen.createRadialGradient(x, y, 0, x, y, pointerRadius);
      halo.addColorStop(0, light ? "#ffad653d" : "#fff0c229");
      halo.addColorStop(0.5, light ? "#898eff19" : "#5ad7ff12");
      halo.addColorStop(1, "#5ad7ff00");
      pen.fillStyle = halo;
      pen.fillRect(x - pointerRadius, y - pointerRadius, pointerRadius * 2, pointerRadius * 2);
    }
    pen.strokeStyle = light ? "#6253a5" : "#80dac2";
    for (const [i, star] of stars.entries()) {
      const { x, displayY: y, phase, size } = star;
      for (let j = 0; j < i; j++) {
        const other = stars[j];
        const dx = other.x - x;
        const dy = other.displayY - y;
        const square = dx * dx + dy * dy;
        if (square >= linkDistance * linkDistance) continue;
        pen.globalAlpha = (1 - Math.sqrt(square) / linkDistance) * 0.15;
        pen.beginPath();
        pen.moveTo(x, y);
        pen.lineTo(other.x, other.displayY);
        pen.stroke();
      }
      const pulse = Math.sin(time * 0.0012 + phase);
      const radius = Math.max(0.7, size + pulse * 0.32);
      pen.globalAlpha = (light ? 0.28 : 0.42) + 0.16 * pulse;
      if (i % 8 === 0) {
        pen.fillStyle = light ? "#cd5a1a" : "#ffc68f";
        const arm = Math.ceil(radius * 1.6);
        pen.fillRect(Math.round(x) - arm, Math.round(y) - 1, 2 * arm, 2);
        pen.fillRect(Math.round(x) - 1, Math.round(y) - arm, 2, 2 * arm);
      } else {
        pen.fillStyle = light ? "#6551a1" : "#d7ffec";
        pen.beginPath();
        pen.arc(x, y, radius * 0.85, 0, 2 * Math.PI);
        pen.fill();
      }
    }
    pen.globalAlpha = 1;
  }

  function frame(now: number) {
    tick = requestAnimationFrame(frame);
    const step = 1000 / 60;
    const steps = Math.floor((now - previous) / step);
    const interacting = pointer.active && now - lastMove < 600;
    if (steps < (interacting ? 1 : 2)) return;
    previous += steps * step;
    for (let i = 0; i < Math.min(steps, 4); i++) advance();
    draw();
  }

  function sync() {
    cancelAnimationFrame(tick);
    if (document.hidden || !width || !height) return;
    draw();
    if (reduced.matches || paused) return;
    previous = performance.now();
    tick = requestAnimationFrame(frame);
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(180, Math.round((width * height) / 9400));
    stars = Array.from({ length: count }, () => makeStar(width, height));
    sync();
  }

  const size = new ResizeObserver(resize);
  size.observe(canvas);
  const theme = new MutationObserver(sync);
  theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  const events = new AbortController();
  const { signal } = events;
  window.addEventListener("pointermove", move, { passive: true, signal });
  document.documentElement.addEventListener("pointerleave", leave, { signal });
  window.addEventListener("pointercancel", leave, { signal });
  window.addEventListener("blur", leave, { signal });
  document.addEventListener("visibilitychange", sync, { signal });
  reduced.addEventListener("change", sync, { signal });
  return {
    setPaused(value: boolean) {
      paused = value;
      sync();
    },
    dispose() {
      cancelAnimationFrame(tick);
      events.abort();
      theme.disconnect();
      size.disconnect();
    },
  };
}
