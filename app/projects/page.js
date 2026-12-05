import Link from "next/link";
import { projects } from "../../lib/content";
import { Reveal } from "../../components/ui/motion";
import { ProjectCard } from "../../components/home/ProjectCard";
import { SectionHead } from "../../components/home/SectionHead";

export const metadata = { title: "All projects" };

export default function AllProjects() {
  return (
    <section className="px-6 py-14">
      <Link href="/#projects" className="text-xs text-zinc-500 transition-colors hover:text-white">← Back home</Link>
      <div className="mt-8">
        <SectionHead label="All projects" word="Builds" />
      </div>
      <div className="flex flex-col gap-3">
        {projects.map((p) => (
          <Reveal key={p.slug}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
