"use client";

import { useRef } from "react";
import { Reveal, DrawLine } from "../ui/motion";
import { TechChip } from "../ui/TechIcon";

export function Timeline({ items }) {
  const ref = useRef(null);
  return (
    <div ref={ref} className="relative pl-7">
      <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-3 w-px bg-white/10" />
      <DrawLine targetRef={ref} className="absolute bottom-0 left-[5px] top-3 w-px" />
      <div className="space-y-8">
        {items.map((e) => (
          <Reveal key={e.company} className="relative">
            <span className="absolute -left-7 top-6 h-[11px] w-[11px] rounded-full border border-white/60 bg-black" />
            <div>
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-zinc-500">{e.period}</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{e.company}</h3>
                <p className="mt-1 text-xs text-zinc-400">{e.role}</p>
                <p className="mt-4 text-[0.8rem] leading-6 text-zinc-400">{e.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {e.stack.map((s) => (
                    <li key={s}><TechChip name={s} /></li>
                  ))}
                </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
