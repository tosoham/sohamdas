import type { Metadata } from "next";
import { professional, earlier, type Award } from "@/content/achievements";
import { Reveal } from "@/components/Reveal";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Awards and honours — $25K Starknet grant, EthIndia 2024 track winner, BrainAI Winter Hackathon runner-up, Stellar Build Station, GATE 2024 top 2.2%.",
};

export default function AchievementsPage() {
  const featured = professional.filter((a) => a.featured);
  const rest = professional.filter((a) => !a.featured);

  return (
    <div className="mx-auto max-w-5xl px-5 pb-8 sm:px-8">
      <PageHeader
        title="Achievements"
        intro="Grants, hackathon wins and selections — the shortest version of what I've done outside a job description."
      />

      {/* The two biggest wins carry the page; everything else is supporting. */}
      <ul className="grid gap-4">
        {featured.map((award, i) => (
          <Reveal key={award.title} as="li" delay={i * 70}>
            <FeaturedAward award={award} />
          </Reveal>
        ))}
      </ul>

      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {rest.map((award, i) => (
          <Reveal key={award.title} as="li" delay={(i % 2) * 60}>
            <AwardCard award={award} />
          </Reveal>
        ))}
      </ul>

      <section className="mt-16">
        <Reveal>
          <h2 className="mb-6 border-b border-border pb-3 text-sm font-medium uppercase tracking-widest text-subtle">
            Earlier — school olympiads
          </h2>
        </Reveal>
        <Reveal>
          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
            {earlier.map((award) => (
              <li
                key={`${award.title}-${award.year}`}
                className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium">{award.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{award.detail}</p>
                </div>
                {award.year && (
                  <span className="shrink-0 font-mono text-xs text-subtle">
                    {award.year}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </div>
  );
}

function FeaturedAward({ award }: { award: Award }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-surface p-6 sm:p-8">
      {/* Accent edge marks the headline items without shouting. */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-px bg-accent/50"
      />
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
            {award.title}
          </h3>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted">
            {award.detail}
          </p>
        </div>
        {award.highlight && (
          <p className="shrink-0 font-mono text-xl text-accent sm:text-2xl">
            {award.highlight}
          </p>
        )}
      </div>
    </div>
  );
}

function AwardCard({ award }: { award: Award }) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-border bg-surface p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold tracking-tight">
          {award.title}
        </h3>
        {award.year && (
          <span className="shrink-0 font-mono text-xs text-subtle">
            {award.year}
          </span>
        )}
      </div>
      {award.highlight && (
        <p className="mt-3 font-mono text-xs text-accent">{award.highlight}</p>
      )}
      <p className="mt-3 text-sm leading-relaxed text-muted">{award.detail}</p>
    </div>
  );
}
