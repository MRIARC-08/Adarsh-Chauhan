import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../lib/content";
import { MaskLines, Reveal, Figure, Stagger } from "../../../components/ui/motion";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.description } : {};
}

// One template for every project page. A section only shows if the project has that text.
function Section({ label, children }) {
  return (
    <section>
      <Reveal as="h2" y={10} className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-sky">
        {label}
      </Reveal>
      {children}
    </section>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  const meta = [
    ["Role", p.role],
    ["Year", p.year],
    ["Status", p.status],
  ].filter(([, v]) => v);

  const links = [
    p.live && ["Live site", p.live],
    p.repo && ["Source code", p.repo],
  ].filter(Boolean);

  return (
    <article>
      <header className="mx-auto max-w-6xl px-6 pb-14 pt-36 md:pt-44">
        <Reveal y={10}>
          <Link href="/work" className="link-line font-mono text-xs uppercase tracking-[0.2em] text-muted hover:text-paper">
            ← All work
          </Link>
        </Reveal>
        <MaskLines
          lines={[p.title]}
          className="mt-8 font-serif text-[clamp(3.5rem,11vw,9rem)] leading-[0.95] tracking-tight"
          delay={0.1}
        />
        <Reveal as="p" delay={0.4} className="mt-6 max-w-2xl text-xl leading-8 text-muted">
          {p.subtitle}
        </Reveal>
      </header>

      <div className="mx-auto grid max-w-6xl gap-14 px-6 pb-24 md:grid-cols-[17rem_1fr]">
        <Reveal as="aside" className="space-y-8 md:sticky md:top-28 md:self-start">
          {meta.map(([k, v]) => (
            <div key={k}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky">{k}</p>
              <p className="mt-2 leading-7">{v}</p>
            </div>
          ))}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky">Stack</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          {links.length > 0 && (
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky">Links</p>
              <ul className="mt-3 space-y-2 text-sm">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" className="link-line">
                      {label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Reveal>

        <div className="space-y-20">
          {p.shots.length > 0 && (
            <div className="space-y-8">
              {p.shots.map((s, n) => (
                <Figure key={n} src={s.src} alt={s.alt} caption={s.caption} />
              ))}
            </div>
          )}

          <Section label="What it does">
            <div className="space-y-6">
              {(p.whatItDoes ?? [p.description]).map((t, n) => (
                <Reveal key={n} as="p" className="text-xl leading-9 text-paper/90">
                  {t}
                </Reveal>
              ))}
            </div>
          </Section>

          {p.whoFor && (
            <Section label="Who it is for">
              <Reveal as="p" className="text-xl leading-9 text-paper/90">
                {p.whoFor}
              </Reveal>
            </Section>
          )}

          {p.myPart && (
            <Section label="My part">
              <Reveal as="p" className="text-xl leading-9 text-paper/90">
                {p.myPart}
              </Reveal>
            </Section>
          )}

          <Section label={p.howItWorks ? "How it works" : "How it is built"}>
            <Stagger
              className="space-y-5"
              itemClass="flex gap-4 leading-8 text-muted"
              items={(p.howItWorks ?? p.story).map((t, n) => (
                <>
                  <span className="mt-1 font-mono text-xs text-sky">{String(n + 1).padStart(2, "0")}</span>
                  <span>{t}</span>
                </>
              ))}
            />
          </Section>
        </div>
      </div>

      <Link href={`/work/${next.slug}`} className="group block border-y border-line bg-ink-2 py-20 transition-colors hover:bg-ink-3">
        <div className="mx-auto max-w-6xl px-6">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-sky">Next project</p>
          <p className="mt-4 font-serif text-5xl transition-transform duration-500 group-hover:translate-x-3 md:text-8xl">
            {next.title} <span className="text-sky">→</span>
          </p>
        </div>
      </Link>
    </article>
  );
}
