// Positions are native pixels in the two 1838 × 856 panoramas. Only the lower
// right area needs repainting. All the poses use the same 12 fps clock.
type Pen = CanvasRenderingContext2D;
const fps = 12;
const cycle = 9 * fps;
const strikes = [2, 5, 7, 10, 13, 16, 20, 23, 26, 28, 36, 39, 42, 44, 47, 50, 54, 56, 59, 62, 66, 69, 72, 76, 81];

function polygon(ctx: Pen, color: string, ...points: number[]) {
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function glow(ctx: Pen, x: number, y: number, size: number, color: string) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, color.slice(0, 7) + "00");
  ctx.fillStyle = gradient;
  ctx.fillRect(x - size, y - size, size * 2, size * 2);
}

function heart(ctx: Pen, x: number, y: number, scale: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#ff756d";
  ctx.fillRect(-3, -4, 2, 1);
  ctx.fillRect(1, -4, 2, 1);
  ctx.fillRect(-4, -3, 8, 3);
  for (let i = 0; i < 4; i++) ctx.fillRect(i - 3, i, 7 - i * 2, 1);
  ctx.fillStyle = "#fff5bf";
  ctx.fillRect(-3, -3, 1, 1);
  ctx.restore();
}

// Each press reveals one token. The screen's row offsets follow the angle
// of the lid, keeping the individual pixels horizontal.
const code = [
  [0, 10, 6, 12, 4],
  [4, 6, 12, 9],
  [4, 9, 6, 3, 6],
  [8, 5, 8, 4, 5],
  [8, 7, 3, 5, 7],
  [4, 4, 9, 7],
  [0, 3, 6],
];
const syntax = ["#ffad86", "#9edfff", "#ffdf9b", "#bcb5ff", "#8efedb"];

function laptop(ctx: Pen, frame: number, typed: number, day: boolean) {
  const success = frame >= 82 && frame < 103;
  polygon(ctx, "#251735", 6, 9, 60, 9, 80, 54, 24, 56);
  polygon(ctx, day ? "#31315b" : "#232243", 8, 11, 58, 11, 76, 52, 25, 53);
  polygon(ctx, "#d7b5ff1c", 9, 11, 58, 11, 62, 21, 36, 45);
  glow(ctx, 44, 35, 39, success ? "#ff738c55" : "#86b7ff27");
  if (success) {
    heart(ctx, 41, 31, frame === 82 || frame === 102 ? 2 : 3);
    return;
  }
  let token = 0;
  for (const [i, [indent, ...line]] of code.entries()) {
    let x = 14 + i * 2 + indent;
    const y = 15 + i * 5;
    for (const width of line) {
      if (token === typed) {
        if (frame % 10 < 7) {
          ctx.fillStyle = "#fff8dc";
          ctx.fillRect(x, y - 1, 2, 4);
        }
        return;
      }
      ctx.fillStyle = syntax[(token + i) % syntax.length];
      ctx.fillRect(x, y, width, 2);
      x += width + 2;
      token++;
    }
  }
}

