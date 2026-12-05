import Link from "next/link";
import { Card } from "../ui/Card";
import { TechChip, TechIcon } from "../ui/TechIcon";
import { accents } from "../../lib/site";

export function ProjectCard({ project: p }) {
  const color = accents[p.slug] || "#7aa7ff";
  return (
    <Card color={color}>
      <div className="relative h-44 overflow-hidden border-b border-white/10 bg-card-2">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        ) : (
          <>
            <span className="absolute -right-6 -top-10 select-none text-[11rem] font-semibold leading-none opacity-[0.07]" style={{ color }}>{p.title[0]}</span>
            <div className="absolute inset-0 flex items-center justify-center gap-4">
              {p.tech.slice(0, 4).map((t) => (
                <span key={t} className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/60" style={{ boxShadow: `0 10px 30px -12px ${color}` }}>
                  <TechIcon name={t} size={24} />
                </span>
              ))}
            </div>
          </>
        )}
        <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/70 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.2em] backdrop-blur" style={{ color }}>
          {p.kind}
        </span>
      </div>
      <div className="flex flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
          <span className="font-mono text-xs text-zinc-500">{p.year}</span>
        </div>
        <p className="mt-1 text-sm" style={{ color }}>{p.subtitle}</p>
        <p className="mt-4 text-sm leading-7 text-zinc-400">{p.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <li key={t}><TechChip name={t} /></li>
          ))}
        </ul>
        <Link
          href={`/work/${p.slug}`}
          className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-2 text-sm transition-colors group-hover:border-white/50 after:absolute after:inset-0 after:content-['']"
        >
          Read more
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </Card>
  );
}
