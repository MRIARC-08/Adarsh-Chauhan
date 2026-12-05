"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";

// A layered card, all in black, white and grey. Two plates sit behind it, it tilts a few
// degrees toward the pointer, and a thin white light runs along its edge where the pointer is.
export function Card({ children, className = "", tilt = true, layers = true, inset = false }) {
  const ref = useRef(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 220, damping: 26 });
  const sy = useSpring(py, { stiffness: 220, damping: 26 });
  const rotateX = useTransform(sy, [0, 1], tilt ? [3, -3] : [0, 0]);
  const rotateY = useTransform(sx, [0, 1], tilt ? [-3.5, 3.5] : [0, 0]);
  const lx = useTransform(sx, (v) => `${v * 100}%`);
  const ly = useTransform(sy, (v) => `${v * 100}%`);
  const light = useMotionTemplate`radial-gradient(320px circle at ${lx} ${ly}, rgba(255,255,255,0.07), transparent 65%)`;
  const edge = useMotionTemplate`radial-gradient(220px circle at ${lx} ${ly}, rgba(255,255,255,0.75), rgba(255,255,255,0.18) 45%, transparent 75%)`;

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
          <span aria-hidden="true" className="absolute inset-x-6 -bottom-3 top-6 rounded-2xl border border-white/[0.06] bg-[#0d0d0e] transition-transform duration-500 group-hover:translate-y-1" />
          <span aria-hidden="true" className="absolute inset-x-3 -bottom-1.5 top-3 rounded-2xl border border-white/10 bg-[#101011] transition-transform duration-500 group-hover:translate-y-0.5" />
        </>
      )}
      <motion.div
        ref={ref}
        onPointerMove={move}
        onPointerLeave={leave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0c] shadow-[0_24px_50px_-24px_rgba(0,0,0,1),inset_0_1px_0_rgba(255,255,255,0.06)]"
      >
        <motion.div aria-hidden="true" style={{ background: light }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <motion.div
          aria-hidden="true"
          style={{
            background: edge,
            padding: 1,
            WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
          }}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div className="relative h-full">{children}</div>
      </motion.div>
    </div>
  );
}
