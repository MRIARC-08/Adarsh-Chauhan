import { education, experience, resume } from "../../lib/content";
import { site, socials } from "../../lib/site";
import { PageHeader } from "../../components/ui/PageHeader";
import { Reveal } from "../../components/ui/motion";

export const metadata = {
  title: "Resume",
  description: "Resume of Adarsh Chauhan: experience, projects, skills and education.",
};

function Block({ title, children }) {
  return (
    <section className="grid gap-6 border-t border-line py-12 md:grid-cols-[12rem_1fr]">
      <Reveal as="h2" y={10} className="font-mono text-xs uppercase tracking-[0.25em] text-sky">
        {title}
      </Reveal>
      <div className="space-y-12">{children}</div>
    </section>
  );
}

function Bullets({ items }) {
  return (
    <ul className="mt-4 space-y-2 text-muted">
      {items.map((b) => (
        <li key={b} className="flex gap-3 leading-7">
          <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-sky" />
          {b}
        </li>
      ))}
    </ul>
  );
}

export default function ResumePage() {
  return (
    <>
      <PageHeader label="Resume" lines={["Adarsh Chauhan"]} intro={`${site.location} · ${site.email}`} />
      <div className="mx-auto max-w-6xl px-6 pb-32">
        <Reveal className="mb-12 flex flex-wrap gap-3">
          <a
            href={site.resumePdf}
            download
            className="rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition-transform duration-300 hover:-translate-y-0.5"
          >
            Download PDF
          </a>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-line px-6 py-3 text-sm transition-colors hover:border-paper">
              {s.label} ↗
            </a>
          ))}
        </Reveal>

        <Block title="Experience">
          {resume.experience.map((e) => (
            <Reveal key={e.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-3xl">{e.company}</h3>
                <span className="font-mono text-xs text-muted">{e.period}</span>
              </div>
              <p className="mt-1 text-sky">{e.role}</p>
              <Bullets items={e.bullets} />
            </Reveal>
          ))}
          {resume.extra.map((e) => (
            <Reveal key={e.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-3xl">{e.title}</h3>
                <span className="font-mono text-xs text-muted">{e.period}</span>
              </div>
              <p className="mt-1 text-sky">{e.project}</p>
              <Bullets items={e.bullets} />
            </Reveal>
          ))}
        </Block>

        <Block title="Projects">
          {resume.projects.map((p) => (
            <Reveal key={p.name}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-3xl">{p.name}</h3>
                <span className="font-mono text-xs text-muted">{p.period}</span>
              </div>
              <p className="mt-1 text-sky">{p.description}</p>
              <Bullets items={p.bullets} />
              <p className="mt-4 font-mono text-xs text-muted">{p.techStack}</p>
            </Reveal>
          ))}
        </Block>

        <Block title="Skills">
          <Reveal>
            <dl className="space-y-4">
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-paper">Languages</dt>
                <dd className="mt-1 text-muted">{resume.skills.languages}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-paper">Frameworks and tools</dt>
                <dd className="mt-1 text-muted">{resume.skills.frameworks}</dd>
              </div>
            </dl>
          </Reveal>
        </Block>

        <Block title="Education">
          {education.map((e) => (
            <Reveal key={e.school}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-2xl">{e.school}</h3>
                <span className="font-mono text-xs text-muted">{e.period}</span>
              </div>
              <p className="mt-1 text-muted">
                {e.degree} · {e.grade}
              </p>
            </Reveal>
          ))}
        </Block>
      </div>
    </>
  );
}
