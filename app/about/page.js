import { education, skills, experience } from "../../lib/content";
import { PageHeader } from "../../components/ui/PageHeader";
import { Reveal } from "../../components/ui/motion";

export const metadata = {
  title: "About",
  description: "About Adarsh Chauhan: studies, stack and what he is working on now.",
};

const now = [
  ["NERRA", "A continuity checker for novelists. In development. It never writes prose.", "/work/nerra"],
  ["tch-tools", "Toolkit for safe tool use in AI apps. Alpha release on npm.", "/work/tch-tools"],
  ["Biscuit", "Team project that recovers why technical decisions were made.", "/work/biscuit"],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About"
        lines={["Student,", "builder, maintainer."]}
        intro="I study AI at Newton School of Technology, Rishihood University, and spend most of my time building products and helping open-source contributors ship."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 md:grid-cols-[20rem_1fr]">
        <Reveal y={40}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/profile.png" alt="Adarsh Chauhan" className="aspect-[4/5] w-full rounded-2xl border border-line bg-ink-2 object-cover object-top" />
        </Reveal>
        <div className="space-y-6 text-lg leading-9 text-paper/90">
          <Reveal as="p">
            I work across the stack, from React and Next.js interfaces to Python, FastAPI and Node services, with AI features where they help. I like products where the details are carefully handled.
          </Reveal>
          <Reveal as="p" delay={0.05}>
            {experience.map((e) => `${e.role} at ${e.company} (${e.period})`).join(". ")}.
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Reveal as="p" y={10} className="mb-8 font-mono text-xs uppercase tracking-[0.25em] text-sky">
          Working on now
        </Reveal>
        <ul>
          {now.map(([name, text, href], i) => (
            <Reveal as="li" key={name} delay={i * 0.06}>
              <a href={href} className="group flex flex-col gap-2 border-t border-line py-6 md:flex-row md:items-baseline md:justify-between">
                <span className="font-serif text-3xl transition-transform duration-500 group-hover:translate-x-2 md:w-1/3">{name}</span>
                <span className="text-muted md:w-2/3">{text}</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Reveal as="p" y={10} className="mb-8 font-mono text-xs uppercase tracking-[0.25em] text-sky">
          Stack
        </Reveal>
        <div className="grid gap-px md:grid-cols-2">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.06} className="border-t border-line py-6">
              <h3 className="font-serif text-2xl">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-32">
        <Reveal as="p" y={10} className="mb-8 font-mono text-xs uppercase tracking-[0.25em] text-sky">
          Education
        </Reveal>
        <ul>
          {education.map((e, i) => (
            <Reveal as="li" key={e.school} delay={i * 0.06} className="grid gap-2 border-t border-line py-6 md:grid-cols-[10rem_1fr_auto]">
              <span className="font-mono text-xs text-muted">{e.period}</span>
              <span>
                <span className="block font-serif text-2xl">{e.school}</span>
                <span className="text-muted">{e.degree}</span>
              </span>
              <span className="font-mono text-sm text-sky">{e.grade}</span>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
