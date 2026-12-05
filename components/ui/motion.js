"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  animate,
  MotionConfig,
} from "framer-motion";
import { useEffect, useState } from "react";

const ease = [0.16, 1, 0.3, 1];

// Honors the visitor's "reduce motion" setting for every animation below.
export function Motion({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

// Fade and rise once, when the block enters the screen.
export function Reveal({ children, delay = 0, y = 28, className = "", as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </Tag>
  );
}

// Headline lines slide up out of a mask, one after another.
export function MaskLines({ lines, className = "", lineClass = "", delay = 0, stagger = 0.12, as = "h1" }) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial="hidden" animate="show" transition={{ staggerChildren: stagger, delayChildren: delay }}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className={`block ${lineClass}`}
            variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 1.1, ease }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

// Words light up as you scroll past a statement.
function Word({ children, progress, range, className }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className={`inline-block ${className}`}>
      {children}
    </motion.span>
  );
}

export function ScrollWords({ text, className = "", accent = [] }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1.6 / words.length);
        const isAccent = accent.some((a) => w.toLowerCase().includes(a));
        return (
          <span key={i}>
            <Word
              progress={scrollYProgress}
              range={[start, end]}
              className={isAccent ? "font-serif italic text-[#7aa7ff]" : ""}
            >
              {w}
            </Word>{" "}
          </span>
        );
      })}
    </p>
  );
}

// Number that counts up when it comes into view.
export function Counter({ value, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const target = parseFloat(value);
  const decimals = (String(value).split(".")[1] || "").length;
  const [shown, setShown] = useState(decimals ? (0).toFixed(decimals) : "0");

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.8,
      ease,
      onUpdate: (v) => setShown(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, target, decimals]);

  return (
    <span ref={ref} className={className}>
      {inView ? shown : decimals ? (0).toFixed(decimals) : "0"}
    </span>
  );
}

// Thin bar at the top that fills as the page scrolls.
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-[#7aa7ff]"
    />
  );
}

// A line that draws itself down a section as you scroll.
export function DrawLine({ targetRef, className = "" }) {
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div aria-hidden="true" style={{ scaleY }} className={`origin-top bg-[#7aa7ff] ${className}`} />;
}

// Image that settles from slightly zoomed-in as it scrolls into view.
export function Figure({ src, alt, caption }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  return (
    <figure ref={ref}>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-card-2">
        <motion.img src={src} alt={alt} style={{ scale }} className="block w-full" loading="lazy" />
      </div>
      {caption ? <figcaption className="mt-3 font-mono text-xs text-zinc-500">{caption}</figcaption> : null}
    </figure>
  );
}

// A list whose items rise in one after another.
export function Stagger({ items, className = "", itemClass = "", as = "ul" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: 0.1 }}
    >
      {items.map((it, i) => (
        <motion.li
          key={i}
          className={itemClass}
          variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.7, ease }}
        >
          {it}
        </motion.li>
      ))}
    </Tag>
  );
}
