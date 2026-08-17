# sohamdas.dev

Personal site — portfolio, writing, and CV.
Next.js 16 · React 19 · Tailwind v4 · deployed on Vercel.

## Running it locally

```bash
nvm use          # Node 20.20.2, pinned in .nvmrc
npm install
npm run dev      # http://localhost:3000
```

Before pushing anything:

```bash
npm run build    # must pass — catches errors dev mode hides
npx eslint .
```

---

## The three things you'll actually do

### 1. Write a blog post

Create a file in `content/posts/`, e.g. `content/posts/my-post.mdx`:

```mdx
---
title: "How I fine-tuned a model on a laptop"
date: "2026-09-01"
summary: "One sentence shown on the writing index and in link previews."
tags: ["fine-tuning", "LLM"]
draft: false
---

Write here. Regular Markdown — ## headings, **bold**, `code`,
[links](https://example.com), lists, > quotes, and ```code fences```.
```

That's the whole process. The filename becomes the URL
(`/writing/my-post`), and the post appears at the top of `/writing`
automatically, sorted by date.

Set `draft: true` to keep something visible in `npm run dev` but hidden
on the live site.

### 2. Add or edit a project

Edit `content/projects.ts`. Copy an existing entry and change the fields:

```ts
{
  slug: "my-project",
  name: "My Project",
  subtitle: "One line on what it is",
  description: "Two or three sentences on what it does and why.",
  metric: "88% accuracy",        // optional — only if you have a real number
  tech: ["Python", "PyTorch"],
  href: "https://github.com/tosoham/my-project",
  featured: true,                 // featured ones show on the homepage
  status: "in progress",          // optional
  note: "Co-founder",             // optional
}
```

The homepage shows the first three `featured: true` projects; `/projects`
shows everything, featured first.

### 3. Add the intro video

Record it, then set one line in `content/site.ts`:

```ts
export const video = {
  url: "https://www.youtube.com/watch?v=XXXXXXXXXXX",  // or a Loom share link
  title: "A two-minute introduction",
};
```

The placeholder on the homepage is replaced by the real player. YouTube
links are auto-converted to `youtube-nocookie` and lazy-loaded. Nothing
else needs changing.

---

## Other things you might change

| What | Where |
|---|---|
| Name, tagline, availability badge, social links | `content/site.ts` |
| Jobs, education, skills | `content/experience.ts` |
| Awards | `content/achievements.ts` |
| Colours, fonts, spacing | `app/globals.css` |
| Your photo | replace `public/soham.jpg` |
| Your CV | replace `public/Soham_Das_CV.pdf` |

### Updating the CV

Export the new PDF, then:

```bash
cp ~/Downloads/CV/Soham_Das_CV_ATS.pdf public/Soham_Das_CV.pdf
```

Then update `content/experience.ts` and `content/projects.ts` to match —
the site should never claim something the CV doesn't.

---

## Two rules worth keeping

**No phone number on the site.** It's in the CV PDF, which is fine, but a
number in indexed HTML gets harvested by spam bots. There's a check for this:

```bash
grep -rn "70746" --exclude-dir=node_modules --exclude-dir=.next --exclude=README.md .
```

That must return nothing. (`--exclude=README.md` is needed because this file
quotes the digits — without it the check always matches itself and tells you
nothing.)

**`public/` is world-readable once deployed.** Only ever put files there that
you're happy for anyone on the internet to download. It should contain exactly
the CV and the photo.

---

## Deploying

Pushing to `main` triggers a Vercel deploy automatically. Check the build
succeeded at [vercel.com/dashboard](https://vercel.com/dashboard).
