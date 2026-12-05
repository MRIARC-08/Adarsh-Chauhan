"use client";

import { useEffect, useRef, useState } from "react";
import { drawCat, LW, LH } from "./catRig";

/* The NERRA cat as a small, friendly canvas mascot, drawn by us (see catRig.js). It wanders the
   page, runs to the cursor on click, and shows expressions: blink, curious look, happy when it
   runs to a click, sleepy after a long quiet spell. It never blocks clicks (pointer-events: none),
   is off on phones and touch screens, and stays still when the user prefers reduced motion. */

const CW = 176;
const CH = Math.round((176 * LH) / LW);
const K = CW / LW;
const MARGIN = 28;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export default function WalkingCat() {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(min-width: 768px) and (pointer: fine)").matches) return;
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!show) return;
    const el = rootRef.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(CW * dpr);
    canvas.height = Math.round(CH * dpr);
    const ctx = canvas.getContext("2d");

    const S = { phase: 0, t: 0, move: 0, run: 0, look: [0, 0], lid: 1, happy: 0, sleepy: 0, curious: 0, earWig: 0 };
    const home = { x: window.innerWidth - CW - 48, y: window.innerHeight - CH - 100 };
    const paint = (face) => {
      ctx.setTransform(dpr * K, 0, 0, dpr * K, 0, 0);
      ctx.clearRect(0, 0, LW, LH);
      ctx.translate(LW / 2, 0);
      ctx.scale(face, 1);
      ctx.translate(-LW / 2, 0);
      drawCat(ctx, S);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.transform = `translate3d(${home.x}px, ${home.y}px, 0)`;
      paint(1);
      return;
    }

    const pos = { ...home };
    let target = null;
    let mode = "idle";
    let face = 1;
    let faceTarget = 1;
    let last = performance.now();
    let idleUntil = last + 1600;
    let nextBlink = last + 2500;
    let blinkAt = -1000;
    let lastClick = last;
    let happyUntil = 0;
    let curiousTarget = 0;
    let sleepTarget = 0;
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let raf = 0;

    const setMode = (m) => { mode = m; el.dataset.mode = m; };
    const setFlip = (x) => { faceTarget = x < pos.x ? -1 : 1; el.dataset.flip = faceTarget < 0 ? "1" : "0"; };
    const bounds = () => ({ maxX: window.innerWidth - CW - MARGIN, maxY: window.innerHeight - CH - MARGIN });
    const wander = () => {
      const { maxX, maxY } = bounds();
      const t = { x: MARGIN + Math.random() * Math.max(40, maxX - MARGIN), y: MARGIN + Math.random() * Math.max(40, maxY - MARGIN) };
      target = t; sleepTarget = 0; curiousTarget = 0;
      setFlip(t.x); setMode("walk");
    };
    const onDown = (e) => {
      const { maxX, maxY } = bounds();
      const t = { x: clamp(e.clientX - CW / 2, MARGIN, maxX), y: clamp(e.clientY - CH * 0.85, MARGIN, maxY) };
      target = t; lastClick = performance.now(); sleepTarget = 0; curiousTarget = 0;
      setFlip(t.x); setMode("run");
    };
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      S.t += dt;
      if (mode === "idle") {
        if (now >= idleUntil) wander();
      } else if (target) {
        const speed = mode === "run" ? 230 : 49;
        const dx = target.x - pos.x, dy = target.y - pos.y;
        const dist = Math.hypot(dx, dy);
        const step = speed * dt;
        if (dist <= step) {
          pos.x = target.x; pos.y = target.y; target = null;
          const wasRun = mode === "run";
          setMode("idle");
          if (wasRun) happyUntil = now + 2000;
          if (now - lastClick > 40000) {
            sleepTarget = 1; idleUntil = now + 9000;
          } else {
            curiousTarget = Math.random() < 0.45 ? 1 : 0;
            idleUntil = now + 1800 + Math.random() * 3200;
          }
        } else {
          pos.x += (dx / dist) * step; pos.y += (dy / dist) * step;
        }
      }
      const ease = (v, to, rate) => v + (to - v) * Math.min(1, dt * rate);
      S.move = ease(S.move, mode === "idle" ? 0 : 1, 6);
      S.run = ease(S.run, mode === "run" ? 1 : 0, 5);
      S.phase += dt * (1.9 + (3.8 - 1.9) * S.run);
      const happyOn = mode === "run" || now < happyUntil;
      S.happy = ease(S.happy, happyOn ? 1 : 0, 8);
      S.curious = ease(S.curious, curiousTarget, 4);
      S.sleepy = ease(S.sleepy, sleepTarget, 1.5);
      S.earWig = happyOn && mode === "run" ? 1 : 0;
      if (now >= nextBlink) { blinkAt = now; nextBlink = now + (sleepTarget ? 3500 : 2200 + Math.random() * 3600); }
      const bx = (now - blinkAt) / (sleepTarget ? 420 : 170);
      S.lid = bx < 1 ? 1 - Math.sin(Math.PI * bx) : 1;
      const lx = clamp((mouse.x - (pos.x + CW / 2)) / 320, -1, 1) * faceTarget;
      const ly = clamp((mouse.y - (pos.y + CH / 3)) / 320, -1, 1);
      S.look = [ease(S.look[0], lx, 6), ease(S.look[1], ly, 6)];
      face += (faceTarget - face) * Math.min(1, dt * 12);
      el.dataset.expr = S.sleepy > 0.5 ? "sleepy" : S.happy > 0.5 ? "happy" : S.curious > 0.5 ? "curious" : "neutral";
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      paint(face);
      raf = requestAnimationFrame(tick);
    };

    el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    const onVis = () => { last = performance.now(); };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [show]);

  if (!show) return null;
  return (
    <div ref={rootRef} className="wc-root" data-mode="idle" data-flip="0" data-expr="neutral" data-cat="" aria-hidden="true">
      <canvas ref={canvasRef} style={{ width: CW, height: CH, display: "block" }} />
    </div>
  );
}
