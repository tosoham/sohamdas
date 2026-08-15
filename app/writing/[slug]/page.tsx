import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPost, getPosts, formatDate } from "@/lib/posts";
import { ArrowUpRight } from "@/components/icons";

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-2xl px-5 pb-8 sm:px-8">
      <header className="pt-14 pb-10 sm:pt-20">
        <Link
          href="/writing"
          className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
        >
          <span aria-hidden="true">&larr;</span> Writing
        </Link>

        <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 font-mono text-xs text-subtle">
          {formatDate(post.date)} · {post.readingTime} min read
        </p>
        {post.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] text-subtle"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="prose-custom">
        <MDXRemote source={post.content} />
      </div>

      <footer className="mt-16 border-t border-border pt-8">
        <Link
          href="/writing"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
        >
          All posts
          <ArrowUpRight size={14} />
        </Link>
      </footer>
    </article>
  );
}
