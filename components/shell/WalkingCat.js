"use client";

import { useEffect, useRef, useState } from "react";
import { drawCat, LW, LH, EMOTIONS, EMO_KEYS } from "./catRig";

/* The NERRA cat as a small, friendly canvas mascot, drawn by us (see catRig.js).
   She wanders the page on her own and never walks to the cursor. She only looks or turns toward the
   cursor and toward clicks. She reacts to touches with a mood (expression plus body language):
   curious then loved when the cursor is on her, surprised then annoyed then grumpy when poked,
   curious then annoyed when the cursor is in her way, grumpy when the nav bar is in her way,
   surprised at the page edge, sleepy after a long quiet spell.
   She never captures clicks on links or buttons, is off on phones and touch screens, and stays
   still when the user prefers reduced motion. */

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

    const S = { phase: 0, t: 0, move: 0, run: 0, look: [0, 0], lid: 1, earWig: 0, face: 1, jump: 0, jv: 0 };
    for (const k of EMO_KEYS) S[k] = 0;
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
    let override = null;
    let hovering = false;
    let hoverSince = 0;
    let lookUntil = 0;
    const look = { x: 0, y: 0 };
    let down = null;
    let pokes = [];
    let blockCool = 0;
    let dockIgnore = 0;
    let dockRect = null;
    let dockAt = 0;
    let avRect = null;
    let avAt = 0;
    let avIgnore = 0;
    let emo = "neutral";
    let lastStride = 0;
    let mouseSeen = false;
    const mouse = { x: -999, y: -999 };
    let raf = 0;

    const setMode = (m) => { mode = m; el.dataset.mode = m; };
    const setFace = (f) => { faceTarget = f; el.dataset.flip = f < 0 ? "1" : "0"; };
    const setFlip = (x) => setFace(x < pos.x ? -1 : 1);
    const bounds = () => ({ maxX: window.innerWidth - CW - MARGIN, maxY: window.innerHeight - CH - MARGIN });
    const overCat = (x, y) => x >= pos.x + K * 34 && x <= pos.x + K * 188 && y >= pos.y + K * 14 && y <= pos.y + K * 126;
    const react = (name, ms, next) => {
      override = { name, until: performance.now() + ms, next };
      if (name === "surprised") S.jv = 125;
      if (name === "scared") S.jv = 140;
    };
    const getDock = (now) => {
      if (now - dockAt > 400) {
        const nav = document.querySelector('nav[aria-label="Main"]');
        dockRect = nav ? nav.getBoundingClientRect() : null;
        dockAt = now;
      }
      return dockRect;
    };
    // Adarsh's photo is off limits, like the nav bar: she walks around it or turns back, never onto it.
    const getZone = (now) => {
      if (now - avAt > 400) {
        const img = document.querySelector('img[src="/avatar.jpg"]');
        if (img) {
          const r = img.getBoundingClientRect();
          const m = 10;
          avRect = { left: r.left - m, top: r.top - m, right: r.right + m, bottom: r.bottom + m };
        } else avRect = null;
        avAt = now;
      }
      return avRect;
    };
    // her body inside the box, same numbers as overCat
    const hitsZone = (x, y, z) => x + K * 188 > z.left && x + K * 34 < z.right && y + K * 126 > z.top && y + K * 14 < z.bottom;
    const pathHitsZone = (ax, ay, bx, by, z) => {
      for (let i = 0; i <= 12; i++) if (hitsZone(ax + ((bx - ax) * i) / 12, ay + ((by - ay) * i) / 12, z)) return true;
      return false;
    };
    const wander = (now) => {
      const { maxX, maxY } = bounds();
      let t;
      for (let i = 0; i < 8; i++) {
        t = { x: MARGIN + Math.random() * Math.max(40, maxX - MARGIN), y: MARGIN + Math.random() * Math.max(40, maxY - MARGIN) };
        if (Math.random() < 0.3) t.x = Math.random() < 0.5 ? MARGIN : maxX;
        const d = getDock(now);
        const z = getZone(now);
        const dockOk = !d || t.x + CW * 0.9 < d.left || t.x + CW * 0.1 > d.right || t.y + CH < d.top - 6 || t.y + CH * 0.7 > d.bottom;
        const avOk = !z || (!hitsZone(t.x, t.y, z) && !pathHitsZone(pos.x, pos.y, t.x, t.y, z));
        if (dockOk && avOk) break;
      }
      target = t; sleepTarget = 0; curiousTarget = 0; dockIgnore = now + 1200;
      setFlip(t.x); setMode("walk");
    };
    const wake = (name, ms, next) => { sleepTarget = 0; react(name, ms, next); };

    const onDown = (e) => {
      const now = performance.now();
      const over = overCat(e.clientX, e.clientY);
      const interactive = e.target && e.target.closest && e.target.closest('a,button,input,textarea,select,summary,label,[role="button"]');
      if (over && !interactive) {
        down = { x: e.clientX, y: e.clientY, t: now };
        mouse.x = e.clientX; mouse.y = e.clientY; mouseSeen = true;
        return;
      }
      // a click elsewhere only turns her head (and body, when standing) toward it
      lastClick = now; look.x = e.clientX; look.y = e.clientY; lookUntil = now + 2600; happyUntil = now + 1300;
      if (mode === "idle" && !override) setFace(e.clientX < pos.x + CW / 2 ? -1 : 1);
    };
    const onMove = (e) => {
      const now = performance.now();
      mouse.x = e.clientX; mouse.y = e.clientY; mouseSeen = true;
      const over = overCat(e.clientX, e.clientY);
      if (over && !hovering) {
        hoverSince = now; lastClick = now;
        if (sleepTarget || S.sleepy > 0.4) wake("scared", 1100, { name: "annoyed", ms: 1200 });
      }
      hovering = over;
    };
    const onUp = () => {
      const now = performance.now();
      if (!down) return;
      down = null; lastClick = now;
      pokes = pokes.filter((t) => now - t < 2500);
      pokes.push(now);
      const n = pokes.length;
      target = null; setMode("idle"); idleUntil = now + 2400;
      if (sleepTarget || S.sleepy > 0.4) wake("scared", 1200, { name: "annoyed", ms: 1200 });
      else if (n === 1) react("surprised", 850);
      else if (n === 2) react("annoyed", 1400);
      else if (n < 5) { react("grumpy", 2800); setFace(-faceTarget); idleUntil = now + 3200; }
      else {
        pokes = [];
        react("scared", 2600);
        const { maxX, maxY } = bounds();
        target = { x: pos.x + CW / 2 < window.innerWidth / 2 ? maxX : MARGIN, y: MARGIN + Math.random() * Math.max(40, maxY - MARGIN) };
        setFlip(target.x); setMode("run");
      }
    };
    
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      S.t += dt;

      // situations while walking: cursor in her way, nav bar in her way
      if (mode === "walk" && !hovering) {
        const nose = pos.x + (faceTarget > 0 ? CW * 0.82 : CW * 0.18);
        const ahead = (mouse.x - nose) * faceTarget;
        if (mouseSeen && now > blockCool && ahead > -4 && ahead < 80 && Math.abs(mouse.y - (pos.y + CH * 0.6)) < 48) {
          target = null; setMode("idle"); idleUntil = now + 3300; blockCool = now + 6000;
          react("curious", 1700, { name: "annoyed", ms: 1500 });
        } else {
          const d = getDock(now);
          if (d && now > dockIgnore && pos.x + K * 40 < d.right && pos.x + K * 190 > d.left && pos.y + CH > d.top && pos.y + CH * 0.7 < d.bottom) {
            target = null; setMode("idle"); idleUntil = now + 2400;
            setFace(-faceTarget);
            react("grumpy", 2000);
          }
        }
      }

      if (hovering && mode !== "run") {
        if (mode === "walk") { target = null; setMode("idle"); }
        idleUntil = Math.max(idleUntil, now + 1200);
        setFace(mouse.x < pos.x + CW / 2 ? -1 : 1);
      }

      if (mode === "idle") {
        const z = getZone(now);
        if (z && now > avIgnore && hitsZone(pos.x, pos.y, z)) { avIgnore = now + 1500; wander(now); }
        else if (now >= idleUntil) wander(now);
      } else if (target) {
        const speed = mode === "run" ? 230 : 49;
        const dx = target.x - pos.x, dy = target.y - pos.y;
        const dist = Math.hypot(dx, dy);
        const step = speed * dt;
        const z = getZone(now);
        const nx = dist <= step ? target.x : pos.x + (dx / dist) * step;
        const ny = dist <= step ? target.y : pos.y + (dy / dist) * step;
        if (z && now > avIgnore && !hitsZone(pos.x, pos.y, z) && hitsZone(nx, ny, z)) {
          // the next step lands on the photo: stop short, turn back
          target = null; setMode("idle"); idleUntil = now + 2600; avIgnore = now + 1500;
          setFace(-faceTarget);
          react("curious", 1300, { name: "annoyed", ms: 900 });
        } else if (dist <= step) {
          pos.x = target.x; pos.y = target.y; target = null;
          const wasRun = mode === "run";
          const { maxX, maxY } = bounds();
          const edge = pos.x <= MARGIN + 1 || pos.x >= maxX - 1 || pos.y <= MARGIN + 1 || pos.y >= maxY - 1;
          setMode("idle");
          
          if (edge) {
            react("surprised", 800, { name: "curious", ms: 900 });
            if (pos.x <= MARGIN + 1 || pos.x >= maxX - 1) setFace(pos.x <= MARGIN + 1 ? 1 : -1);
            idleUntil = now + 2200;
          } else if (now - lastClick > 40000) {
            sleepTarget = 1; idleUntil = now + 9000;
          } else {
            curiousTarget = Math.random() < 0.45 ? 1 : 0;
            idleUntil = now + 1800 + Math.random() * 3200;
          }
        } else {
          pos.x = nx; pos.y = ny;
        }
      }

      // pick the mood for this moment
      if (override && now < override.until) emo = override.name;
      else if (override && override.next) { override = { name: override.next.name, until: now + override.next.ms, next: override.next.next }; emo = override.name; }
      else {
        override = null;
        if (hovering) emo = now - hoverSince > 600 ? "love" : "curious";
        else if (mode === "run") emo = "annoyed";
        else if (sleepTarget) emo = "sleepy";
        else if (now < happyUntil) emo = "happy";
        else if (curiousTarget) emo = "curious";
        else emo = "neutral";
      }

      const ease = (v, to, rate) => v + (to - v) * Math.min(1, dt * rate);
      S.move = ease(S.move, mode === "idle" ? 0 : 1, 6);
      S.run = ease(S.run, mode === "run" ? 1 : 0, 5);
      S.phase += dt * (1.9 + (3.8 - 1.9) * S.run);
      // One paw print per stride, left and right in turn, for the side-space texture to pick up.
      const stride = Math.floor(S.phase);
      if (stride !== lastStride) {
        lastStride = stride;
        if (mode !== "idle" && S.move > 0.6) {
          window.dispatchEvent(new CustomEvent("cat:step", { detail: { x: pos.x + (faceTarget > 0 ? 110 : LW - 110) * K, y: pos.y + 126 * K, dir: faceTarget, paw: stride & 1, fast: mode === "run" } }));
        }
      }
      const goal = EMOTIONS[emo] || {};
      for (const k of EMO_KEYS) S[k] = ease(S[k], goal[k] || 0, k === "shake" ? 20 : 9);
      if (S.jump > 0 || S.jv > 0) {
        S.jv -= 900 * dt; S.jump += S.jv * dt;
        if (S.jump <= 0) { S.jump = 0; S.jv = 0; }
      }
      S.earWig = emo === "happy" && mode === "run" ? 1 : 0;
      if (now >= nextBlink) { blinkAt = now; nextBlink = now + (sleepTarget ? 3500 : 2200 + Math.random() * 3600); }
      const bx = (now - blinkAt) / (sleepTarget ? 420 : 170);
      S.lid = bx < 1 ? 1 - Math.sin(Math.PI * bx) : 1;
      const lookAt = now < lookUntil ? look : mouse;
      const lx = mouseSeen ? clamp((lookAt.x - (pos.x + CW / 2)) / 320, -1, 1) * faceTarget : 0;
      const ly = mouseSeen ? clamp((lookAt.y - (pos.y + CH / 3)) / 320, -1, 1) : 0;
      S.look = [ease(S.look[0], lx, 6), ease(S.look[1], ly, 6)];
      face += (faceTarget - face) * Math.min(1, dt * 12);
      S.face = faceTarget;
      el.dataset.expr = emo;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      paint(face);
      raf = requestAnimationFrame(tick);
    };

    el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    const onVis = () => { last = performance.now(); };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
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