function typing(ctx: Pen, art: HTMLImageElement, frame: number, day: boolean) {
  ctx.save();
  ctx.translate(1330, 510);
  const typed = strikes.filter((t) => t <= frame).length;
  // The foreground sleeve is already painted. End the animated layer along
  // its actual cuff and upper edge so that there is only one arm silhouette.
  ctx.clip(new Path2D("M0 0 H94 V34 L91 44 V51 H81 L75 52 71 55 69 58 68 63 V64 H54 L28 57 H0 Z"));

  // Each finger returns to the same key at the instant of its strike.
  const next = strikes[typed] ?? Infinity;
  const lift = next - frame === 1 ? 4 : next - frame === 2 ? 2 : 0;
  const left = typed % 2 === 0 ? lift : 0;
  const right = typed % 2 === 1 ? lift : 0;
  const digit = [1, 2, 0, 1, 3, 2][Math.floor(typed / 2) % 6];

  const ink = day ? "#683024" : "#2e1023";
  const shade = day ? "#e99363" : "#c94b35";
  const skin = day ? "#ffc292" : "#f38364";
  const light = day ? "#fff8d3" : "#ffcb83";

  // Clear the old fingers behind the keys without touching the rim of the lid.
  ctx.drawImage(art, 1411, 546, 8, 4, 78, 42, 14, 10);
  polygon(ctx, "#140e23", 28, 56, 90, 50, 88, 65, 55, 63);
  polygon(ctx, "#665375", 34, 56, 68, 53, 76, 60, 55, 61);
  ctx.fillStyle = "#2e2443";
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(40 + i * 6, 56 - Math.floor(i / 2), 5, 2);
    ctx.fillRect(49 + i * 6, 59 - Math.floor(i / 2), 5, 2);
  }
  laptop(ctx, frame, frame >= 103 ? 0 : typed, day);

  // Right hand, palm down. The wrist comes from behind the torso. The pinky
  // is farthest away, the index reaches left and the thumb faces the space bar.
  const back = 42 - Math.round(right / 4);
  polygon(ctx, ink, 73, 48, 80, back, 85, back, 94, 46, 94, 55, 75, 55);
  polygon(ctx, shade, 75, 48, 81, back + 1, 85, back + 1, 94, 47, 94, 53, 74, 53);
  for (let i = 3; i >= 0; i--) {
    const bend = i === digit ? right : Math.floor(right / 3);
    ctx.save();
    ctx.translate(70 + 3 * i, 55 - 2 * i);
    const arch = -7 - Math.round(bend * 0.67);
    polygon(ctx, ink, 12, -6, 7, arch - 1, 4, arch, 0, -4 - bend, -1, -bend, 3, -bend, 6, arch + 5, 12, -3);
    polygon(ctx, shade, 12, -5, 7, arch, 4, arch + 1, 1, -4 - bend, 0, -1 - bend, 2, -1 - bend, 6, arch + 4, 12, -4);
    polygon(ctx, skin, 12, -5, 7, arch, 4, arch + 1, 1, -3 - bend, 5, arch + 3, 12, -4);
    polygon(ctx, light, 10, arch + 1, 6, arch, 3, arch + 2, 7, arch + 1);
    ctx.restore();
  }
  polygon(ctx, skin, 85, 47, 85, back + 1, 87, back + 2, 93, 47, 93, 51, 85, 50, 81, 49);
  polygon(ctx, light, 82, back + 1, 86, back + 1, 92, 46, 85, back + 3);
  polygon(ctx, ink, 73, 55, 77, 51, 83, 50, 87, 52, 83, 55);
  polygon(ctx, skin, 75, 54, 78, 51, 84, 50, 86, 52, 82, 54);

  // Anchor the near palm at the cuff. Let the fingers rock independently
  // from the knuckles, with a smaller movement across the back of the hand.
  const top = 44 - Math.round(left / 2);
  polygon(ctx, ink, 48, 55, 56, top, 62, top - 2, 69, 44, 78, 51, 71, 65, 62, 63, 56, 56);
  polygon(ctx, shade, 50, 55, 57, top + 1, 63, top, 76, 51, 69, 63, 63, 61, 56, 55);
  polygon(ctx, skin, 52, 53, 58, top, 64, top, 75, 51, 68, 60, 62, 58);
  polygon(ctx, light, 60, top + 1, 65, top, 71, 47, 64, top + 3);
  for (let i = 0; i < 4; i++) {
    const bend = i === digit ? left : Math.floor(left / 3);
    ctx.save();
    ctx.translate(62 - i * 3, 44 + i * 3);
    const arch = -Math.round(bend / 2);
    polygon(ctx, ink, 4, 0, -1, arch - 2, -5, arch, -9, 5 - bend, -9, 8 - bend, -6, 8 - bend, -3, arch + 4, 2, 5);
    polygon(ctx, skin, 3, 1, -1, arch, -5, arch + 2, -8, 6 - bend, -6, 6 - bend, -3, arch + 3, 3, 4);
    polygon(ctx, light, 2, 0, -2, arch - 1, -6, arch + 2, -7, 4 - bend, -2, arch + 1);
    ctx.restore();
  }
  if (frame === strikes[typed - 1]) glow(ctx, typed % 2 ? 55 : 76, 53, 12, "#ffdb8938");
  ctx.restore();
}

