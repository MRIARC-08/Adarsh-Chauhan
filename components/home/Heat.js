"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const shade = ["bg-white/[0.06]", "bg-white/25", "bg-white/45", "bg-white/70", "bg-white"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function fmt(d) {
  const [y, m, day] = d.split("-").map(Number);
  return `${months[m - 1]} ${day}, ${y}`;
}

// GitHub-style contribution heat map, in greys. Weeks are columns, days are rows.
export function Heat({ days }) {
  const scroller = useRef(null);
  const [tip, setTip] = useState(null);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  const first = new Date(days[0][0] + "T00:00:00Z").getUTCDay();
  const cells = [...Array(first).fill(null), ...days];
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  const labels = weeks.map((w, i) => {
    const d = w.find(Boolean);
    const m = Number(d[0].slice(5, 7)) - 1;
    const prev = i > 0 ? Number(weeks[i - 1].find(Boolean)[0].slice(5, 7)) - 1 : -1;
    return m !== prev ? months[m] : "";
  });

  return (
    <div className="relative">
      <div ref={scroller} className="overflow-x-auto pb-2 [scrollbar-width:none]">
        <div className="min-w-[620px]">
          <div className="mb-2 grid gap-[3px] text-[0.6rem] text-zinc-600" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
            {labels.map((l, i) => (
              <span key={i} className="overflow-visible whitespace-nowrap">{l}</span>
            ))}
          </div>
          <div className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
            {weeks.map((w, wi) => (
              <div key={wi} className="grid gap-[3px]">
                {Array.from({ length: 7 }).map((_, di) => {
                  const d = w[di];
                  if (!d) return <span key={di} className="aspect-square" />;
                  return (
                    <motion.span
                      key={di}
                      initial={{ opacity: 0, scale: 0.4 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                      transition={{ duration: 0.35, delay: Math.min(wi * 0.012, 0.6) }}
                      onPointerEnter={() => setTip(d)}
                      onPointerLeave={() => setTip(null)}
                      title={`${d[1]} contribution${d[1] === 1 ? "" : "s"} on ${fmt(d[0])}`}
                      className={`aspect-square rounded-[3px] ${shade[d[2]]} transition-transform hover:scale-125 hover:ring-1 hover:ring-white/70`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[0.65rem] text-zinc-500">
        <span aria-live="polite" className="min-h-[1em]">{tip ? `${tip[1]} on ${fmt(tip[0])}` : ""}</span>
        <span className="flex items-center gap-1.5">
          Less
          {shade.map((s, i) => (
            <span key={i} className={`h-2.5 w-2.5 rounded-[3px] ${s}`} />
          ))}
          More
        </span>
      </div>
    </div>
  );
}
