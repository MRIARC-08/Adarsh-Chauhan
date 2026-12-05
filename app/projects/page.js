import Link from "next/link";
import { projects } from "../../lib/content";
import { Reveal } from "../../components/ui/motion";
import { FeaturedProject } from "../../components/home/FeaturedProject";
import { SectionHead } from "../../components/home/SectionHead";

export const metadata = { title: "All projects" };

export default function AllProjects() {
  return (
    <section className="px-6 py-14">
      <Link href="/#projects" className="text-xs text-zinc-500 transition-colors hover:text-white">← Back home</Link>
      <div className="mt-8">
        <SectionHead label="All projects" word="Builds" />
      </div>
      <div className="space-y-10">
        {projects.map((p) => (
          <Reveal key={p.slug}>
            <FeaturedProject project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
