import Link from "next/link";
import { Card } from "../ui/Card";
import { TechChip, TechIcon } from "../ui/TechIcon";

// Compact row like the reference's product list: small cover on the left, title, short text and tags on the right.
export function ProjectCard({ project: p }) {
  return (
    <Card tilt={false} layers={false}>
      <div className="flex gap-4 p-3">
        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#0d0d0e] sm:h-24 sm:w-32">
          {p.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
          ) : (
            <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-1.5 p-2">
              {p.tech.slice(0, 4).map((t) => (
                <span key={t} className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-black">
                  <TechIcon name={t} size={14} />
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-sm font-bold text-white">{p.title}</h3>
            <span aria-hidden="true" className="text-xs text-zinc-500 transition-colors group-hover:text-white">↗</span>
          </div>
          <p className="mt-1 truncate text-[0.72rem] leading-5 text-zinc-500">{p.subtitle}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {p.tech.slice(0, 4).map((t) => (
              <li key={t}><TechChip name={t} icon={false} /></li>
            ))}
          </ul>
          <div className="mt-auto flex items-center justify-between pt-2 text-[0.65rem] text-zinc-600">
            <span>{p.kind} · {p.year}</span>
            <Link href={`/work/${p.slug}`} className="text-zinc-400 transition-colors group-hover:text-white after:absolute after:inset-0 after:content-['']">Read more →</Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
