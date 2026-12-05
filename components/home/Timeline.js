"use client";

import { useRef } from "react";
import { Reveal, DrawLine } from "../ui/motion";
import { Card } from "../ui/Card";
import { TechChip } from "../ui/TechIcon";

export function Timeline({ items }) {
  const ref = useRef(null);
  const colors = ["#7aa7ff", "#a78bfa", "#34d399"];
  return (
    <div ref={ref} className="relative mx-auto max-w-3xl pl-8 md:pl-10">
      <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-3 w-px bg-white/10" />
      <DrawLine targetRef={ref} className="absolute bottom-0 left-[7px] top-3 w-px" />
      <div className="space-y-10">
        {items.map((e, i) => (
          <Reveal key={e.company} className="relative">
            <span
              className="absolute -left-8 top-6 h-[15px] w-[15px] rounded-full border-2 bg-black md:-left-10"
              style={{ borderColor: colors[i % 3], boxShadow: `0 0 16px ${colors[i % 3]}` }}
            />
            <Card color={colors[i % 3]} tilt={false}>
              <div className="p-6 md:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">{e.period}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{e.company}</h3>
                <p className="mt-1 text-sm" style={{ color: colors[i % 3] }}>{e.role}</p>
                <p className="mt-4 text-sm leading-7 text-zinc-400">{e.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {e.stack.map((s) => (
                    <li key={s}><TechChip name={s} /></li>
                  ))}
                </ul>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
