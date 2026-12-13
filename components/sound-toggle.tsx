"use client";

import { useEffect, useRef, useState } from "react";

// A quiet, looping progression. Schedule in audio time so the notes stay in
// rhythm even when the main thread is painting a transition.
const chords = [
  [50, 57, 61, 66, 69],
  [45, 52, 59, 61, 68],
  [47, 54, 57, 62, 66],
  [43, 50, 57, 59, 66],
];
const melody = [3, 4, 2, 1, 3, 2, 4, 3];

function startMusic() {
  const audio = new AudioContext();
  const output = audio.createGain();
  output.gain.value = 0.32;
  output.connect(audio.destination);
  const echo = audio.createDelay();
  echo.delayTime.value = 0.72;
  const feedback = audio.createGain();
  feedback.gain.value = 0.25;
  echo.connect(feedback).connect(echo);
  feedback.connect(output);

  function note(midi: number, start: number, length: number, volume: number) {
    const oscillator = audio.createOscillator();
    oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + (length > 4 ? 0.85 : 0.025));
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    oscillator.connect(gain);
    gain.connect(output);
    gain.connect(echo);
    oscillator.start(start);
    oscillator.stop(start + length);
  }

  let beat = 0;
  let time = audio.currentTime;
  function schedule() {
    while (time < audio.currentTime + 1) {
      const chord = chords[Math.floor(beat / 8) % chords.length];
      if (beat % 8 === 0) {
        chord.forEach((pitch) => note(pitch, time, 7, 0.16));
      }
      if (beat % 3 !== 2) note(chord[melody[beat % 8]] + 12, time, 3.8, 0.085);
      time += 0.6;
      beat++;
    }
  }
  schedule();
  const timer = window.setInterval(schedule, 400);
  function onVisibilityChange() {
    if (document.hidden) void audio.suspend();
    else void audio.resume();
  }
  document.addEventListener("visibilitychange", onVisibilityChange);
  return () => {
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.clearInterval(timer);
    output.gain.setTargetAtTime(0, audio.currentTime, 0.04);
    window.setTimeout(() => void audio.close(), 250);
  };
}

export function SoundToggle() {
  const stop = useRef<(() => void) | null>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => () => stop.current?.(), []);

  function toggle() {
    if (stop.current) {
      stop.current();
      stop.current = null;
    } else {
      stop.current = startMusic();
    }
    setPlaying(!!stop.current);
  }

  return (
    <button
      type="button"
      className="sound"
      title="Ambient music"
      aria-pressed={playing}
      onClick={toggle}
    >
      <span className="equalizer" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      Sound {playing ? "on" : "off"}
    </button>
  );
}
