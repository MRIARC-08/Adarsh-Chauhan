import { resume, education } from "../../lib/content";
import { site } from "../../lib/site";
import { Reveal } from "../../components/ui/motion";

export const metadata = { title: "Resume, Adarsh Chauhan" };

function Section({ title, children }) {
  return (
    <Reveal className="mt-10">
      <h2 className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-white">{title}</h2>
      <div className="mt-4 space-y-8">{children}</div>
    </Reveal>
  );
}

function Entry({ title, meta, sub, bullets }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-base font-semibold text-white">{title}</h3>
        <span className="font-mono text-xs text-zinc-500">{meta}</span>
      </div>
      {sub ? <p className="mt-1 text-sm text-zinc-400">{sub}</p> : null}
      {bullets?.length ? (
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-zinc-300 marker:text-zinc-600">
          {bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
      ) : null}
    </div>
  );
}

export default function Resume() {
  return (
    <div className="flex min-h-screen justify-center px-5 pb-28 pt-10">
      <div className="w-full">
        <div className="px-1">
            <Reveal>
              <h1 className="font-serif text-5xl tracking-tight text-white">Adarsh Chauhan</h1>
              <p className="mt-2 text-zinc-400">{site.role} · {site.email}</p>
              <a href={site.resumePdf} className="mt-6 inline-block rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black ">Download PDF</a>
            </Reveal>
            <Section title="Experience">
              {resume.experience.map((e) => (
                <Entry key={e.company} title={`${e.role}, ${e.company}`} meta={e.period} sub={e.tech} bullets={e.bullets} />
              ))}
              {resume.extra.map((e) => (
                <Entry key={e.title} title={e.title} meta={e.period} sub={e.project} bullets={e.bullets} />
              ))}
            </Section>
            <Section title="Projects">
              {resume.projects.map((p) => (
                <Entry key={p.name} title={p.name} meta={p.period} sub={p.techStack} bullets={p.bullets} />
              ))}
            </Section>
            <Section title="Skills">
              <p className="text-sm leading-7 text-zinc-300"><span className="text-zinc-500">Languages: </span>{resume.skills.languages}</p>
              <p className="text-sm leading-7 text-zinc-300"><span className="text-zinc-500">Frameworks and tools: </span>{resume.skills.frameworks}</p>
            </Section>
            <Section title="Education">
              {education.map((e) => (
                <Entry key={e.school} title={e.school} meta={e.period} sub={`${e.degree} · ${e.grade}`} />
              ))}
            </Section>
          </div>
      </div>
    </div>
  );
}
