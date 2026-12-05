"use client";

import { useEffect, useRef, useState } from "react";

// Same colours as the banner's pixel sky, dark to light.
const shade = ["rgb(30,26,70)", "rgb(108,56,160)", "rgb(214,82,128)", "rgb(252,176,100)", "rgb(255,236,190)"];
const RADIUS = 4;
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function fmt(d) {
  const [y, m, day] = d.split("-").map(Number);
  return `${months[m - 1]} ${day}, ${y}`;
}

// GitHub-style contribution heat map, in the banner colours. Weeks are columns, days are rows.
export function Heat({ days }) {
  const scroller = useRef(null);
  const [tip, setTip] = useState(null);
  const [hot, setHot] = useState(null);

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
  // Drop a month label that would sit on top of the next one.
  labels.forEach((l, i) => {
    if (l && labels.slice(i + 1, i + 4).some(Boolean)) labels[i] = "";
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
                  let lit = 0;
                  if (hot) {
                    const dist = Math.hypot(wi - hot[0], di - hot[1]);
                    if (dist <= RADIUS) lit = Math.pow(1 - dist / (RADIUS + 0.5), 1.6);
                  }
                  const here = hot && hot[0] === wi && hot[1] === di;
                  return (
                    <span
                      key={di}
                      onPointerEnter={() => { setTip(d); setHot([wi, di]); }}
                      onPointerLeave={() => { setTip(null); setHot(null); }}
                      title={`${d[1]} contribution${d[1] === 1 ? "" : "s"} on ${fmt(d[0])}`}
                      style={{
                        backgroundColor: lit > 0 ? `color-mix(in srgb, ${shade[d[2]]} ${Math.round((1 - lit * 0.7) * 100)}%, rgb(255,176,120))` : shade[d[2]],
                        filter: lit > 0 ? `brightness(${1 + lit * 0.9}) saturate(${1 + lit * 0.3})` : undefined,
                        boxShadow: lit > 0.15 ? `0 0 ${Math.round(lit * 12)}px ${Math.round(lit * 2)}px rgba(255,150,110,${(lit * 0.6).toFixed(2)})` : undefined,
                        transform: here ? "scale(1.35)" : lit > 0.3 ? `scale(${1 + lit * 0.15})` : undefined,
                        zIndex: here ? 2 : undefined,
                      }}
                      className="relative aspect-square rounded-[3px] transition-[filter,box-shadow,transform] duration-200"
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[0.65rem] text-zinc-500">
        <span aria-live="polite" className="min-h-[1em]">{tip ? `${tip[1]} contribution${tip[1] === 1 ? "" : "s"} on ${fmt(tip[0])}` : ""}</span>
        <span className="flex items-center gap-1.5">
          Less
          {shade.map((s, i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-[3px]" style={{ backgroundColor: s }} />
          ))}
          More
        </span>
      </div>
    </div>
  );
}
