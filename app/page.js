import Link from "next/link";
import { impactItems, experience, education, projects, skills } from "../lib/data";
import { pixelSky, nerraShot } from "../lib/banners";
import { HomeActivity } from "../components/home/HomeActivity";
import { Dock } from "../components/home/Dock";

// Which banner to show: "pixel" (pixel-art sky) or "nerra" (screenshot of NERRA).
const BANNER = process.env.NEXT_PUBLIC_HOME_BANNER === "nerra" ? "nerra" : "pixel";

const capabilities = [
  ["Frontend", "React / Next.js / Tailwind CSS / Framer Motion / TypeScript"],
  ["Backend", "Node.js / Python / MongoDB / PostgreSQL / REST APIs / GraphQL"],
  ["AI & ML", "OpenAI API / LangChain / HuggingFace / Vector Databases / Prompt Engineering"],
  ["Tools", "Git / GitHub / Docker / Vercel / AWS / Linux / CI/CD"],
];

const mono = { fontFamily: "var(--font-geist-mono), ui-monospace, monospace" };
const serif = { fontFamily: "var(--font-playfair), Georgia, serif" };

function SectionLabel({ children, accent }) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.28em] text-white">{children}</h2>
      <span className="h-px flex-1 bg-white/15" />
      {accent && (
        <span
          className="text-2xl italic text-white underline decoration-dotted decoration-white/50 underline-offset-4"
          style={serif}
        >
          {accent}
        </span>
      )}
    </div>
  );
}

function Chip({ children }) {
  return (
    <span className="rounded-md border border-white/15 px-2 py-0.5 text-[0.7rem] text-zinc-400">{children}</span>
  );
}

function Mark({ children }) {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#141414] text-[0.62rem] font-bold text-white">
      {children}
    </span>
  );
}

export default function Home() {
  const banner = BANNER === "nerra" ? nerraShot : pixelSky;

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-zinc-300" style={mono}>
      <div className="mx-auto max-w-[680px] border-x border-dashed border-white/15 px-5 pb-36 pt-8 sm:px-8">
        {/* Header card */}
        <header>
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={banner}
              alt={BANNER === "nerra" ? "NERRA, my story continuity checker for novelists" : "Pixel art sky"}
              className="h-[150px] w-full rounded-2xl border border-white/10 object-cover sm:h-[190px]"
              style={BANNER === "pixel" ? { imageRendering: "pixelated" } : undefined}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/profile.png"
              alt="Adarsh Chauhan"
              className="absolute -bottom-12 left-3 h-[104px] w-[104px] rounded-full border-4 border-[#0a0a0a] bg-[#1c1c1c] object-cover object-top sm:h-[120px] sm:w-[120px]"
            />
            <div className="absolute -bottom-12 right-1 hidden gap-2 sm:flex">
              <Mark>MS</Mark>
              <Mark>GS</Mark>
              <Mark>NST</Mark>
            </div>
          </div>

          <div className="mt-16">
            <h1 className="text-[2.6rem] leading-none text-white sm:text-5xl" style={serif}>
              Adarsh Chauhan
            </h1>
            <p className="mt-4 text-base font-bold text-white">Software Engineer × Open Source</p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              B.Tech (AI) @ Newton School of Technology · Software Engineering Intern @ Modelsuite AI · Project Admin @ GSSoC 2026
            </p>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-zinc-400">
              <span>Sonipat, India</span>
              <a className="hover:text-white" href="mailto:adarsh.c25622@nst.rishihood.edu.in">
                adarsh.c25622@nst.rishihood.edu.in
              </a>
            </p>
          </div>
        </header>

        {/* About */}
        <section className="mt-14">
          <SectionLabel accent="Life">About me</SectionLabel>
          <p className="text-[0.95rem] leading-8 text-zinc-300">
            I am a computer science student who builds <b className="text-white">full-stack</b> and{" "}
            <b className="text-white">AI products</b> with Next.js, Python and Node. I also maintain open-source
            projects and help other contributors ship.
          </p>
          <blockquote className="mt-6 border-l-2 border-white/30 pl-4 text-sm italic leading-7 text-zinc-400">
            I engineer digital experiences that bridge the gap between high-end aesthetics and highly scalable
            architecture.
          </blockquote>
        </section>

        {/* Impact */}
        <section className="mt-14">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {impactItems.map((i) => (
              <div key={i.label} className="rounded-xl border border-white/10 px-3 py-3">
                <div className="text-2xl text-white" style={serif}>{i.value}</div>
                <div className="mt-1 text-[0.68rem] uppercase tracking-wider text-zinc-500">{i.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Stack & activity */}
        <section className="mt-14">
          <SectionLabel accent="Craft">Stack &amp; activity</SectionLabel>
          <dl className="space-y-3 text-sm">
            {capabilities.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[88px_1fr] gap-3">
                <dt className="text-white">{k}</dt>
                <dd className="text-zinc-400">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 flex flex-wrap gap-2">
            {[...skills.languages, ...skills.frameworks].map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-white/10 p-4">
            <HomeActivity />
          </div>
        </section>

        {/* Experience */}
        <section className="mt-14">
          <SectionLabel accent="Work">Experience</SectionLabel>
          <div className="space-y-8">
            {experience.map((e) => (
              <article key={e.label}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-base font-bold text-white">{e.label}</h3>
                  <span className="text-xs text-zinc-500">{e.period}</span>
                </div>
                <p className="mt-1 text-sm text-zinc-400">{e.role}</p>
                <p className="mt-3 text-sm leading-7 text-zinc-300">{e.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {e.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-14" id="projects">
          <SectionLabel accent="Products">Projects</SectionLabel>
          <div className="space-y-5">
            {projects.map((p) => (
              <article key={p.slug} className="rounded-2xl border border-white/10 p-4">
                {p.coverImage && p.coverImage.startsWith("/") && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.coverImage}
                    alt={`${p.title} screenshot`}
                    loading="lazy"
                    className="mb-4 h-40 w-full rounded-lg border border-white/10 object-cover object-top"
                  />
                )}
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-xl text-white" style={serif}>{p.title}</h3>
                  <span className="text-xs text-zinc-500">{p.role}</span>
                </div>
                <p className="mt-1 text-sm text-zinc-400">{p.subtitle}</p>
                <p className="mt-3 text-sm leading-7 text-zinc-300">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
                <div className="mt-4 flex gap-5 text-sm">
                  <Link href={`/work/${p.slug}`} className="text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                    Read more
                  </Link>
                  {p.href && (
                    <a href={p.href} target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white">
                      Link ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm">
            <Link href="/work" className="text-zinc-400 hover:text-white">All work →</Link>
          </p>
        </section>

        {/* Education */}
        <section className="mt-14">
          <SectionLabel accent="Learning">Education</SectionLabel>
          <div className="space-y-5">
            {education.map((e) => (
              <article key={e.school}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-sm font-bold text-white">{e.school}</h3>
                  <span className="text-xs text-zinc-500">{e.period}</span>
                </div>
                <p className="mt-1 text-sm text-zinc-400">
                  {e.degree} · {e.grade}
                </p>
              </article>
            ))}
          </div>
        </section>

        <footer className="mt-16 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-500">
          <Link href="/about" className="hover:text-white">About</Link>
          <Link href="/work" className="hover:text-white">Work</Link>
          <Link href="/resume" className="hover:text-white">Resume</Link>
        </footer>
      </div>
      <Dock />
    </main>
  );
}
