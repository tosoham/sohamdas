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
  return (
    <div className="mx-auto max-w-5xl px-5 pb-8 sm:px-8">
      <PageHeader
        title="Achievements"
        intro="Grants, hackathon wins and selections — the shortest version of what I've done outside a job description."
      />

      <ul className="grid gap-4 sm:grid-cols-2">
        {professional.map((award, i) => (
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
