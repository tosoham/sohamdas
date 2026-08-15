import type { Metadata } from "next";
import Link from "next/link";
import { getPosts, formatDate } from "@/lib/posts";
import { Reveal } from "@/components/Reveal";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on applied machine learning, agent architectures, retrieval systems and the parts of ML that only show up in production.",
};

export default function WritingPage() {
  const posts = getPosts();

  return (
    <div className="mx-auto max-w-3xl px-5 pb-8 sm:px-8">
      <PageHeader
        title="Writing"
        intro="Notes on the parts of machine learning that only show up once something has to run for real — agents, retrieval, evaluation, and the failure modes in between."
      />

      {posts.length === 0 ? (
        <Reveal>
          <p className="rounded-xl border border-dashed border-border bg-surface px-6 py-10 text-center text-sm text-muted">
            First post coming shortly.
          </p>
        </Reveal>
      ) : (
        <ul className="space-y-2">
          {posts.map((post, i) => (
            <Reveal key={post.slug} as="li" delay={i * 50}>
              <Link
                href={`/writing/${post.slug}`}
                className="group -mx-4 block rounded-xl px-4 py-5 transition-colors hover:bg-surface"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="text-base font-semibold tracking-tight transition-colors group-hover:text-accent">
                    {post.title}
                  </h2>
                  {post.draft && (
                    <span className="rounded-full border border-border-strong px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-subtle">
                      Draft
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {post.summary}
                </p>
                <p className="mt-3 font-mono text-xs text-subtle">
                  {formatDate(post.date)} · {post.readingTime} min read
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      )}
    </div>
  );
}
