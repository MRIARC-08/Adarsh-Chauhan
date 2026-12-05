"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { socials, site } from "../../lib/site";

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };
const glyph = {
  top: <path {...S} d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />,
  about: (<><circle {...S} cx="12" cy="8" r="4" /><path {...S} d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>),
  stack: (<><path {...S} d="m12 3 9 5-9 5-9-5 9-5Z" /><path {...S} d="m3 13 9 5 9-5" /></>),
  experience: (<><rect {...S} x="3" y="7" width="18" height="13" rx="2" /><path {...S} d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" /></>),
  projects: (<><rect {...S} x="3" y="3" width="7" height="7" rx="1.5" /><rect {...S} x="14" y="3" width="7" height="7" rx="1.5" /><rect {...S} x="3" y="14" width="7" height="7" rx="1.5" /><rect {...S} x="14" y="14" width="7" height="7" rx="1.5" /></>),
  contact: (<><rect {...S} x="3" y="5" width="18" height="14" rx="2" /><path {...S} d="m3 7 9 6 9-6" /></>),
  resume: (<><path {...S} d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path {...S} d="M14 3v5h5" /></>),
};

const sections = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function Item({ href, label, active, external, children }) {
  const cls = "relative flex size-8 sm:size-9 items-center justify-center rounded-full hover:bg-white/10 active:scale-95 transition-all duration-300 ease-out cursor-pointer";
  const inner = (
    <>
      {active && <motion.span layoutId="dock-active" className="absolute inset-0 rounded-full bg-white/10" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
      <span className={`relative ${active ? "text-white" : "text-white/75 hover:text-white"}`}>{children}</span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className={cls}>{inner}</a>
  ) : (
    <Link href={href} aria-label={label} title={label} className={cls}>{inner}</Link>
  );
}

export function Dock() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState("top");

  useEffect(() => {
    if (!onHome) return;
    const seen = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
        let best = "";
        let top = 0.02;
        seen.forEach((v, k) => {
          if (v > top) {
            top = v;
            best = k;
          }
        });
        if (best) setActive(best);
      },
      { rootMargin: "-20% 0px -45% 0px", threshold: [0.02, 0.2, 0.5, 0.8] }
    );
    sections.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [onHome]);

  const gh = socials.find((s) => s.label === "GitHub");
  const li = socials.find((s) => s.label === "LinkedIn");

  return (
    <motion.nav
      aria-label="Main"
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      className="fixed bottom-6 left-1/2 z-50 max-w-[calc(100vw-1rem)] -translate-x-1/2 select-none px-1.5 py-1 pb-[env(safe-area-inset-bottom)] sm:bottom-8"
    >
      <div className="relative flex items-center gap-1 rounded-full border border-white/20 bg-black/35 p-1.5 shadow-[0_20px_45px_-8px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.22)] ring-1 ring-white/10 backdrop-blur-2xl backdrop-saturate-200 sm:gap-1.5 sm:p-2">
        {sections.map((s) => (
          <Item key={s.id} href={`/#${s.id}`} label={s.label} active={onHome && active === s.id}>
            <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">{glyph[s.id]}</svg>
          </Item>
        ))}
        <span aria-hidden="true" className="mx-0.5 h-4 w-px shrink-0 bg-white/15" />
        <Item href={gh.href} label="GitHub" external>
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
        </Item>
        <Item href={li.href} label="LinkedIn" external>
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
        </Item>
        <Item href="/resume" label="Resume" active={pathname === "/resume"}>
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">{glyph.resume}</svg>
        </Item>
      </div>
    </motion.nav>
  );
}
