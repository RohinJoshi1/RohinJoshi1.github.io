export interface News {
  date: string;
  title: string;
  description: string;
  link?: string;
}

export const newsData: News[] = [
  {
    date: "November 2026",
    title: "Contributing to DuckDB",
    description:
      "I'm now a contributor to DuckDB, the open-source analytical SQL database.",
    link: "https://github.com/duckdb/duckdb",
  },
  {
    date: "August 2026",
    title: "Joined the Automated Reasoning Group at AWS",
    description:
      "Started as a Graduate Student Researcher, working on LLM and SMT-based policy reasoning.",
  },
  {
    date: "May 2026",
    title: "Interned at Qualcomm",
    description:
      "Spent the summer in San Diego on the Windows on Snapdragon team.",
  },
];
