"use client";

import { useEffect, useRef } from "react";
import { useBackgroundMotion } from "./history-particle-field";

// The cover image underneath is the first frame. It remains visible on
// reduced-motion devices, slow connections, or if autoplay is unavailable.
export function ProjectLoop({ slug }: { slug: string }) {
  const player = useRef<HTMLVideoElement>(null);
  const { paused } = useBackgroundMotion();

  useEffect(() => {
    const video = player.current!;
    if (paused) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    function sync() {
      if (!inView || document.hidden || reduced.matches) {
        video.pause();
        return;
      }
      if (!video.hasAttribute("src")) video.src = `/motion/${slug}.mp4`;
      video.muted = true;
      video.play().catch(() => {
        // Pausing a loading video can reject its pending play request.
        if (video.paused) video.removeAttribute("data-ready");
      });
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.25;
        sync();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [paused, slug]);

  return (
    <video
      className="project-loop"
      ref={player}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      tabIndex={-1}
      onPlaying={(event) => event.currentTarget.setAttribute("data-ready", "")}
      onError={(event) => event.currentTarget.removeAttribute("data-ready")}
    />
  );
}
