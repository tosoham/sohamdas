import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Machine learning and AI systems built by Soham Das — zero-knowledge risk scoring, multi-agent RFP review, on-chain AI agents, RAG platforms and data lakehouses.",
};

export default function ProjectsPage() {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <div className="mx-auto max-w-5xl px-5 pb-8 sm:px-8">
      <PageHeader
        title="Projects"
        intro="Things I've built end to end — mostly applied ML and agent systems, a few of them running on-chain. Each one links to its source."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {featured.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 60}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      {other.length > 0 && (
        <section className="mt-16">
          <Reveal>
            <h2 className="mb-6 border-b border-border pb-3 text-sm font-medium uppercase tracking-widest text-subtle">
              Also built
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {other.map((project, i) => (
              <Reveal key={project.slug} delay={(i % 2) * 60}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