function robot(ctx: Pen, frame: number, day: boolean, focused: boolean) {
  const delighted = focused || (frame >= 85 && frame < 103);
  const blink = [15, 16, 55, 59, 60, 83, 103].includes(frame);
  const gaze = frame > 28 && frame < 79 ? -3 : 0;
  ctx.fillStyle = day ? "#30262d" : "#110e1a";
  ctx.fillRect(1585, 530, 29, 22);
  for (const x of [1593, 1607]) {
    glow(ctx, x + gaze, 541, 10, blink ? "#ff73092b" : "#ff670978");
    ctx.fillStyle = "#ffae33";
    if (delighted) {
      ctx.fillRect(x - 5, 540, 3, 5);
      ctx.fillRect(x + 2, 540, 3, 5);
      ctx.fillStyle = "#fff8bd";
      ctx.fillRect(x - 3, 537, 6, 4);
    } else if (blink) {
      ctx.fillRect(x - 3 + gaze, 543, 7, 2);
    } else {
      ctx.fillRect(x - 2 + gaze, 535, 5, 12);
      ctx.fillStyle = "#fff8cc";
      ctx.fillRect(x - 1 + gaze, 536, 3, 10);
    }
  }
  const pulse = 0.5 + 0.5 * Math.cos((frame * Math.PI) / (delighted ? 6 : 18));
  glow(ctx, 1629, 486, 12 + pulse * 12, "#ffbd3277");
  ctx.fillStyle = "#fffcc9";
  ctx.fillRect(1627, 483, 4, 4);
  if (delighted && !focused) {
    ctx.globalAlpha = Math.min(1, (103 - frame) / 5);
    heart(ctx, 1629, 469 - (frame - 85), 2);
    ctx.globalAlpha = 1;
  }
}

// The neck stays behind the hood. The head pivots toward the laptop in
// increments, with a longer glance up between typing sequences.
function nod(ctx: Pen, art: HTMLImageElement, frame: number) {
  let tilt = Math.min(frame, 8);
  if (frame >= 30) tilt = 5;
  if (frame >= 36) tilt = 7;
  if (frame >= 74) tilt = Math.min(9, Math.max(0, 93 - frame));
  if (!tilt) return;
  ctx.save();
  ctx.translate(1420, 390);
  const head = new Path2D(
    "M -1 49 L 4 42 -3 32 5 24 8 27 10 14 22 20 22 10 33 16 40 13 41 6 48 13 59 16 56 10 61 10 67 22 72 22 84 29 85 38 83 37 86 52 83 52 82 59 78 63 70 81 55 84 44 86 36 85 27 91 21 88 15 75 15 61 7 58 5 52 -1 52Z",
  );
  // The sky just behind the outline and jaw is uncovered as the head lowers.
  ctx.save();
  ctx.clip(head);
  ctx.drawImage(art, 1410, 390, 6, 91, -3, 0, 44, 91);
  ctx.drawImage(art, 1507, 390, 4, 91, 41, 0, 45, 91);
  ctx.restore();
  ctx.translate(48, 81);
  ctx.rotate(-tilt * 0.012);
  ctx.translate(-48, -81);
  ctx.clip(head);
  ctx.drawImage(art, 1405, 390, 110, 94, -15, 0, 110, 94);
  ctx.restore();
}

const flock = [
  [0, 0, 8],
  [24, 16, 9],
  [55, 11, 8],
  [36, 34, 5],
  [78, 28, 7],
  [-5, 36, 7],
];

// Reconstruct the sky exposed by the flight path once per illustration.
// Each strip blends its left and right edges, preserving the sunset bands.
function skyBehindFlock(art: HTMLImageElement) {
  const sky = document.createElement("canvas");
  sky.width = 110;
  sky.height = 60;
  const ctx = sky.getContext("2d")!;
  for (const [x, y, width, height] of [
    [1420, 318, 21, 13],
    [1441, 328, 50, 13],
    [1444, 341, 29, 9],
    [1487, 345, 20, 11],
    [1418, 352, 21, 13],
  ]) {
    ctx.globalAlpha = 1;
    ctx.drawImage(art, x - 1, y, 1, height, x - 1410, y - 310, width, height);
    for (let col = 0; col < width; col++) {
      ctx.globalAlpha = col / width;
      ctx.drawImage(art, x + width, y, 1, height, x - 1410 + col, y - 310, 1, height);
    }
  }
  return sky;
}

