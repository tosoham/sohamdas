/**
 * Roles, education and skills — verbatim in substance from
 * Soham_Das_CV_ATS.pdf (Aug 2026). Metrics are the CV's own.
 */

export type Role = {
  title: string;
  org: string;
  mode: string;
  period: string;
  highlights: string[];
};

export const roles: Role[] = [
  {
    title: "AI/ML Intern",
    org: "Cognizant",
    mode: "On-site",
    period: "Jan 2026 — Apr 2026",
    highlights: [
      "Engineered an end-to-end machine learning pipeline using Python, SQL and PySpark, running feature engineering and transformations on GB-scale datasets across a distributed PySpark cluster.",
      "Trained, validated and deployed 3–5 predictive models into a mock production environment through iterative experimentation, applying core MLOps and scalable-architecture practices.",
    ],
  },
  {
    title: "ML Intern",
    org: "ThinkDeck",
    mode: "Remote",
    period: "Jun 2025 — Sept 2025",
    highlights: [
      "Built web-scraping workflows across 100+ sources to curate datasets for model fine-tuning and database population.",
      "Designed ThinkDeck-api, a FastAPI backend serving data requests and model interactions over REST.",
      "Engineered a dynamic fallback layer using the OpenAI GPT API to generate responses on cache misses, sustaining ~99% availability.",
    ],
  },
  {
    title: "Data Science Intern",
    org: "SpiritualData",
    mode: "Remote",
    period: "Jun 2025 — Sept 2025",
    highlights: [
      "Architected and co-developed the foundational ETL pipeline for the ConceptAI initiative, ingesting GB-scale raw data into structured formats for analysis.",
      "Evaluated database technologies (Neo4j) and configured a GCP production server for the primary knowledge graph.",
      "Built an LLM-based categorisation system automating labelling across 4–5 domain categories.",
    ],
  },
  {
    title: "AI/ML Lead Engineer (Apprenticeship)",
    org: "Omdena — CropCycle",
    mode: "Remote",
    period: "May 2025 — Jul 2025",
    highlights: [
      "Led a team of 5 in data collection, merging, governance and augmentation on large multi-source datasets for a mobile AI system deployed in Rwanda.",
      "Designed and developed the backend AI model and system architecture, reaching 88% accuracy on predictive tasks.",
    ],
  },
];

/**
 * Condensed views for the homepage. Curated rather than generated from the
 * full lists above: the homepage should read in a glance, and the complete
 * detail already lives on /about.
 */
export const coreSkills = [
  "Python",
  "PyTorch",
  "TensorFlow",
  "LLMs",
  "RAG",
  "LangChain",
  "PySpark",
  "FastAPI",
  "Airflow",
  "Docker",
  "AWS",
  "PostgreSQL",
];

export const snapshot = roles.map((role) => ({
  org: role.org,
  title: role.title,
  period: role.period,
}));

export const education = {
  school: "Heritage Institute of Technology, Kolkata",
  degree: "B.Tech, Computer Science and Engineering (Data Science)",
  period: "Sept 2022 — June 2026",
  gpa: "8.80 / 10.0",
  gpaNote: "10.0 in 3rd semester",
  certifications: [
    "IBM Data Science Professional Certificate",
    "Stanford Machine Learning & Deep Learning Specializations",
    "AWS Certificate",
  ],
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Python", "R", "C++", "C", "Java", "SQL", "JavaScript", "TypeScript"],
  },
  {
    group: "ML & AI",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-Learn",
      "Keras",
      "Hugging Face Transformers",
      "LLMs",
      "RAG",
      "LangChain",
      "LangGraph",
      "NLP",
      "Fine-tuning",
      "Vector DBs (FAISS/Chroma)",
      "OpenCV",
      "OCR",
      "Pandas",
      "NumPy",
    ],
  },
  {
    group: "Data & MLOps",
    items: [
      "PySpark",
      "Delta Lake",
      "Airflow",
      "ETL",
      "FastAPI",
      "REST APIs",
      "Docker",
      "Git",
      "Redis",
      "PostgreSQL",
      "Neo4j",
      "Model Deployment",
    ],
  },
  {
    group: "Cloud & Web3",
    items: [
      "AWS",
      "GCP",
      "Smart Contracts (Rust/Soroban)",
      "zkVM (RISC Zero)",
      "Stellar",
      "Starknet",
    ],
  },
];
