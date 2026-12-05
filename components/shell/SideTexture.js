"use client";

import { useEffect, useRef } from "react";

// Character-grid ripple for the empty space on both sides of the centred column.
// At rest the side space is a quiet grid of faint dots. Move the pointer through it and a wave
// travels outward from the cursor, written in small characters (. : - = + * o 0 @) that brighten
// with the wave and fade back to the faint dots. Scrolling does nothing here.
// One fixed canvas behind the page, drawn only outside the column. Idle: no loop.
// Reduced motion or no fine pointer: the faint dots only. No side space: no canvas.
const CW = 8; // cell width in px
const CH = 13; // cell height in px
const COLUMN = 760; // keep in step with max-w-[760px] in app/layout.js
const MIN_SIDE = 36;
const GLYPHS = [".", ":", "-", "=", "+", "*", "o", "0", "#", "@"];

export function SideTexture() {
  const cv = useRef(null);

  useEffect(() => {
    const canvas = cv.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cols = 0, rows = 0, colL = 0, colR = 0, cur = null, prev = null;
    let atlas = null, ink = 255, bg = "#000";
    let raf = 0, running = false, enabled = false, lx = -1, ly = -1;

    function readInk() {
      const m = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || [0, 0, 0];
      const lum = 0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2];
      ink = lum < 128 ? 255 : 0;
      bg = `rgb(${m[0] | 0},${m[1] | 0},${m[2] | 0})`;
    }
    function buildAtlas() {
      // One small image per glyph, drawn once, so a frame only copies images.
      atlas = GLYPHS.map((g, n) => {
        const c = document.createElement("canvas");
        c.width = Math.ceil(CW * dpr); c.height = Math.ceil(CH * dpr);
        const x = c.getContext("2d");
        x.scale(dpr, dpr);
        x.font = '11px ui-monospace, "Geist Mono", Menlo, Consolas, monospace';
        x.textAlign = "center"; x.textBaseline = "middle";
        const a = n === 0 ? 0.1 : 0.22 + (n / (GLYPHS.length - 1)) * 0.65;
        x.fillStyle = `rgba(${ink},${ink},${ink},${a})`;
        x.fillText(g, CW / 2, CH / 2 + (n === 0 ? 2 : 0.5));
        return c;
      });
    }

    function resize() {
      const vw = window.innerWidth, vh = window.innerHeight;
      const side = (vw - Math.min(COLUMN, vw)) / 2;
      enabled = side >= MIN_SIDE;
      canvas.style.display = enabled ? "block" : "none";
      if (!enabled) { cancelAnimationFrame(raf); running = false; return; }
      canvas.width = Math.round(vw * dpr); canvas.height = Math.round(vh * dpr);
      canvas.style.width = vw + "px"; canvas.style.height = vh + "px";
      cols = Math.ceil(vw / CW); rows = Math.ceil(vh / CH);
      colL = Math.floor(side / CW);
      colR = Math.ceil((vw - side) / CW);
      cur = new Float32Array(cols * rows);
      prev = new Float32Array(cols * rows);
      readInk(); buildAtlas();
      draw();
    }

    function draw() {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const gw = atlas[0].width, gh = atlas[0].height;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (x >= colL && x < colR) { x = colR - 1; continue; }
          const quiet = cur[y * cols + x] === 0 && (x & 1);
          if (quiet) continue; // at rest only every second cell carries a dot
          const k = Math.min(1, Math.abs(cur[y * cols + x]) * 2.4);
          const n = k < 0.03 ? 0 : 1 + Math.min(GLYPHS.length - 2, Math.floor(k * (GLYPHS.length - 1)));
          ctx.drawImage(atlas[n], Math.round(x * CW * dpr), Math.round(y * CH * dpr), gw, gh);
        }
      }
    }

    function step() {
      let energy = 0;
      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {
          const i = y * cols + x;
          const v = ((cur[i - 1] + cur[i + 1] + cur[i - cols] + cur[i + cols]) / 2 - prev[i]) * 0.94;
          prev[i] = v;
        }
      }
      const t = prev; prev = cur; cur = t;
      for (let i = 0; i < cur.length; i++) energy += Math.abs(cur[i]);
      return energy;
    }
    function loop() {
      const energy = step();
      draw();
      if (energy > 0.3) raf = requestAnimationFrame(loop);
      else { running = false; cur.fill(0); prev.fill(0); draw(); }
    }
    function kick() {
      if (!enabled) return;
      const before = ink;
      readInk(); // follows a theme change between moves
      if (ink !== before) buildAtlas();
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }
    function poke(cx, cy, strength) {
      const R = 3;
      for (let dy = -R; dy <= R; dy++) {
        for (let dx = -R; dx <= R; dx++) {
          const x = cx + dx, y = cy + dy;
          if (x < 1 || y < 1 || x >= cols - 1 || y >= rows - 1) continue;
          const d = Math.hypot(dx, dy * 1.6);
          if (d > R) continue;
          const i = y * cols + x;
          cur[i] = Math.min(1.2, cur[i] + (1 - d / (R + 0.5)) * strength);
        }
      }
    }
    function onMove(e) {
      if (!enabled) return;
      const cx = Math.floor(e.clientX / CW), cy = Math.floor(e.clientY / CH);
      if (cx >= colL && cx < colR) { lx = -1; return; }
      if (lx >= 0) {
        const n = Math.min(10, Math.ceil(Math.hypot(cx - lx, cy - ly) / 2));
        for (let k = 1; k <= n; k++) poke(Math.round(lx + ((cx - lx) * k) / n), Math.round(ly + ((cy - ly) * k) / n), 0.13);
      } else poke(cx, cy, 0.3);
      lx = cx; ly = cy;
      kick();
    }

    resize();
    window.addEventListener("resize", resize);
    if (!reduce && fine) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={cv} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 hidden" data-side-texture="" />;
}
