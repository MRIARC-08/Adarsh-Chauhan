import Link from "next/link";
import { projects, impact, experience, education, skills } from "../lib/content";
import { site, socials } from "../lib/site";
import { Reveal, MaskLines, ScrollWords, Counter, Stagger } from "../components/ui/motion";
import { Card } from "../components/ui/Card";
import { Glow } from "../components/ui/Glow";
import { TechIcon } from "../components/ui/TechIcon";
import { techInfo } from "../lib/tech";
import { HeroIcons } from "../components/home/HeroIcons";
import { Timeline } from "../components/home/Timeline";
import { ProjectCard } from "../components/home/ProjectCard";
import { CopyEmail } from "../components/home/CopyEmail";

export const metadata = { title: "Adarsh Chauhan, software engineer" };

function Heading({ label, children }) {
  return (
    <Reveal className="mb-12 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-500">{label}</p>
      <h2 className="mt-3 font-serif text-5xl tracking-tight md:text-6xl">{children}</h2>
    </Reveal>
  );
}

export default function Home() {
  const colors = ["#7aa7ff", "#34d399", "#a78bfa", "#fbbf24"];
  return (
    <main className="overflow-x-clip">
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
        <Glow color="#7aa7ff" className="-left-40 top-10 h-[420px] w-[420px]" />
        <Glow color="#a78bfa" className="-right-40 top-40 h-[420px] w-[420px]" delay="-6s" />
        <Glow color="#34d399" className="bottom-0 left-1/3 h-[300px] w-[500px]" delay="-12s" />
        <HeroIcons />
        <div className="relative z-10 text-center">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-400">{site.role} · {site.location}</p>
          </Reveal>
          <MaskLines lines={["Adarsh", "Chauhan"]} className="mt-6 font-serif text-[16vw] leading-[0.9] tracking-tight sm:text-8xl md:text-9xl" />
          <Reveal delay={0.5}>
            <p className="mx-auto mt-8 max-w-md text-base leading-7 text-zinc-400">
              I build web apps and AI tools, and I help run open-source projects.
            </p>
          </Reveal>
          <Reveal delay={0.65} className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/#projects" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black shadow-[0_0_40px_-8px_#7aa7ff] transition-transform hover:scale-105">
              See my work
            </Link>
            <Link href="/#contact" className="rounded-full border border-white/20 px-6 py-3 text-sm transition-colors hover:border-white/60">
              Get in touch
            </Link>
          </Reveal>
        </div>
      </section>

      <section id="about" className="relative mx-auto max-w-5xl px-6 py-28">
        <Heading label="About">A bit about me</Heading>
        <ScrollWords
          className="mx-auto max-w-3xl text-center text-2xl leading-[1.5] md:text-3xl"
          text="I am a B.Tech student in artificial intelligence who likes building things people can use. I work across the web and AI: apps, tools and the backends behind them. I also help open-source projects grow by reviewing code and guiding new contributors."
          accent={["artificial", "open-source"]}
        />
        <div className="mt-16 grid grid-cols-2 gap-5 md:grid-cols-4">
          {impact.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08}>
              <Card color={colors[i % 4]}>
                <div className="p-6 text-center">
                  <p className="text-5xl font-semibold tracking-tight" style={{ color: colors[i % 4] }}>
                    <Counter value={m.value} />
                  </p>
                  <p className="mt-2 text-sm font-medium">{m.label}</p>
                  <p className="mt-2 text-xs leading-5 text-zinc-500">{m.note}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="stack" className="relative mx-auto max-w-6xl px-6 py-28">
        <Glow color="#fbbf24" className="right-0 top-20 h-[300px] w-[300px]" />
        <Heading label="Stack">What I work with</Heading>
        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.06}>
              <Card color={colors[i % 4]} tilt={false}>
                <div className="p-6 md:p-8">
                  <h3 className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: colors[i % 4] }}>{g.group}</h3>
                  <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4">
                    {g.items.map((s) => (
                      <li key={s}>
                        <div
                          className="flex h-full flex-col items-center gap-2 rounded-2xl border border-white/10 bg-black/60 px-2 py-4 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-white/30"
                          style={{ "--c": techInfo(s).color }}
                        >
                          <TechIcon name={s} size={28} />
                          <span className="text-[0.7rem] leading-4 text-zinc-400">{s}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="experience" className="relative mx-auto max-w-5xl px-6 py-28">
        <Heading label="Experience">Where I have worked</Heading>
        <Timeline items={experience} />
        <div className="mx-auto mt-16 grid max-w-3xl gap-4 md:grid-cols-3">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.08}>
              <Card color={colors[(i + 1) % 4]} tilt={false} layers={false}>
                <div className="p-5">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-zinc-500">{e.period}</p>
                  <h3 className="mt-2 text-sm font-semibold leading-5">{e.school}</h3>
                  <p className="mt-1 text-xs leading-5 text-zinc-400">{e.degree}</p>
                  <p className="mt-3 text-xs" style={{ color: colors[(i + 1) % 4] }}>{e.grade}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
        <Glow color="#f472b6" className="-left-20 top-40 h-[360px] w-[360px]" />
        <Heading label="Projects">Things I have built</Heading>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.1}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="relative mx-auto max-w-3xl px-6 py-28">
        <Glow color="#7aa7ff" className="left-1/4 top-10 h-[300px] w-[400px]" />
        <Reveal>
          <Card color="#7aa7ff" tilt={false}>
            <div className="p-8 text-center md:p-14">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-zinc-500">Contact</p>
              <h2 className="mt-3 font-serif text-5xl tracking-tight md:text-6xl">Let us talk</h2>
              <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-zinc-400">
                Open to internships, projects and open-source work. Email is the quickest way to reach me.
              </p>
              <CopyEmail email={site.email} />
              <ul className="mt-8 flex flex-wrap justify-center gap-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-5 py-2 text-sm transition-colors hover:border-white/50">
                      {s.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={site.resumePdf} className="rounded-full border border-white/15 px-5 py-2 text-sm transition-colors hover:border-white/50">
                    Resume PDF
                  </a>
                </li>
              </ul>
            </div>
          </Card>
        </Reveal>
      </section>
    </main>
  );
}
