"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { animateValley } from "@/lib/valley-animation";
import { MotionToggle, useBackgroundMotion } from "./history-particle-field";
import { Pixels } from "./pixel-art";

const notes = [
  { message: "Want to play a tune?", title: "Harmonic Piano", url: "/projects/harmonic-piano" },
  { message: "Up for a story?", title: "Manga Library", url: "/manga" },
  {
    message: "Meet my ancestors!",
    title: "VEX Robotics",
    url: "/projects/vex-robotics-world-champion",
  },
];

function Companion() {
  const [visit, setVisit] = useState(-1);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const note = notes[visit];

  return (
    <div
      className="companion"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        aria-label="Ask the robot for a project"
        aria-expanded={open}
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          if (!open) setVisit((visit + 1) % notes.length);
          setOpen(!open);
        }}
        type="button"
      >
        <Pixels shape="heart" />
      </button>
      {open && (
        <Link className="bubble" href={note.url}>
          {note.message}
          <strong>
            {note.title} <ArrowUpRight size={15} />
          </strong>
        </Link>
      )}
    </div>
  );
}

export function Landscape() {
  const scene = useRef<HTMLDivElement>(null);
  const animation = useRef<ReturnType<typeof animateValley> | null>(null);
  const { paused } = useBackgroundMotion();
  useEffect(() => {
    const layer = scene.current!;
    const hero = layer.closest("section")!;
    animation.current = animateValley(layer);
    const active = matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");

    function move(event: PointerEvent) {
      if (!active.matches || event.pointerType !== "mouse" || layer.dataset.paused === "true")
        return;
      const { width, height, top } = hero.getBoundingClientRect();
      layer.style.transform = `translate(${(0.5 - event.clientX / width) * 12}px, ${(0.5 - (event.clientY - top) / height) * 10}px)`;
    }
    function clear() {
      layer.style.transform = "";
    }
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", clear);
    active.addEventListener("change", clear);
    return () => {
      animation.current?.dispose();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", clear);
      active.removeEventListener("change", clear);
    };
  }, []);

  useEffect(() => animation.current?.setPaused(paused), [paused]);

  return (
    <div className="landscape">
      <div ref={scene} className="panorama" data-paused={paused}>
        <div className="valley" aria-hidden="true">
          {["sunset", "morning"].map((time) => (
            <div key={time} className={`artwork ${time}`}>
              <Image alt="" fill src={`/art/${time}.webp`} unoptimized loading="eager" />
              <canvas width={1040} height={600} />
            </div>
          ))}
        </div>
        <div className="lights" aria-hidden="true">
          {Array.from({ length: 25 }, (_, i) => (
            <i
              key={i}
              style={{
                left: `${(i * 43 + 6) % 93}%`,
                top: `${(i * 11 + 12) % 28}%`,
                animationDelay: `-${i * 0.6}s`,
              }}
            />
          ))}
          <span className="meteor" />
        </div>
        {[
          [68.4, 59.7],
          [66.9, 64.4],
          [60.4, 68.8],
          [66.3, 73.4],
          [60.1, 85.2],
        ].map(([x, y], i) => (
          <Pixels
            key={x}
            shape="star"
            className="shimmer"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              animationDelay: `-${i * 1.65}s`,
            }}
          />
        ))}
        <Companion />
      </div>
      <MotionToggle />
    </div>
  );
}
