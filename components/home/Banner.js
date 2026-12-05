"use client";

import { useEffect, useRef } from "react";

// A colourful pixel-art sky. Every pixel is a live cell: move over it (or touch it) and it
// lights up and sends a ripple through its neighbours, then fades back smoothly.
// The loop only runs hard while something is moving; at rest it just drifts slowly.
const CELL = 8;
const PALETTE = [
  [20, 18, 54], [38, 32, 96], [66, 44, 140], [108, 56, 160], [160, 62, 150],
  [214, 82, 128], [244, 124, 104], [252, 176, 100], [255, 222, 150], [255, 244, 214],
];

function hash(x, y) {
  let h = x * 374761393 + y * 668265263;
  h = (h ^ (h >> 13)) * 1274126177;
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y) {
  return vnoise(x, y) * 0.55 + vnoise(x * 2.1, y * 2.1) * 0.3 + vnoise(x * 4.3, y * 4.3) * 0.15;
}

export function Banner({ className = "" }) {
  const wrap = useRef(null);
  const cv = useRef(null);

  useEffect(() => {
    const el = wrap.current;
    const canvas = cv.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0, rows = 0, base = null, glow = null, cur = null, prev = null;
    let raf = 0, running = false, drift = 0, lastDrift = -1e9;

    function paintBase(t) {
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const n = fbm(x / 16 + t * 0.00003, y / 7 + 2);
          const band = 1 - y / rows;
          const v = n * 0.75 + band * 0.45 - 0.12;
          base[y * cols + x] = Math.max(0, Math.min(PALETTE.length - 1, Math.floor(v * PALETTE.length)));
        }
      }
    }

    function draw() {
      ctx.fillStyle = "#050507";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = y * cols + x;
          const c = PALETTE[base[i]];
          const w = Math.min(1, Math.abs(cur[i]) * 0.6 + glow[i]);
          // Glow pushes the pixel to a brighter colour of the palette, with a touch of white.
          const t = PALETTE[Math.min(PALETTE.length - 1, base[i] + 4)];
          const r = c[0] + (t[0] - c[0]) * w + (255 - t[0]) * w * 0.25;
          const g = c[1] + (t[1] - c[1]) * w + (255 - t[1]) * w * 0.25;
          const b = c[2] + (t[2] - c[2]) * w + (255 - t[2]) * w * 0.25;
          const s = CELL - (w > 0.02 ? 1 + w * 3 : 0);
          const o = (CELL - s) / 2;
          ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
          ctx.fillRect(x * CELL + o, y * CELL + o, s, s);
        }
      }
    }

    function step() {
      let energy = 0;
      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {
          const i = y * cols + x;
          const v = ((cur[i - 1] + cur[i + 1] + cur[i - cols] + cur[i + cols]) / 2 - prev[i]) * 0.955;
          prev[i] = v;
        }
      }
      const t = prev; prev = cur; cur = t;
      for (let i = 0; i < cur.length; i++) {
        glow[i] *= 0.93;
        energy += Math.abs(cur[i]) + glow[i];
      }
      return energy;
    }

    function fade() {
      // Reduced motion: no ripple travelling, just a glow that fades.
      let energy = 0;
      for (let i = 0; i < glow.length; i++) {
        cur[i] = 0;
        glow[i] *= 0.9;
        energy += glow[i];
      }
      return energy;
    }

    function loop(t) {
      const energy = reduce ? fade() : step();
      if (!reduce && t - lastDrift > 130) {
        lastDrift = t;
        paintBase(t);
      }
      draw();
      if (energy > 0.4) raf = requestAnimationFrame(loop);
      else running = false, start(true);
    }

    function start(idle) {
      if (idle) {
        // At rest: slow drift, a few frames a second.
        if (reduce) return;
        clearTimeout(drift);
        drift = setTimeout(() => {
          if (running) return;
          paintBase(performance.now());
          draw();
          start(true);
        }, 140);
        return;
      }
      if (running) return;
      running = true;
      clearTimeout(drift);
      raf = requestAnimationFrame(loop);
    }

    function poke(e) {
      const r = canvas.getBoundingClientRect();
      const cx = Math.floor((e.clientX - r.left) / CELL);
      const cy = Math.floor((e.clientY - r.top) / CELL);
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const x = cx + dx, y = cy + dy;
          if (x < 1 || y < 1 || x >= cols - 1 || y >= rows - 1) continue;
          const d = Math.hypot(dx, dy);
          if (d > 2.4) continue;
          const f = 1 - d / 2.6;
          glow[y * cols + x] = Math.max(glow[y * cols + x], f);
          cur[y * cols + x] += f * 0.7;
        }
      }
      start(false);
    }

    function size() {
      const w = el.clientWidth, h = el.clientHeight;
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      canvas.width = cols * CELL;
      canvas.height = rows * CELL;
      const n = cols * rows;
      base = new Uint8Array(n);
      glow = new Float32Array(n);
      cur = new Float32Array(n);
      prev = new Float32Array(n);
      paintBase(0);
      draw();
      start(true);
    }

    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);
    canvas.addEventListener("pointermove", poke);
    canvas.addEventListener("pointerdown", poke);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(drift);
      canvas.removeEventListener("pointermove", poke);
      canvas.removeEventListener("pointerdown", poke);
    };
  }, []);

  return (
    <div ref={wrap} className={`relative w-full ${className}`}>
      <canvas ref={cv} aria-hidden="true" className="absolute inset-0 block h-full w-full cursor-crosshair [image-rendering:pixelated] [touch-action:pan-y]" />
    </div>
  );
}
