"use client";

import { useEffect, useRef, useState } from "react";

// Laid out like the aryy.in activity card: a count and legend on top, a plain grid of small
// squares (weeks are columns), and a line underneath that names the square you hover.
// Colours come from the banner's pixel sky instead of blue.
const shade = [null, "rgb(108,56,160)", "rgb(214,82,128)", "rgb(252,176,100)", "rgb(255,236,190)"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function fmt(d) {
  const [y, m, day] = d.split("-").map(Number);
  return `${months[m - 1]} ${day}, ${y}`;
}

export function Heat({ days, total, note = "" }) {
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

  return (
    <div className="relative space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
        <p className="text-sm text-zinc-400"><span className="font-semibold tracking-tight text-white">{total.toLocaleString("en-US")}</span> contributions</p>
        <div className="flex items-center gap-2 text-[10px] text-zinc-600">
          <span>Less</span>
          <div className="flex gap-1">
            {shade.map((s, i) => (
              <span key={i} className="size-2.5 rounded-[2px]" style={{ backgroundColor: s || "rgba(24,24,27,0.8)" }} />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>
      <div ref={scroller} className="overflow-x-auto pb-1 pr-2 [scrollbar-width:none]">
        <div className="inline-flex gap-[3.5px] pr-2 pt-2" onPointerLeave={() => setTip(null)}>
          {weeks.map((w, wi) => (
            <div key={wi} className="flex flex-col gap-[3.5px]">
              {Array.from({ length: 7 }).map((_, di) => {
                const d = w[di];
                if (!d) return <span key={di} className="size-[11px]" />;
                const c = shade[d[2]];
                return (
                  <span
                    key={di}
                    onPointerEnter={() => setTip(d)}
                    title={`${d[1]} contribution${d[1] === 1 ? "" : "s"} on ${fmt(d[0])}`}
                    style={c ? { backgroundColor: c } : undefined}
                    className={`size-[11px] rounded-[2.5px] transition-all duration-150 hover:brightness-125 ${c ? "" : "bg-zinc-900/80 hover:bg-white/10"} ${d[2] === 4 ? "shadow-[0_0_6px_rgba(255,200,140,0.3)]" : ""}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="flex min-h-[22px] items-center justify-between pt-1 text-xs text-zinc-500">
        <span aria-live="polite">{tip ? `${fmt(tip[0])}: ${tip[1]} contribution${tip[1] === 1 ? "" : "s"}` : ""}</span>
        <span className="text-[0.65rem] text-zinc-600">
          <a href="https://github.com/MRIARC-08" target="_blank" rel="noreferrer" className="transition-colors hover:text-white">github.com/MRIARC-08</a>
          {note ? ` · ${note}` : ""}
        </span>
      </div>
    </div>
  );
}
