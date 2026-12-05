"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { TechIcon } from "../ui/TechIcon";
import { techInfo } from "../../lib/tech";

// Icons float at different depths: the far ones move less when you scroll.
const spots = [
  { n: "React", x: "8%", y: "22%", d: 0.3, s: 30, t: "0s" },
  { n: "Next.js", x: "20%", y: "68%", d: 0.8, s: 34, t: "-2s" },
  { n: "TypeScript", x: "34%", y: "14%", d: 0.5, s: 26, t: "-4s" },
  { n: "Python", x: "78%", y: "18%", d: 0.9, s: 34, t: "-1s" },
  { n: "Node.js", x: "90%", y: "46%", d: 0.4, s: 28, t: "-3s" },
  { n: "PostgreSQL", x: "70%", y: "74%", d: 0.7, s: 30, t: "-5s" },
  { n: "Docker", x: "50%", y: "84%", d: 0.35, s: 26, t: "-2.5s" },
  { n: "FastAPI", x: "4%", y: "52%", d: 0.6, s: 26, t: "-6s" },
  { n: "MongoDB", x: "58%", y: "8%", d: 0.45, s: 24, t: "-1.5s" },
];

function Spot({ s, scrollY }) {
  const y = useTransform(scrollY, [0, 800], [0, -160 * s.d]);
  const c = techInfo(s.n).color;
  return (
    <motion.div style={{ left: s.x, top: s.y, y }} className="absolute" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 + s.d, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
      <div className="bob" style={{ animationDelay: s.t }}>
        <div
          className="flex items-center justify-center rounded-2xl border border-white/10 bg-card/80 backdrop-blur"
          style={{ width: s.s * 2, height: s.s * 2, boxShadow: `0 20px 40px -18px ${c}, 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.08)` }}
        >
          <TechIcon name={s.n} size={s.s} />
        </div>
      </div>
    </motion.div>
  );
}

export function HeroIcons() {
  const { scrollY } = useScroll();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
      {spots.map((s) => (
        <Spot key={s.n} s={s} scrollY={scrollY} />
      ))}
    </div>
  );
}