function birds(ctx: Pen, frame: number, day: boolean) {
  const phase = (frame + 54) % (2 * cycle);
  const x = 1562 - Math.round(phase * 2.4);
  const y = 300 + Math.round(33 * Math.sin(phase * 0.015));
  ctx.globalAlpha = Math.min(1, phase / 22, (2 * cycle - phase) / 36) * 0.82;
  ctx.fillStyle = day ? "#443441" : "#311536";
  for (const [i, [dx, dy, span]] of flock.entries()) {
    const beat = frame + 5 * i;
    const wing = beat % 36 < 24 ? Math.sin((beat * Math.PI) / 6) : 0;
    const center = x + dx + Math.round(Math.sin((beat * Math.PI) / 108) * 6);
    const baseline = y + dy + Math.round(Math.cos((beat * Math.PI) / 54) * 5 + wing * 1.5);
    ctx.fillRect(center - 2, baseline, 4, 3);
    for (let j = 1; j <= span; j++) {
      const height = Math.round(2 * Math.sin((Math.PI * j) / span) + j * (0.3 + 0.62 * wing));
      ctx.fillRect(center - j, baseline - height, 2, 2);
      ctx.fillRect(center + j, baseline - height, 2, 2);
    }
  }
  ctx.globalAlpha = 1;
}

function valley(ctx: Pen, frame: number, day: boolean) {
  // Strips of sunlight catch successive ripples along the bends in the river.
  const time = (frame * Math.PI) / cycle;
  for (const [x, y] of [
    [1239, 551],
    [1113, 589],
    [1229, 623],
    [1128, 663],
    [1109, 699],
    [1103, 730],
  ]) {
    for (let i = 0; i < 5; i++) {
      const phase = time * (5 + (i % 3)) + i * 4 + y;
      const width = Math.round(7 + Math.sin(phase) * 6);
      ctx.fillStyle = day ? "#ffffff" : "#ffef9c";
      ctx.globalAlpha = 0.42 + 0.38 * Math.sin(phase);
      ctx.fillRect(x + Math.round(10 * Math.cos(phase) - width / 2), y + 2 * i, width, (i % 2) + 1);
    }
  }

  // Fireflies in the grass at dusk, drifting pollen in daylight.
  for (let i = 0; i < 22; i++) {
    const phase = i * 13 + time;
    const x = Math.round(1310 + i * 23 + 32 * Math.sin(phase) + 9 * Math.cos(time * 4 + i));
    const y = Math.round(730 - i * 7 + 52 * Math.cos(phase * 2) + 26 * Math.sin(time * 3 + i));
    ctx.globalAlpha = Math.max(0, Math.sin(phase * 3 + i));
    if (!day) glow(ctx, x, y, 10, "#ff9a30ad");
    ctx.fillStyle = day ? "#fffde1" : "#ffea7f";
    ctx.fillRect(x - 1, y - 1, i % 2 ? 3 : 4, 3);
  }
  ctx.globalAlpha = 1;
}

export function animateValley(layer: HTMLElement) {
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const companion = layer.querySelector(".companion")!;
  const layers = Array.from(layer.querySelectorAll<HTMLElement>(".artwork")).map((el) => ({
    art: el.querySelector("img")!,
    ctx: el.querySelector("canvas")!.getContext("2d"),
    sky: null as HTMLCanvasElement | null,
    day: el.classList.contains("morning"),
  }));
  const sunrise = getComputedStyle(layer.querySelector(".morning")!);
  let timer = 0;
  let frame = 0;
  let visible = false;
  let paused = false;

  function paint() {
    const light = Number(sunrise.opacity);
    const focused = companion.matches(":hover, :focus-within");
    const pose = frame % cycle;
    for (const layer of layers) {
      const { ctx, art, day } = layer;
      if (!ctx || !art.complete || !art.naturalWidth) continue;
      if (!paused && (day ? light === 0 : light === 1)) continue;
      ctx.setTransform(1, 0, 0, 1, -798, -200);
      ctx.clearRect(798, 200, 1040, 600);
      layer.sky ??= skyBehindFlock(art);
      ctx.drawImage(layer.sky, 1410, 310);
      birds(ctx, frame, day);
      nod(ctx, art, pose);
      typing(ctx, art, pose, day);
      robot(ctx, pose, day, focused);
      valley(ctx, frame, day);
    }
  }

  function sync() {
    window.clearInterval(timer);
    if (!motion.matches) {
      for (const { ctx } of layers) ctx?.clearRect(798, 200, 1040, 600);
    } else if (visible && !document.hidden) {
      paint();
      if (!paused) {
        timer = window.setInterval(() => {
          frame = (frame + 1) % (2 * cycle);
          paint();
        }, 1000 / fps);
      }
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(layer);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  return {
    setPaused(value: boolean) {
      paused = value;
      sync();
    },
    dispose() {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      window.clearInterval(timer);
    },
  };
}
