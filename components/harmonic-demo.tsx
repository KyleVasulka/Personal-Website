"use client";

import { useEffect, useRef, useState } from "react";

const keys = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B", "C"];
const offsets = [0, 0.7, 1, 1.7, 2, 3, 3.7, 4, 4.7, 5, 5.7, 6, 7];
const presets = [100, 35, 15, 5];

export function HarmonicDemo() {
  const audio = useRef<AudioContext | null>(null);
  const [levels, setLevels] = useState(presets);
  const [playing, setPlaying] = useState(-1);
  const timer = useRef(0);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      void audio.current?.close();
    },
    [],
  );

  function play(index: number) {
    const ctx = (audio.current ??= new AudioContext());
    if (ctx.state === "suspended") void ctx.resume();
    const note = ctx.createOscillator();
    note.frequency.value = 440 * 2 ** ((index - 9) / 12);
    note.setPeriodicWave(
      ctx.createPeriodicWave(new Float32Array(levels.length + 1), new Float32Array([0, ...levels])),
    );
    const envelope = ctx.createGain();
    const start = ctx.currentTime;
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(0.24, start + 0.01);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + 1.7);
    note.connect(envelope).connect(ctx.destination);
    note.start(start);
    note.stop(start + 1.7);
    setPlaying(index);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPlaying(-1), 450);
  }

  const total = levels.reduce((sum, level) => sum + level, 0);
  const points = Array.from({ length: 401 }, (_, x) => {
    const signal = levels.reduce(
      (value, level, n) => value + level * Math.sin((Math.PI * x * (n + 1)) / 100),
      0,
    );
    return `${x},${(50 - (47 * signal) / total).toFixed(2)}`;
  });

  return (
    <section className="demo-section">
      <h2>Play a note</h2>
      <p>
        Try a small version in your browser. Move the sliders, then play the same key again to hear
        how its tone changes.
      </p>
      <div className="synth">
        <div className="synth-top">
          <svg
            className="waveform"
            data-playing={playing !== -1}
            viewBox="0 0 400 100"
            aria-label="Combined waveform"
          >
            <polyline points={points.join(" ")} fill="none" stroke="currentColor" strokeWidth={2} />
          </svg>
          <div className="sliders">
            {levels.map((level, i) => (
              <label key={i}>
                {i === 0 ? "Fundamental" : ["", "2nd harmonic", "3rd harmonic", "4th harmonic"][i]}
                <input
                  type="range"
                  min={i === 0 ? 1 : 0}
                  max={100}
                  value={level}
                  onChange={(e) =>
                    setLevels(levels.map((old, j) => (j === i ? Number(e.target.value) : old)))
                  }
                />
                <span>{level}%</span>
              </label>
            ))}
          </div>
        </div>
        <div className="keyboard">
          {keys.map((key, i) => (
            <button
              key={i}
              type="button"
              className={key.includes("♯") ? "black-key" : "white-key"}
              data-playing={playing === i}
              aria-label={`Play ${key}${i === 12 ? 5 : 4}`}
              style={{ left: `${offsets[i] * 12.5}%` }}
              onPointerDown={(e) => {
                if (e.button === 0) play(i);
              }}
              onClick={(e) => {
                if (e.detail === 0) play(i);
              }}
            >
              {key}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
