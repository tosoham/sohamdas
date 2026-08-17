/**
 * Awards and honours.
 *
 * `professional` comes from Soham_Das_CV_ATS.pdf (Aug 2026).
 * `earlier` comes from the Aug 2025 resume — dropped from the ATS CV to save
 * space, kept here because a web page has room that a two-page CV does not.
 */

export type Award = {
  title: string;
  detail: string;
  year?: string;
  highlight?: string;
  /** Given full-width, larger treatment at the top of the page. */
  featured?: boolean;
};

export const professional: Award[] = [
  {
    title: "Starknet Grant Recipient — StarkFinder",
    detail:
      "Selected as 1 of 20 teams globally (under 2% acceptance) for the Argent Telegram Accelerator, mentored by Argent and the Starknet Foundation.",
    highlight: "$25K grant",
    featured: true,
  },
  {
    title: "EthIndia 2024 — Starknet Track Winner",
    detail:
      "Won the Starknet track at India's largest Ethereum hackathon, recognised for technical innovation.",
    year: "2024",
    highlight: "2000+ developers",
    featured: true,
  },
  {
    title: "BrainAI Winter Hackathon — 2nd Place",
    detail:
      "International AI hackathon. Built autonomous AI agents that execute transactions from a single prompt via BrainAI endpoints.",
    highlight: "100+ teams",
  },
  {
    title: "Stellar Build Station Selectee",
    detail:
      "Selected into the Stellar Build Station cohort for ZKredit, qualifying for InstaAwards.",
    highlight: "$20K prize pool",
  },
  {
    title: "Masai School Data Science Program — IIT Guwahati",
    detail:
      "Selected for a top-tier industry-led Data Science program run with IIT Guwahati.",
    highlight: "from 3000+ applicants",
  },
  {
    title: "GATE 2024 — Data Science & AI",
    detail:
      "Rank 3457 among 170,000+ candidates, cleared on the first attempt during the third year of B.Tech.",
    year: "2024",
    highlight: "Top 2.2%",
  },
];

export const earlier: Award[] = [
  {
    title: "Goal Talent Search Exam (GTSE)",
    detail: "139th National Rank and 1st Zonal Rank, scoring 1200 on 1200.",
    year: "2018",
  },
  {
    title: "International Olympiad of Science — Level 2",
    detail:
      "1st in class, 5th state rank, 64th Olympiad rank.",
    year: "2018",
  },
  {
    title: "International Olympiad of Science — Level 2",
    detail: "3rd in class, 3rd state rank, 5th Olympiad rank.",
    year: "2017",
  },
  {
    title: "International Olympiad of Science",
    detail: "1st in class, 1st state rank, 8th Olympiad rank.",
    year: "2017",
  },
  {
    title: "International Olympiad of Science",
    detail: "5th in class, 35th state rank, 260th Olympiad rank.",
    year: "2016",
  },
];
