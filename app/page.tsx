import Image from "next/image";
import Link from "next/link";
import { featuredProjects } from "@/content/projects";
import { coreSkills, snapshot } from "@/content/experience";
import { site } from "@/content/site";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { VideoEmbed } from "@/components/VideoEmbed";
import { EmailLink } from "@/components/EmailLink";
import {
  ArrowUpRight,
  DocumentIcon,
  GitHubIcon,
  LinkedInIcon,
} from "@/components/icons";

export default function Home() {
  const selected = featuredProjects.slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <section className="relative pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="hero-backdrop" aria-hidden="true" />

        <div className="relative">
          <Reveal>
            <div className="flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center sm:justify-between sm:gap-12">
              <div className="min-w-0 flex-1">
                <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 text-xs text-muted backdrop-blur-sm">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" />
                  </span>
                  {site.availability}
                </p>

                <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                  {site.name}
                </h1>
                <p className="mt-2 text-lg text-accent sm:text-xl">
                  {site.role}
                </p>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                  {site.tagline}
                </p>
              </div>

              <div className="shrink-0">
                <Image
                  src={site.photo}
                  alt={`Portrait of ${site.name}`}
                  width={132}
                  height={132}
                  priority
                  className="h-24 w-24 rounded-full border border-border object-cover object-top sm:h-32 sm:w-32"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                <DocumentIcon size={15} />
                Resume
              </a>
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <GitHubIcon size={15} />
                GitHub
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <LinkedInIcon size={15} />
                LinkedIn
              </a>
              <EmailLink className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-muted transition-colors hover:border-border-strong hover:text-foreground" />
            </div>
          </Reveal>

          <Reveal delay={140}>
            <ul className="mt-10 flex flex-wrap gap-1.5">
              {coreSkills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-border bg-surface/60 px-2.5 py-1 font-mono text-[11px] text-subtle backdrop-blur-sm"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Section
        title="Selected work"
        action={{ href: "/projects", label: "All projects" }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {selected.map((project, i) => (
            <Reveal
              key={project.slug}
              delay={i * 70}
              className={i === 0 ? "sm:col-span-2" : ""}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section title="Where I've worked" action={{ href: "/about", label: "Full background" }}>
        <Reveal>
          <ol className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
            {snapshot.map((item) => (
              <li
                key={`${item.org}-${item.title}`}
                className="flex flex-col gap-0.5 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <p className="text-sm">
                  <span className="font-medium">{item.org}</span>
                  <span className="text-muted"> — {item.title}</span>
                </p>
                <span className="shrink-0 font-mono text-xs text-subtle">
                  {item.period}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section title="Introduction">
        <Reveal>
          <div className="max-w-3xl">
            <VideoEmbed />
          </div>
        </Reveal>
      </Section>

      <Section title="Get in touch">
        <Reveal>
          <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <p className="max-w-xl text-base leading-relaxed text-muted">
              I&rsquo;m looking for remote AI/ML engineering roles where I can
              take models from notebook to production. If that sounds like your
              team, I&rsquo;d like to hear from you.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <EmailLink className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85" />
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
              >
                More about me
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </Reveal>
      </Section>
    </div>
  );
}

function Section({
  title,
  action,
  children,
}: {
  title: string;
  action?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <section className="pb-16 sm:pb-20">
      <Reveal>
        <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-border pb-3">
          <h2 className="text-sm font-medium uppercase tracking-widest text-subtle">
            {title}
          </h2>
          {action && (
            <Link
              href={action.href}
              className="inline-flex shrink-0 items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
            >
              {action.label}
              <ArrowUpRight size={14} />
            </Link>
          )}
        </div>
      </Reveal>
      {children}
    </section>
  );
}
