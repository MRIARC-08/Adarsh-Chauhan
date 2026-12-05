import { projects } from "../../lib/content";
import { PageHeader } from "../../components/ui/PageHeader";
import { WorkGrid } from "../../components/work/WorkGrid";

export const metadata = {
  title: "Work",
  description: "Projects by Adarsh Chauhan: NERRA, tch-tools, Biscuit, VidyaSetu, Lakshya IAS and more.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        label="Work"
        lines={["Things I have", "built and shipped."]}
        intro="Full-stack products, AI tools and open-source work. Open any project for how it is built."
      />
      <section className="mx-auto max-w-6xl px-6 pb-32">
        <WorkGrid projects={projects} />
      </section>
    </>
  );
}
