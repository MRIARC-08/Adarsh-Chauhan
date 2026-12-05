"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";

// A layered card: a dim plate sits behind it, it tilts toward the pointer, and a soft
// light follows the pointer inside it. Without a pointer (touch) it simply sits still.
export function Card({ children, className = "", color = "#7aa7ff", tilt = true, layers = true }) {
  const ref = useRef(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 220, damping: 24 });
  const sy = useSpring(py, { stiffness: 220, damping: 24 });
  const rotateX = useTransform(sy, [0, 1], tilt ? [5, -5] : [0, 0]);
  const rotateY = useTransform(sx, [0, 1], tilt ? [-6, 6] : [0, 0]);
  const lx = useTransform(sx, (v) => `${v * 100}%`);
  const ly = useTransform(sy, (v) => `${v * 100}%`);
  const light = useMotionTemplate`radial-gradient(360px circle at ${lx} ${ly}, ${color}22, transparent 65%)`;
  const edge = useMotionTemplate`radial-gradient(320px circle at ${lx} ${ly}, ${color}, ${color}55 40%, transparent 75%)`;

  function move(e) {
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function leave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div className={`group relative [perspective:1200px] ${className}`}>
      {layers && (
        <>
          <span aria-hidden="true" className="absolute inset-x-6 -bottom-3 top-6 rounded-3xl border border-white/5 bg-card-2/60 transition-transform duration-500 group-hover:translate-y-1" />
          <span aria-hidden="true" className="absolute inset-x-3 -bottom-1.5 top-3 rounded-3xl border border-white/10 bg-card-2 transition-transform duration-500 group-hover:translate-y-0.5" />
        </>
      )}
      <motion.div
        ref={ref}
        onPointerMove={move}
        onPointerLeave={leave}
        style={{ rotateX, rotateY, boxShadow: `0 30px 60px -30px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.07), 0 0 50px -26px ${color}` }}
        className="relative h-full overflow-hidden rounded-3xl bg-card [transform-style:preserve-3d]"
      >
        <motion.div aria-hidden="true" style={{ background: light }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {/* Border light: a 1px ring that lights up where the pointer is. */}
        <motion.div
          aria-hidden="true"
          style={{
            background: edge,
            padding: 2,
            WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
          }}
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div className="relative h-full">{children}</div>
      </motion.div>
    </div>
  );
}
