/**
 * Site-wide identity and configuration.
 *
 * Facts here are sourced from Soham_Das_CV_ATS.pdf (Aug 2026) and the GitHub
 * profile. Deliberately no phone number: the CV PDF carries it, but it must
 * never be rendered into indexable HTML.
 */

export const site = {
  name: "Soham Das",
  role: "AI/ML Engineer",
  location: "Kolkata, India",
  // Split so the address is assembled at render time rather than sitting in the
  // markup as a scrapeable string.
  emailUser: "todrsoham",
  emailDomain: "gmail.com",
  availability: "Open to AI/ML roles · Remote",
  tagline:
    "I build ML systems that reach production. Sometimes they run on-chain — $25K Starknet grant, EthIndia track winner.",
  description:
    "AI/ML engineer building production machine learning systems — RAG pipelines, multi-agent architectures, and data platforms at scale. Open to remote roles.",
  resume: "/Soham_Das_CV.pdf",
  photo: "/soham.jpg",
  // Replaced with the real Vercel URL at deploy time (Phase 5).
  url: "https://sohamdas.vercel.app",
  links: {
    github: "https://github.com/tosoham",
    linkedin: "https://linkedin.com/in/soham-das-69994a258",
    x: "https://x.com/tosohamx",
  },
} as const;

export const email = `${site.emailUser}@${site.emailDomain}`;

export const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/achievements", label: "Achievements" },
  { href: "/writing", label: "Writing" },
  { href: "/about", label: "About" },
] as const;

/**
 * Intro video. Set `url` to a YouTube or Loom share link and the placeholder on
 * the homepage is replaced by the real embed — no other edits needed.
 */
export const video: { url: string | null; title: string } = {
  url: null,
  title: "A two-minute introduction",
};
