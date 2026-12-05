import Link from "next/link";
import { projects, impact, experience, skills } from "../lib/content";
import { site } from "../lib/site";
import { PixelSky } from "../components/ui/PixelSky";
import { Marquee } from "../components/ui/Marquee";
import { MaskLines, Reveal, ScrollWords, Counter } from "../components/ui/motion";
import { WorkRow } from "../components/home/WorkRow";
import { Timeline } from "../components/home/Timeline";

const stackItems = skills.flatMap((g) => g.items);
const featured = projects.filter((p) => p.featured);

function Label({ children }) {
  return (
    <Reveal as="p" y={10} className="mb-10 font-mono text-xs uppercase tracking-[0.25em] text-sky">
      {children}
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden">
        <PixelSky />
        <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-6 pb-16 pt-40 md:grid-cols-[1fr_auto] md:items-end md:pb-24">
          <div>
            <Reveal as="p" y={10} delay={0.1} className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-muted">
              {site.role} · {site.location}
            </Reveal>
            <MaskLines
              lines={["Adarsh", <span key="c" className="italic text-sky">Chauhan</span>]}
              className="font-serif text-[clamp(4rem,15vw,13rem)] leading-[0.88] tracking-tight"
              delay={0.2}
            />
            <Reveal as="p" delay={0.9} className="mt-10 max-w-xl text-lg leading-8 text-muted">
              I build full-stack and AI products, and I look after open-source projects. Right now I am working on{" "}
              <Link href="/work/nerra" className="link-line text-paper">
                NERRA
              </Link>
              , a continuity checker for novelists.
            </Reveal>
            <Reveal delay={1.05} className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/work"
                className="rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition-transform duration-300 hover:-translate-y-0.5"
              >
                See my work
              </Link>
              <Link
                href="/resume"
                className="rounded-full border border-line px-6 py-3 text-sm transition-colors hover:border-paper"
              >
                Resume
              </Link>
            </Reveal>
          </div>
          <Reveal delay={1.1} y={40} className="hidden md:block">
            <div className="w-56 -rotate-3 rounded-2xl border border-line bg-ink-2 p-3 transition-transform duration-500 hover:rotate-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/profile.png" alt="Adarsh Chauhan" className="h-64 w-full rounded-xl bg-ink-3 object-cover object-top" />
              <p className="px-1 pb-1 pt-3 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">B.Tech, AI · 2029</p>
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee items={stackItems} />

      {/* Intro statement */}
      <section className="mx-auto max-w-6xl px-6 py-32 md:py-44">
        <Label>01 · Approach</Label>
        <ScrollWords
          text="I engineer digital experiences that bridge the gap between high-end aesthetics and highly scalable architecture."
          accent={["aesthetics", "architecture"]}
          className="font-serif text-4xl leading-[1.12] md:text-7xl"
        />
      </section>

      {/* Selected work */}
      <section className="mx-auto max-w-6xl px-6 pb-32">
        <Label>02 · Selected work</Label>
        <div className="border-b border-line">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <WorkRow project={p} index={i} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <Link href="/work" className="link-line font-mono text-xs uppercase tracking-[0.2em]">
            All {projects.length} projects →
          </Link>
        </Reveal>
      </section>

      {/* Numbers */}
      <section className="border-y border-line bg-ink-2">
        <div className="mx-auto grid max-w-6xl gap-px px-6 py-20 sm:grid-cols-2 md:grid-cols-4">
          {impact.map((i, n) => (
            <Reveal key={i.label} delay={n * 0.08} className="py-6">
              <p className="font-serif text-6xl md:text-7xl">
                <Counter value={i.value} />
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-sky">{i.label}</p>
              <p className="mt-2 max-w-[16rem] text-sm leading-6 text-muted">{i.note}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-6xl px-6 py-32 md:py-44">
        <Label>03 · Experience</Label>
        <Timeline items={experience} />
      </section>
    </>
  );
}
