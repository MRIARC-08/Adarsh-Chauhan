import Link from "next/link";
import { Card } from "../ui/Card";
import { TechChip, TechIcon } from "../ui/TechIcon";

// Flat card like the reference: a cover strip, title with an arrow, short text, small black tags.
export function ProjectCard({ project: p }) {
  return (
    <Card tilt={false} layers={false} className="h-full">
      <div className="relative h-28 overflow-hidden border-b border-white/10 bg-[#0d0d0e]">
        {p.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center gap-3">
            {p.tech.slice(0, 4).map((t) => (
              <span key={t} className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-black">
                <TechIcon name={t} size={20} />
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="flex h-[calc(100%-7rem)] flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-bold text-white">{p.title}</h3>
          <span aria-hidden="true" className="text-xs text-zinc-500 transition-colors group-hover:text-white">↗</span>
        </div>
        <p className="mt-2 text-[0.72rem] leading-5 text-zinc-500">{p.subtitle}</p>
        <p className="mt-2 line-clamp-4 text-[0.72rem] leading-5 text-zinc-400">{p.description}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <li key={t}><TechChip name={t} icon={false} /></li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between pt-4 text-[0.65rem] text-zinc-600">
          <span>{p.kind} · {p.year}</span>
          <Link href={`/work/${p.slug}`} className="text-zinc-400 transition-colors group-hover:text-white after:absolute after:inset-0 after:content-['']">Read more →</Link>
        </div>
      </div>
    </Card>
  );
}
