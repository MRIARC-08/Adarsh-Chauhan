"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const items = [
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [prev, setPrev] = useState(pathname);
  if (prev !== pathname) {
    setPrev(pathname);
    setOpen(false);
  }

  // Highlight the section that is on screen (home page only).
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
        setActive(best);
      },
      { rootMargin: "-20% 0px -45% 0px", threshold: [0.02, 0.2, 0.5, 0.8] }
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [onHome]);

  const current = onHome ? active : "";

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-4"
    >
      <nav
        aria-label="Main"
        className="hidden max-w-full items-center gap-1 rounded-full sm:flex border border-white/10 bg-black/70 p-1.5 shadow-[0_10px_40px_-10px_rgba(122,167,255,0.35)] backdrop-blur-xl"
      >
        <Link href="/" className="shrink-0 rounded-full px-3 py-2 font-serif text-lg leading-none">
          A<span className="text-[#7aa7ff]">.</span>
        </Link>
        {items.map((i) => (
          <Link
            key={i.id}
            href={`/#${i.id}`}
            className={`relative shrink-0 rounded-full px-3.5 py-2 text-[0.8rem] transition-colors ${
              current === i.id ? "text-black" : "text-zinc-400 hover:text-white"
            }`}
          >
            {current === i.id && (
              <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
            )}
            <span className="relative">{i.label}</span>
          </Link>
        ))}
        <Link
          href="/resume"
          className={`shrink-0 rounded-full border border-white/15 px-3.5 py-2 text-[0.8rem] transition-colors hover:border-white/40 ${
            pathname === "/resume" ? "bg-white text-black" : "text-zinc-200"
          }`}
        >
          Resume
        </Link>
      </nav>

      <div className="flex w-full items-center justify-between rounded-full border border-white/10 bg-black/70 py-1.5 pl-2 pr-1.5 backdrop-blur-xl sm:hidden">
        <Link href="/" className="rounded-full px-3 py-2 font-serif text-lg leading-none">
          A<span className="text-[#7aa7ff]">.</span>
        </Link>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-sm"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-3 top-[4.5rem] rounded-3xl border border-white/10 bg-black/90 p-3 shadow-[0_20px_60px_-10px_rgba(122,167,255,0.35)] backdrop-blur-xl sm:hidden"
          >
            {[...items.map((i) => ({ href: `/#${i.id}`, label: i.label })), { href: "/resume", label: "Resume" }].map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3.5 text-base text-zinc-200 active:bg-white/10">
                {l.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
