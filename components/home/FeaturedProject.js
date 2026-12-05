"use client";

import { useState } from "react";
import Link from "next/link";
import { TechChip } from "../ui/TechIcon";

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

// Real logos found in the projects' own repos or live sites. Rows with none show just the title.
const logos = { nerra: "/logos/nerra.svg", vidyasetu: "/logos/vidyasetu.png" };

// Plain two-line descriptions, taken from the existing project text.
const blurbs = {
  nerra: "Helps novelists track characters, events, objects and who knows what across chapters, so they can catch continuity mistakes before readers do.",
  "tch-tools": "A TypeScript toolkit that gives AI applications reusable file, Git and command actions, so developers don't rebuild them for every framework. Early alpha on npm.",
  biscuit: "A team-built Python tool that helps open-source maintainers recover why technical choices were made, from old discussions and pull requests.",
  vidyasetu: "A study platform that turns NCERT textbooks into quizzes, checks written answers with AI, and shows students how they are doing.",
  "lakshya-ias": "A mentorship booking system for civil service aspirants, with session scheduling and Google Workspace integration.",
  "where-is-my-bus": "A bus navigator that shows city buses on a live map, built around security, maintenance, accountability, reliability and tracking.",
  devlens: "A code explorer that turns a project's file tree into an interactive map of how its files depend on each other.",
  "league-of-legends": "A promotional landing page for the game, showing its features, champions and patch updates.",
};

// Small rounded tile beside the title, like the Experience logos. Real logo where we have one,
// otherwise the project's initial in neutral grey until a logo is supplied.
function Mark({ p }) {
  const src = logos[p.slug];
  if (p.slug === "nerra") {
    return (
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width="20" height="20" className="h-5 w-5 object-contain" />
      </span>
    );
  }
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="" width="28" height="28" className="h-7 w-7 shrink-0 rounded-lg object-contain" />;
  }
  return (
    <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-xs font-bold text-zinc-300">
      {p.title.trim().charAt(0).toUpperCase()}
    </span>
  );
}

function Head({ p, open, arrow = false }) {
  return (
    <>
      <p className="text-[0.65rem] uppercase tracking-[0.2em] text-zinc-500">{p.kind} · {p.year}</p>
      <div className="mt-2 flex items-baseline justify-between gap-3">
        <span className="flex items-center gap-2.5">
          <Mark p={p} />
          <h3 className="text-lg font-semibold text-white">{p.title}</h3>
        </span>
        {arrow ? <span aria-hidden="true" className={`text-xs text-zinc-500 transition-transform duration-500 ${open ? "rotate-90" : ""}`}>›</span> : null}
      </div>
      <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-zinc-400">{blurbs[p.slug] || p.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {p.tech.slice(0, 4).map((t) => (
          <li key={t}><TechChip name={t} /></li>
        ))}
      </ul>
    </>
  );
}

// A plain row, laid out like the Experience rows (no box). On desktop (real hover) rows that have
// short notes open downward in place on hover. Phones and rows without notes show a Read more link.
export function FeaturedProject({ project: p }) {
  const [open, setOpen] = useState(false);
  const lines = peek[p.slug] || [];
  const more = (
    <Link href={`/work/${p.slug}`} className="mt-4 inline-block text-[0.7rem] text-zinc-400 transition-colors hover:text-white">Read more →</Link>
  );

  return (
    <>
      <div className={lines.length ? "[@media(hover:hover)]:hidden" : ""}>
        <Head p={p} open={false} />
        {more}
      </div>
      {lines.length ? (
        <div
          tabIndex={0}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(true); }}
          onPointerLeave={(e) => { if (e.pointerType === "mouse") setOpen(false); }}
          onFocus={(e) => { if (e.target.matches(":focus-visible")) setOpen(true); }}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
          aria-expanded={open}
          className="hidden cursor-default outline-none [@media(hover:hover)]:block"
        >
          <Head p={p} open={open} arrow />
          <div
            className="grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-in-out"
            style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0, visibility: open ? "visible" : "hidden", transitionDelay: open ? "0s" : "0s, 0s, 0.5s" }}
          >
            <div className="overflow-hidden">
              <div className="mt-4 border-t border-white/[0.07] pt-3">
                <dl className="space-y-2">
                  {lines.map(([k, v]) => (
                    <div key={k} className="text-[0.72rem] leading-5">
                      <dt className="inline text-zinc-500">{k}: </dt>
                      <dd className="inline text-zinc-300">{v}</dd>
                    </div>
                  ))}
                </dl>
                {more}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
