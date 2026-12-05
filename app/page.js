import { projects, experience, education, skills } from "../lib/content";
import { site, socials } from "../lib/site";
import { getHeat } from "../lib/heat";
import { Reveal, ScrollWords } from "../components/ui/motion";
import { TechIcon } from "../components/ui/TechIcon";
import { techInfo } from "../lib/tech";
import { Banner } from "../components/home/Banner";
import { Heat } from "../components/home/Heat";
import { Timeline } from "../components/home/Timeline";
import { ProjectCard } from "../components/home/ProjectCard";
import { CopyEmail } from "../components/home/CopyEmail";
import { SectionHead } from "../components/home/SectionHead";

export const metadata = { title: "Adarsh Chauhan, software engineer" };

const orgs = [
  { src: "/logos/nst.svg", name: "Newton School of Technology" },
  { src: "/logos/gssoc.png", name: "GirlScript Summer of Code" },
  { src: "/logos/modelsuite.png", name: "Modelsuite AI" },
];

const stackIcons = [...new Set(skills.flatMap((g) => g.items))].filter((n) => techInfo(n).path);

const Section = ({ id, children }) => (
  <section id={id} className="border-t border-dashed border-white/15 px-6 py-14">{children}</section>
);

export default async function Home() {
  const heat = await getHeat();
  const total = heat.days.reduce((n, d) => n + d[1], 0);
  return (
    <>
      <header id="top" className="px-6 pb-12 pt-6">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <Banner className="h-36 sm:h-48" />
          </div>
        </Reveal>
        <div className="relative -mt-12 flex items-end justify-between px-3">
          <Reveal delay={0.1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/avatar.jpg" alt="Adarsh Chauhan" width="112" height="112" className="h-28 w-28 rounded-full border-4 border-[#080808] bg-[#111] object-cover shadow-[0_0_0_1px_rgba(255,255,255,0.18)]" />
          </Reveal>
          <Reveal delay={0.2} className="flex gap-2 pb-1">
            {orgs.map((o) => (
              <span key={o.name} title={o.name} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={o.src} alt={o.name} width="22" height="22" className="h-[22px] w-[22px] object-contain" />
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
          <div className="rounded-2xl border border-white/10 bg-[#0b0b0c] p-4 sm:p-5">
            <div className="mb-4 flex items-baseline justify-between gap-2 text-xs">
              <p className="text-zinc-400"><span className="font-bold text-white">{total.toLocaleString("en-US")}</span> contributions</p>
            </div>
            <Heat days={heat.days} />
            <p className="mt-3 text-right text-[0.65rem] text-zinc-600">
              <a href="https://github.com/MRIARC-08" target="_blank" rel="noreferrer" className="transition-colors hover:text-white">github.com/MRIARC-08</a>
              {!heat.live ? ` · saved copy from ${heat.asOf}` : ""}
            </p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-4">
            {stackIcons.map((n) => (
              <li key={n} title={n}><TechIcon name={n} size={22} /></li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="experience">
        <SectionHead label="Experience" word="Work" />
        <Timeline items={experience} />
        <div className="mt-12">
          <h3 className="mb-4 text-[0.65rem] uppercase tracking-[0.25em] text-zinc-500">Education</h3>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {education.map((e) => (
              <li key={e.school} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-white">{e.school}</p>
                  <span className="text-[0.65rem] text-zinc-600">{e.period}</span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">{e.degree} · {e.grade}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="projects">
        <SectionHead label="Projects" word="Builds" />
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <Reveal key={p.slug} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="contact">
        <SectionHead label="Contact" word="Hello" />
        <Reveal>
          <div>
              <p className="text-sm leading-7 text-zinc-400">Open to internships, projects and open-source work. Email is the quickest way to reach me.</p>
              <CopyEmail email={site.email} />
              <ul className="mt-6 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-xs transition-colors hover:border-white/50 hover:text-white">{s.label}</a>
                  </li>
                ))}
                <li>
                  <a href={site.resumePdf} className="rounded-full border border-white/15 px-4 py-2 text-xs transition-colors hover:border-white/50 hover:text-white">Resume PDF</a>
                </li>
              </ul>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
