/**
 * Projects. Every description and metric traces to Soham_Das_CV_ATS.pdf;
 * repo URLs verified against the github.com/tosoham profile.
 *
 * `featured` projects appear on the homepage in array order.
 */

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  /** Headline number, shown only where the CV states one. */
  metric?: string;
  tech: string[];
  href: string;
  featured?: boolean;
  status?: "in progress";
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "zkredit",
    name: "ZKredit",
    subtitle: "Zero-knowledge risk scoring on Stellar/Soroban",
    description:
      "A privacy-preserving credit and risk scoring protocol. It generates zkVM proofs that let a lender verify a risk assessment on-chain without ever seeing the underlying financial data.",
    metric: "~20s proof generation",
    tech: ["Rust", "Soroban", "RISC Zero zkVM", "Stellar"],
    href: "https://github.com/ishitab02/ZKredit",
    featured: true,
    note: "Co-founder",
  },
  {
    slug: "bandgate",
    name: "BandGate",
    subtitle: "Multi-agent review gate for enterprise RFPs",
    description:
      "Five specialised agents (sales, security, legal, product, compliance) draft RFP and security-questionnaire answers, and every claim is checked against approved evidence. A sixth adversarial agent red-teams the output for hallucination and prompt injection before it reaches a human.",
    tech: ["Python", "FastAPI", "Next.js", "RAG", "Docker"],
    href: "https://github.com/tosoham/BandGate",
    featured: true,
  },
  {
    slug: "starkfinder",
    name: "StarkFinder",
    subtitle: "On-chain AI agent for the Starknet ecosystem",
    description:
      "A multi-agent on-chain assistant handling trade, investment and research tasks through conversational delegation, wired directly into DeFi protocols. Selected as 1 of 20 teams globally for the Argent Telegram Accelerator.",
    metric: "$25K grant · EthIndia 2024 winner",
    tech: ["Next.js", "TypeScript", "Cairo", "PostgreSQL", "Prisma"],
    href: "https://github.com/tosoham/StarkFinder",
    featured: true,
  },
  {
    slug: "lawai",
    name: "LawAI",
    subtitle: "RAG-based legal intelligence platform",
    description:
      "A multi-vector RAG pipeline for querying Indian legal statutes, with an orchestration layer routing questions across retrieval strategies and a specialised document retrieval system behind REST APIs.",
    tech: ["Python", "LangChain", "LangGraph", "FAISS", "Chroma", "FastAPI"],
    href: "https://github.com/tosoham/LawAI",
    featured: true,
    status: "in progress",
  },
  {
    slug: "kolkata-aqi-lakehouse",
    name: "Kolkata AQI Lakehouse",
    subtitle: "Data lakehouse for air-quality analytics",
    description:
      "A scalable lakehouse over Kolkata's air quality data: real-time ingestion pipelines, ETL workflows, and BI dashboards turning raw sensor readings into something a policymaker could actually read.",
    tech: [
      "PySpark",
      "Delta Lake",
      "Airflow",
      "MinIO",
      "Superset",
      "Redis",
      "PostgreSQL",
    ],
    href: "https://github.com/tosoham/kolkata-air-quality-lakehouse",
    featured: true,
  },
  {
    slug: "botbattles",
    name: "Bot Battles",
    subtitle: "Gamified AI prediction market",
    description:
      "AI agents with distinct risk styles debate crypto tokens, influence live predictions, and settle bets through smart contracts. Decentralised betting with PvP mechanics.",
    tech: ["TypeScript", "Ollama", "Starknet", "Telegram API"],
    href: "https://github.com/tosoham/BotBattles",
  },
  {
    slug: "urban-agriculture-milan",
    name: "Urban Agriculture in Milan",
    subtitle: "Geospatial modelling for city farming",
    description:
      "Contributed geospatial predictive models mapping ideal zones for urban agriculture across Milan, built entirely on open-source datasets.",
    tech: ["Python", "Geospatial", "Jupyter"],
    href: "https://github.com/tosoham/Urban-Agriculture-in-Milan",
  },
  {
    slug: "resumegrader",
    name: "ResumeGrader",
    subtitle: "AI-powered resume evaluation",
    description:
      "Parses a resume PDF and returns structured, actionable feedback through the Sarvam AI API.",
    tech: ["Python", "Sarvam AI", "PDF parsing"],
    href: "https://github.com/tosoham/ResumeGrader",
  },
  {
    slug: "flight-insight",
    name: "Flight Insight",
    subtitle: "Exploratory analysis of flight data",
    description:
      "An end-to-end exploratory analysis of flight datasets, surfacing delay and routing patterns through visual analytics.",
    tech: ["Python", "Pandas", "Jupyter"],
    href: "https://github.com/tosoham/flight-insight",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
