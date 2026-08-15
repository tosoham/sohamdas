import type { Project } from "@/content/projects";
import { ArrowUpRight } from "./icons";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col rounded-xl border border-border bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:bg-surface-hover sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="flex flex-wrap items-center gap-2 text-base font-semibold tracking-tight">
            {project.name}
            {project.status && (
              <span className="rounded-full border border-border-strong px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-subtle">
                {project.status}
              </span>
            )}
            {project.note && (
              <span className="rounded-full bg-accent-dim/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-accent">
                {project.note}
              </span>
            )}
          </h3>
          <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
        </div>
        <ArrowUpRight className="mt-1 shrink-0 text-subtle transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      {project.metric && (
        <p className="mt-4 font-mono text-xs text-accent">{project.metric}</p>
      )}

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <li
            key={t}
            className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] text-subtle"
          >
            {t}
          </li>
        ))}
      </ul>
    </a>
  );
}
