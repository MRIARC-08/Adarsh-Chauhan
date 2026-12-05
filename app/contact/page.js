import { site, socials } from "../../lib/site";
import { PageHeader } from "../../components/ui/PageHeader";
import { Reveal } from "../../components/ui/motion";
import { CopyEmail } from "../../components/contact/CopyEmail";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Adarsh Chauhan.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        lines={["Let us talk."]}
        intro="For internships, freelance work or open-source questions, email is the fastest way to reach me."
      />
      <section className="mx-auto max-w-6xl px-6 pb-40">
        <Reveal>
          <a
            href={`mailto:${site.email}`}
            className="link-line break-all font-serif text-[clamp(1.6rem,5vw,4.5rem)] leading-tight"
          >
            {site.email}
          </a>
        </Reveal>
        <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
          <CopyEmail email={site.email} />
          <a
            href={site.resumePdf}
            download
            className="flex h-12 items-center rounded-full border border-line px-6 text-sm transition-colors hover:border-paper"
          >
            Download resume
          </a>
        </Reveal>
        <ul className="mt-20">
          {socials.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 0.06}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-baseline justify-between border-t border-line py-6"
              >
                <span className="font-serif text-4xl transition-transform duration-500 group-hover:translate-x-3 md:text-6xl">{s.label}</span>
                <span className="font-mono text-xs text-muted transition-colors group-hover:text-sky">↗</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
