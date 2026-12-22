export interface Experience {
  date: string;
  title: string;
  company: string;
  location?: string;
  description?: string;
  advisor?: string;
  manager?: string;
  companyUrl?: string;
}

export const experienceData: Experience[] = [
  {
    date: "Aug 2026 — Dec 2026",
    title: "Graduate Student Researcher, Automated Reasoning Group",
    company: "Amazon Web Services",
    location: "Mountain View, CA",
    description:
      "Built a policy reasoner in which an LLM translates natural-language policies into SMT formulas that Z3 and cvc5 decide, along with its evaluation platform: 34 tasks, 16,269 cases, and up to 90.2% accuracy.",
    companyUrl: "https://aws.amazon.com",
  },
  {
    date: "May 2026 — Aug 2026",
    title: "Software Engineering Intern, Windows on Snapdragon",
    company: "Qualcomm",
    location: "San Diego, CA",
    description:
      "Built a horizontally scalable gRPC control plane that runs concurrent hardware workflows across drivers, cutting processing time per driver by 24×. Built an AST-driven generator of fuzzing harnesses for 80% of Windows-on-ARM drivers, plus an LLM proposer loop that raised coverage from ~20% to ~40% and found 200+ bugs in 2 days.",
    companyUrl: "https://www.qualcomm.com",
  },
  {
    date: "Sep 2024 — Oct 2025",
    title: "Software Engineer, Performance Engineering",
    company: "Borg Markkula Oy",
    location: "Helsinki, Finland",
    description:
      "Designed a parallel mesh-mutation engine with work stealing and partitioning, reducing latency from 10 s to 30 ms. Built a task scheduler with lock-free synchronization (40× lower latency) and AABB-tree spatial indexing to prune intersection and proximity queries.",
    companyUrl: "https://www.borgmarkkula.com",
  },
  {
    date: "Oct 2023 — Dec 2024",
    title: "Research Engineer",
    company: "Indian Institute of Science",
    location: "Bangalore, India",
    description:
      "Led the design and development of KAGS (Knowledge Augmented Generalizer Specializer), a network-of-networks framework for early-stage design generation and hierarchical reasoning with LLM agents—achieving over 80% reduction in design ideation time. Built knowledge graph and retrieval pipelines using FBS ontology, graph algorithms, and vector stores. Published in Advanced Engineering Informatics (Q1, IF 9.9).",
    advisor: "Dr. Vishal Singh",
    companyUrl: "https://iisc.ac.in",
  },
  {
    date: "Jul 2023 — Jan 2024",
    title: "Technical Intern, Office of the CTO",
    company: "Unisys",
    location: "Bangalore, India",
    description:
      "Contributed to the Digital Bill of Materials project (OSS under Linux Foundation): added mTLS authentication between distributed nodes, built a pub-sub WebSocket notification service supporting 200K+ concurrent clients (75% latency reduction), and developed an Azure-based RAG ingestion pipeline for the sales team's financial research LLM.",
    companyUrl: "https://www.unisys.com",
  },
  {
    date: "Apr 2022 — Mar 2023",
    title: "Blockchain Lead",
    company: "MetaStart",
    location: "Bangalore, India",
    description:
      "Led the R&D wing focusing on zero-knowledge proofs, proxy re-encryption, self-sovereign digital identity, and cross-chain bridges. Created a smart contract framework that reduced gas fees by over 50% and development time by 80%. Coordinated launch of DApps around NFT and DeFi applications.",
    companyUrl: "https://www.linkedin.com/company/metastart3",
  },
];
