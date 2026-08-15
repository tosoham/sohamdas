import type { Metadata } from "next";
import Image from "next/image";
import { roles, education, skills } from "@/content/experience";
import { site } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { EmailLink } from "@/components/EmailLink";
import { DocumentIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Soham Das — AI/ML engineer from Kolkata. Experience at Cognizant, ThinkDeck, SpiritualData and Omdena, building production ML pipelines, RAG systems and multi-agent architectures.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-8 sm:px-8">
      <Reveal as="header" className="pt-14 pb-12 sm:pt-20 sm:pb-14">
        <div className="flex items-center gap-5">
          <Image
            src={site.photo}
            alt={`Portrait of ${site.name}`}
            width={88}
            height={88}
            className="h-16 w-16 rounded-full border border-border object-cover object-top sm:h-20 sm:w-20"
          />
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              About
            </h1>
            <p className="mt-1 text-sm text-muted">
              {site.location} · {site.availability}
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-4 text-base leading-relaxed text-muted">
          <p>
            I&rsquo;m an AI/ML engineer finishing a B.Tech in Computer Science
            and Engineering (Data Science) at Heritage Institute of Technology,
            Kolkata. Most of my work sits at the point where a model stops being
            an experiment and has to survive contact with real data and real
            users — pipelines, retrieval, evaluation, deployment.
          </p>
          <p>
            That&rsquo;s taken a few forms. At Cognizant I built ML pipelines on
            GB-scale data across a distributed PySpark cluster. At ThinkDeck and
            SpiritualData I built the unglamorous parts — scraping, ETL,
            knowledge graphs, a fallback layer that kept an API at ~99%
            availability. At Omdena I led a team of five on datasets for an
            agricultural AI system deployed in Rwanda.
          </p>
          <p>
            Alongside that I build in the open. A multi-agent system that
            red-teams its own answers before a human sees them, a
            zero-knowledge credit scoring protocol, an on-chain AI agent that
            won a $25K Starknet grant and the Starknet track at EthIndia. The
            through-line is agents and retrieval systems that have to be right,
            not just plausible.
          </p>
          <p>
            Outside work I cook, read, and swim. I&rsquo;m currently looking for
            remote AI/ML roles.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            <DocumentIcon size={15} />
            Download resume
          </a>
          <EmailLink className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-muted transition-colors hover:border-border-strong hover:text-foreground" />
        </div>
      </Reveal>

      <Section title="Experience">
        <ol className="space-y-8">
          {roles.map((role, i) => (
            <Reveal key={`${role.org}-${role.title}`} as="li" delay={i * 50}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold tracking-tight">
                  {role.title}{" "}
                  <span className="font-normal text-accent">{role.org}</span>
                </h3>
                <span className="font-mono text-xs text-subtle">
                  {role.period} · {role.mode}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {role.highlights.map((h) => (
                  <li
                    key={h}
                    className="relative pl-5 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-border-strong"
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section title="Education">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-base font-semibold tracking-tight">
              {education.school}
            </h3>
            <span className="font-mono text-xs text-subtle">
              {education.period}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-muted">{education.degree}</p>
          <p className="mt-1 text-sm text-muted">
            GPA {education.gpa}{" "}
            <span className="text-subtle">({education.gpaNote})</span>
          </p>

          <h4 className="mt-6 text-xs font-medium uppercase tracking-widest text-subtle">
            Certifications
          </h4>
          <ul className="mt-3 space-y-1.5">
            {education.certifications.map((c) => (
              <li
                key={c}
                className="relative pl-5 text-sm text-muted before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-border-strong"
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section title="Skills">
        <dl className="space-y-6">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={i * 50}>
              <dt className="text-xs font-medium uppercase tracking-widest text-subtle">
                {group.group}
              </dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
        </dl>
      </Section>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="pb-16">
      <Reveal>
        <h2 className="mb-6 border-b border-border pb-3 text-sm font-medium uppercase tracking-widest text-subtle">
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}
