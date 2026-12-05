"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "../ui/Card";
import { TechChip, TechIcon } from "../ui/TechIcon";

// Short plain lines shown when a card opens: what it does, who it is for, my part.
const peek = {
  nerra: [
    ["What it does", "Keeps track of characters, objects and who knows what across a novel, and flags continuity slips."],
    ["Who it is for", "Novelists and editors working on long manuscripts."],
    ["My part", "I build the screens writers use to review what it finds. The backend is built with Instinct, my AI assistant."],
  ],
  "tch-tools": [
    ["What it does", "Gives AI apps ready-made file, Git and command actions, with rules on what each one may do."],
    ["Who it is for", "Developers building AI applications."],
    ["My part", "I build and maintain it, and published its first early release on npm."],
  ],
  biscuit: [
    ["What it does", "Finds why past decisions were made in old discussions and shows the original quote."],
    ["Who it is for", "Open-source maintainers and new contributors."],
    ["My part", "It is a two-person team project, and I build it with my teammate."],
  ],
};

// A card that opens downward in place on hover (desktop only; phones get the plain card from page.js).
export function FeaturedProject({ project: p }) {
  const [open, setOpen] = useState(false);
  const lines = peek[p.slug] || [];

  return (
    <Card tilt={false} layers={false}>
      <div
        tabIndex={0}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(true); }}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") setOpen(false); }}
        onFocus={(e) => { if (e.target.matches(":focus-visible")) setOpen(true); }}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
        aria-expanded={open}
        className="cursor-default outline-none"
      >
        <div className="flex gap-4 p-3">
          <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#0d0d0e] sm:h-24 sm:w-32">
            {p.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top" />
            ) : (
              <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-1.5 p-2">
                {p.tech.slice(0, 4).map((t) => (
                  <span key={t} className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-black">
                    <TechIcon name={t} size={14} />
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-sm font-bold text-white">{p.title}</h3>
              <span aria-hidden="true" className={`text-xs text-zinc-500 transition-transform duration-500 ${open ? "rotate-90" : ""}`}>›</span>
            </div>
            <p className="mt-1 truncate text-[0.72rem] leading-5 text-zinc-500">{p.subtitle}</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {p.tech.slice(0, 4).map((t) => (
                <li key={t}><TechChip name={t} icon={false} /></li>
              ))}
            </ul>
          </div>
        </div>
        <div
          className="grid transition-[grid-template-rows,opacity] duration-500 ease-in-out"
          style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0, visibility: open ? "visible" : "hidden", transitionProperty: "grid-template-rows, opacity, visibility", transitionDelay: open ? "0s" : "0s, 0s, 0.5s" }}
        >
          <div className="overflow-hidden">
            <div className="mx-3 border-t border-white/10 pb-4 pt-3">
              <dl className="space-y-2">
                {lines.map(([k, v]) => (
                  <div key={k} className="text-[0.72rem] leading-5">
                    <dt className="inline text-zinc-500">{k}: </dt>
                    <dd className="inline text-zinc-300">{v}</dd>
                  </div>
                ))}
              </dl>
              <Link
                href={`/work/${p.slug}`}
                onClick={(e) => e.stopPropagation()}
                className="mt-3 inline-block text-[0.7rem] text-zinc-300 transition-colors hover:text-white"
              >
                Read more →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
