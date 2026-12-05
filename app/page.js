import Link from "next/link";
import { projects, experience, education, skills } from "../lib/content";
import { site, socials } from "../lib/site";
import { getHeat } from "../lib/heat";
import { Reveal, ScrollWords } from "../components/ui/motion";
import { TechIcon } from "../components/ui/TechIcon";
import { techInfo } from "../lib/tech";
import { Banner } from "../components/home/Banner";
import { Heat } from "../components/home/Heat";
import { ConnectModal } from "../components/home/ConnectModal";
import { Timeline } from "../components/home/Timeline";
import { FeaturedProject } from "../components/home/FeaturedProject";
import { SectionHead } from "../components/home/SectionHead";
import WalkingCat from "../components/shell/WalkingCat";

export const metadata = { title: "Adarsh Chauhan, software engineer" };

const orgs = [
  { src: "/logos/gssoc.png", name: "GirlScript Summer of Code" },
  { src: "/logos/modelsuite.png", name: "Modelsuite AI" },
];

const featuredSlugs = ["nerra", "tch-tools", "biscuit"];

const stackIcons = [...new Set(skills.flatMap((g) => g.items))].filter((n) => techInfo(n).path);

const Section = ({ id, children }) => (
  <section id={id} className="px-6 py-12">{children}</section>
);

export default async function Home() {
  const featured = featuredSlugs.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);
  const heat = await getHeat();
  const total = heat.days.reduce((n, d) => n + d[1], 0);
  return (
    <>
      <header id="top" className="px-6 pb-12 pt-6">
        <Reveal>
          <div className="overflow-hidden rounded-2xl">
            <Banner className="h-36 sm:h-48" />
          </div>
        </Reveal>
        <div className="relative -mt-12 flex items-end justify-between px-3">
          <Reveal delay={0.1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/avatar.jpg" alt="Adarsh Chauhan" width="112" height="112" className="h-28 w-28 rounded-full border-4 border-[#080808] bg-[#111] object-cover shadow-[0_0_0_1px_rgba(255,255,255,0.18)]" />
          </Reveal>
          <Reveal delay={0.2} className="flex items-center gap-3 pb-1">
            {orgs.map((o) => (
              <span key={o.name} title={o.name} className="flex h-9 w-9 items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={o.src} alt={o.name} width="32" height="32" className="h-8 w-8 object-contain" />
              </span>
            ))}
          </Reveal>
        </div>
        <Reveal delay={0.25} className="mt-5 px-1">
          <h1 className="font-serif text-5xl tracking-tight text-white sm:text-6xl">Adarsh Chauhan</h1>
          <p className="mt-3 text-base font-bold text-white">Software engineer</p>
          <p className="mt-3 text-sm leading-6 text-zinc-500">B.Tech (AI) at Newton School of Technology · Project Admin, GSSoC 2026</p>
          <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-zinc-500">
            <span>{site.location}</span>
            <a href={`mailto:${site.email}`} className="break-all text-zinc-300 transition-colors hover:text-white">{site.email}</a>
          </p>
        </Reveal>
      </header>

      <Section id="about">
        <SectionHead label="About me" word="Life" />
        <ScrollWords
          className="text-[0.95rem] leading-8 text-zinc-400"
          text="I am a B.Tech student in artificial intelligence who builds things people can use. I work across web apps, AI tools and the backends behind them. I also help open-source projects grow by reviewing code and guiding new contributors."
          accent={["artificial", "web", "ai", "backends", "open-source"]}
        />
      </Section>

      <Section id="stack">
        <SectionHead label="Stack & activity" />
        <Reveal>
          <Heat days={heat.days} total={total} note={!heat.live ? `saved copy from ${heat.asOf}` : ""} />
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-4">
            {stackIcons.map((n) => (
              <li key={n} className="group relative" tabIndex={0} aria-label={n}>
                <TechIcon name={n} size={22} />
                <span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-black px-2 py-1 text-[0.65rem] text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus:opacity-100">{n}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="experience">
        <SectionHead label="Experience" word="Work" />
        <Timeline items={experience} />
        <div className="mt-12">
          <h3 className="mb-4 text-[0.65rem] uppercase tracking-[0.25em] text-zinc-500">Education</h3>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex shrink-0 items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/nst.svg" alt="Newton School of Technology" width="36" height="36" className="h-9 w-9 object-contain" />
              <span aria-hidden="true" className="text-xs text-zinc-500">×</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logos/rishihood.png" alt="Rishihood University" width="72" height="29" className="h-8 w-auto object-contain" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-white">Newton School of Technology × Rishihood University</p>
                <span className="text-[0.65rem] text-zinc-600">{education[0].period}</span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">{education[0].degree} · {education[0].grade}</p>
            </div>
          </div>
        </div>
      </Section>

      <Section id="projects">
        <SectionHead label="Projects" word="Builds" />
        <div className="space-y-10">
          {featured.map((p) => (
            <Reveal key={p.slug}>
              <FeaturedProject project={p} />
            </Reveal>
          ))}
        </div>
        <Link href="/projects" className="group mt-10 inline-flex items-center gap-2 text-xs text-zinc-400 transition-colors hover:text-white">
          <span>View all projects ({projects.length})</span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </Section>

      <Section id="contact">
        <SectionHead label="Contact" word="Hello" />
        <Reveal>
          <p className="text-sm leading-7 text-zinc-400">Open to internships, projects and open-source work. Email is the quickest way to reach me.</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a href={`mailto:${site.email}`} className="text-sm text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white">{site.email}</a>
            <ConnectModal email={site.email} />
          </div>
        </Reveal>
        <Reveal className="mt-8">
          <ul>
            {[...socials, { label: "Resume PDF", href: site.resumePdf }].map((s) => (
              <li key={s.label} className="border-b border-white/[0.06] first:border-t">
                <a href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center justify-between py-3.5 text-sm text-zinc-300 transition-colors hover:text-white">
                  <span className="font-semibold text-white">{s.label}</span>
                  <span aria-hidden="true" className="text-zinc-600 transition-all group-hover:translate-x-0.5 group-hover:text-white">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {/* Pixel banner that ends the page, shaped like the one on aryy.in. The copyright sits inside it. */}
      <div className="relative -mt-4 h-72 select-none overflow-hidden sm:h-80" style={{ clipPath: "ellipse(85% 100% at 50% 100%)" }}>
        <Banner className="h-full" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-[#080808]/90 via-[#080808]/30 to-transparent" />
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center px-6 pt-20 text-center">
          <p className="font-serif text-3xl text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.75)] sm:text-4xl">Let&apos;s build something together</p>
        </div>
        <p className="pointer-events-none absolute inset-x-0 bottom-28 z-10 px-6 text-center text-xs text-white/70 [text-shadow:0_1px_8px_rgba(0,0,0,0.8)]">© {new Date().getFullYear()} {site.name} · {site.location}</p>
      </div>

      {/* The NERRA cat wandering the page. Desktop only; off on phones, still with reduced motion. */}
      <WalkingCat />
    </>
  );
}
