"use client";

import { useEffect, useRef } from "react";

// Water-and-paws texture for the empty space on both sides of the centred column.
// At rest the side space is a quiet grid of faint dots (a character grid).
// Moving the pointer through it, or the cat stepping on it, drops a stone in water: round ripples
// spread outward with smooth damping and cross each other, written in small characters
// (. : - = + * o 0 # @) that brighten with the wave height and fade back to the dots.
// The cat leaves small pixel-dot paw prints (one pad, four toes, like the site's paw cursor),
// alternating left and right, that fade out after a few seconds.
// One fixed canvas behind the page, drawn only outside the column. Idle: no loop.
// Reduced motion or no fine pointer: the faint dots only. No side space: no canvas.
const CW = 8; // character cell width in px
const CH = 13; // character cell height in px
const SIM = 6; // water grid cell in px, square so the rings are round
const COLUMN = 760; // keep in step with max-w-[760px] in app/layout.js
const MIN_SIDE = 36;
const GLYPHS = [".", ":", "-", "=", "+", "*", "o", "0", "#", "@"];
const PRINT_LIFE = 4.5; // seconds

export function SideTexture() {
  const cv = useRef(null);

  useEffect(() => {
    const canvas = cv.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cols = 0, rows = 0, colL = 0, colR = 0, sc = 0, sr = 0, sL = 0, sR = 0;
    let cur = null, prev = null, atlas = null, paws = null;
    let ink = 255, raf = 0, running = false, enabled = false, last = 0;
    let lx = -1, ly = -1, acc = 0;
    let prints = [];

    function readInk() {
      const m = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || [0, 0, 0];
      ink = 0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2] < 128 ? 255 : 0;
    }
    function build() {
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
      // Paw sprites. The shape is the site's paw cursor (a pad and four toe beans), scaled down and
      // sampled onto a 2px dot grid. Four sprites: toes pointing left or right, and mirrored.
      const P = 2; // dot pitch
      const mk = (dir) => {
        const S = 30;
        const big = document.createElement("canvas");
        big.width = big.height = S * 4;
        const b = big.getContext("2d");
        b.scale(4, 4);
        b.translate(S / 2, S / 2);
        b.rotate(dir > 0 ? Math.PI / 2 : -Math.PI / 2);
        b.scale(1.0, 1.0);
        b.translate(-14, -13);
        b.fillStyle = "#fff";
        const el = (cx, cy, rx, ry, rot) => { b.beginPath(); b.ellipse(cx, cy, rx, ry, (rot * Math.PI) / 180, 0, Math.PI * 2); b.fill(); };
        el(14, 19.5, 6.2, 5.2, 0);
        el(4.4, 11.2, 2.9, 3.6, -26); el(9.6, 4.6, 2.9, 3.7, -8); el(18.4, 4.6, 2.9, 3.7, 8); el(23.6, 11.2, 2.9, 3.6, 26);
        const src = b.getImageData(0, 0, S * 4, S * 4).data;
        const out = document.createElement("canvas");
        out.width = Math.ceil(S * dpr); out.height = Math.ceil(S * dpr);
        const o = out.getContext("2d");
        o.scale(dpr, dpr);
        o.fillStyle = `rgb(${ink},${ink},${ink})`;
        for (let y = 0; y < S; y += P) {
          for (let x = 0; x < S; x += P) {
            const px = (Math.floor((y + P / 2) * 4) * S * 4 + Math.floor((x + P / 2) * 4)) * 4 + 3;
            if (src[px] > 128) o.fillRect(x, y, P - 0.3, P - 0.3);
          }
        }
        return { c: out, size: S };
      };
      paws = { 1: mk(1), "-1": mk(-1) };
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
      sc = Math.ceil(vw / SIM); sr = Math.ceil(vh / SIM);
      sL = Math.floor(side / SIM); sR = Math.ceil((vw - side) / SIM);
      cur = new Float32Array(sc * sr);
      prev = new Float32Array(sc * sr);
      prints = [];
      readInk(); build();
      draw();
    }

    function draw() {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const gw = atlas[0].width, gh = atlas[0].height;
      for (let y = 0; y < rows; y++) {
        const sy = Math.min(sr - 1, Math.floor((y * CH + CH / 2) / SIM));
        for (let x = 0; x < cols; x++) {
          if (x >= colL && x < colR) { x = colR - 1; continue; }
          const h = cur[sy * sc + Math.min(sc - 1, Math.floor((x * CW + CW / 2) / SIM))];
          const k = Math.min(1, Math.max(0, Math.abs(h) - 0.04) * 2.4);
          if (k < 0.03 && (x & 1)) continue; // at rest only every second cell carries a dot
          const n = k < 0.03 ? 0 : 1 + Math.min(GLYPHS.length - 2, Math.floor(k * (GLYPHS.length - 1)));
          ctx.drawImage(atlas[n], Math.round(x * CW * dpr), Math.round(y * CH * dpr), gw, gh);
        }
      }
      for (const p of prints) {
        const s = paws[p.dir];
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life / PRINT_LIFE)) * 0.7;
        ctx.drawImage(s.c, Math.round((p.x - s.size / 2) * dpr), Math.round((p.y - s.size / 2) * dpr));
      }
      ctx.globalAlpha = 1;
    }

    function step() {
      let energy = 0;
      const damp = 0.958;
      for (let y = 1; y < sr - 1; y++) {
        for (let pass = 0; pass < 2; pass++) {
          const a = pass ? Math.max(1, sR) : 1, b = pass ? sc - 1 : Math.min(sc - 1, sL + 1);
          for (let x = a; x < b; x++) {
            const i = y * sc + x;
            prev[i] = ((cur[i - 1] + cur[i + 1] + cur[i - sc] + cur[i + sc]) / 2 - prev[i]) * damp;
          }
        }
      }
      const t = prev; prev = cur; cur = t;
      for (let y = 0; y < sr; y++) {
        for (let x = 0; x < sc; x++) {
          if (x > sL + 1 && x < sR - 1) { x = sR - 2; continue; }
          energy += Math.abs(cur[y * sc + x]);
        }
      }
      const now = performance.now();
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      prints = prints.filter((p) => (p.life -= dt) > 0);
      return energy + prints.length * 5;
    }
    function loop() {
      const energy = step();
      draw();
      if (energy > 2) raf = requestAnimationFrame(loop);
      else { running = false; last = 0; cur.fill(0); prev.fill(0); prints = []; draw(); }
    }
    function kick() {
      if (!enabled) return;
      const before = ink;
      readInk(); // follows a theme change between moves
      if (ink !== before) build();
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }
    // A stone dropped in the water: a small smooth dip that the wave then carries outward as rings.
    function drop(px, py, amp) {
      const cx = Math.floor(px / SIM), cy = Math.floor(py / SIM), R = 3;
      for (let dy = -R; dy <= R; dy++) {
        for (let dx = -R; dx <= R; dx++) {
          const x = cx + dx, y = cy + dy;
          if (x < 1 || y < 1 || x >= sc - 1 || y >= sr - 1) continue;
          const d = Math.hypot(dx, dy);
          if (d > R + 0.3) continue;
          cur[y * sc + x] -= amp * 0.5 * (1 + Math.cos((Math.PI * d) / (R + 0.5)));
        }
      }
    }
    const inColumn = (px, pad = 0) => px >= colL * CW - pad && px < colR * CW + pad;

    function onMove(e) {
      if (!enabled) return;
      if (inColumn(e.clientX)) { lx = -1; return; }
      if (lx >= 0) {
        acc += Math.hypot(e.clientX - lx, e.clientY - ly);
        if (acc > 16) { drop(e.clientX, e.clientY, Math.min(0.9, 0.3 + acc / 90)); acc = 0; kick(); }
      } else { drop(e.clientX, e.clientY, 0.5); acc = 0; kick(); }
      lx = e.clientX; ly = e.clientY;
    }
    function onStep(e) {
      if (!enabled) return;
      const { x, y, dir, paw, fast } = e.detail;
      const py = y + (paw ? 4 : -4); // left and right paws sit either side of her line of walking
      if (inColumn(x, 14)) return;
      prints.push({ x, y: py, dir: dir > 0 ? 1 : -1, life: PRINT_LIFE });
      if (prints.length > 40) prints.shift();
      drop(x, py, fast ? 1.5 : 1.2);
      kick();
    }

    resize();
    window.addEventListener("resize", resize);
    if (!reduce && fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("cat:step", onStep);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("cat:step", onStep);
    };
  }, []);

  return <canvas ref={cv} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 hidden" data-side-texture="" />;
}
