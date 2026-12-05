import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../lib/content";
import { accents } from "../../../lib/site";
import { Reveal, Figure } from "../../../components/ui/motion";
import { Card } from "../../../components/ui/Card";
import { Glow } from "../../../components/ui/Glow";
import { TechChip } from "../../../components/ui/TechIcon";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return { title: p ? `${p.title}, a project by Adarsh Chauhan` : "Project" };
}

function Block({ title, color, children }) {
  return (
    <Reveal className="mt-10">
      <h2 className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color }}>{title}</h2>
      <div className="mt-3 space-y-3 text-[0.95rem] leading-7 text-zinc-300">{children}</div>
    </Reveal>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const color = accents[p.slug] || "#7aa7ff";
  const paras = (v) => (Array.isArray(v) ? v : v ? [v] : []);
  const what = paras(p.whatItDoes).length ? paras(p.whatItDoes) : paras(p.story);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-20 pt-28">
      <Glow color={color} className="left-1/2 top-1/4 h-[420px] w-[520px] -translate-x-1/2" />
      <article className="relative z-10 w-full max-w-2xl">
        <Card color={color} tilt={false}>
          <div className="p-7 md:p-12">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color }}>
                {p.kind} · {p.year}{p.role ? ` · ${p.role}` : ""}
              </p>
              <h1 className="mt-4 font-serif text-5xl tracking-tight md:text-6xl">{p.title}</h1>
              <p className="mt-3 text-lg text-zinc-400">{p.subtitle}</p>
              {p.status ? <p className="mt-4 inline-block rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">{p.status}</p> : null}
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t}><TechChip name={t} /></li>
                ))}
              </ul>
            </Reveal>

            {p.shots?.length ? (
              <div className="mt-10">
                {p.shots.map((s) => (
                  <Figure key={s.src.slice(0, 40) + s.alt} src={s.src} alt={s.alt} caption={s.caption} />
                ))}
              </div>
            ) : null}

            <Block title="What it does" color={color}>
              {(what.length ? what : [p.description]).map((t, k) => <p key={k}>{t}</p>)}
            </Block>
            {p.whoFor ? <Block title="Who it is for" color={color}><p>{p.whoFor}</p></Block> : null}
            {p.myPart ? <Block title="My part" color={color}><p>{p.myPart}</p></Block> : null}
            {paras(p.howItWorks).length ? (
              <Block title="How it works" color={color}>
                <ol className="list-decimal space-y-2 pl-5 marker:text-zinc-500">
                  {paras(p.howItWorks).map((t, k) => <li key={k}>{t}</li>)}
                </ol>
              </Block>
            ) : null}

            <Reveal className="mt-10 flex flex-wrap gap-3">
              {p.live ? <a href={p.live} target="_blank" rel="noreferrer" className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black">Visit live site</a> : null}
              {p.repo ? <a href={p.repo} target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-5 py-2.5 text-sm transition-colors hover:border-white/60">{p.repo.includes("npmjs") ? "View on npm" : "View code"}</a> : null}
            </Reveal>

            <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6 text-sm">
              <Link href="/#projects" className="text-zinc-400 transition-colors hover:text-white">← All projects</Link>
              <Link href={`/work/${next.slug}`} className="text-zinc-400 transition-colors hover:text-white">Next: {next.title} →</Link>
            </div>
          </div>
        </Card>
      </article>
    </main>
  );
}
