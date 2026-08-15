import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  readingTime: number;
};

export type Post = PostMeta & { content: string };

function readingTimeOf(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function parse(fileName: string): Post {
  const slug = fileName.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, fileName), "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title ?? slug,
    // Normalised to a plain string so it survives the server/client boundary;
    // gray-matter otherwise hands back a Date for unquoted YAML dates.
    date: data.date ? new Date(data.date).toISOString() : new Date().toISOString(),
    summary: data.summary ?? "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    draft: data.draft === true,
    readingTime: readingTimeOf(content),
    content,
  };
}

function allFiles(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs.readdirSync(POSTS_DIR).filter((f) => /\.mdx?$/.test(f));
}

/** Published posts, newest first. Drafts are hidden in production only, so
 *  they stay previewable with `npm run dev`. */
export function getPosts(): Post[] {
  const showDrafts = process.env.NODE_ENV === "development";
  return allFiles()
    .map(parse)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
