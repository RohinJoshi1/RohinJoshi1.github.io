export interface Portfolio {
  title: string;
  description: string;
  technologies?: string[];
  imageUrl?: string;
  projectUrl?: string;
  codeUrl?: string;
  links?: { label: string; url: string }[];
}

export const portfolioData: Portfolio[] = [
  {
    title: "DuckDB",
    description:
      "Contributor to the open-source analytical SQL database, working on its query optimizer and parser. Made NOT IN over long constant lists ~150× faster (12.3 s to 0.08 s) by letting the optimizer turn these filters into hash joins while preserving zone-map row-group skipping. Also fixed the SQL tokenizer reading the dot in qualified names like t.a as a numeric literal.",
    technologies: ["C++", "Open Source", "SQL"],
    projectUrl: "https://github.com/duckdb/duckdb",
    links: [
      { label: "PR #29099", url: "https://github.com/duckdb/duckdb/pull/29099" },
      { label: "PR #27453", url: "https://github.com/duckdb/duckdb/pull/27453" },
    ],
  },
  {
    title: "HermesDB",
    description:
      "RocksDB-style embedded key-value storage engine with a group-commit write-ahead log, lock-free skip-list memtable, leveled and tiered compaction, MVCC snapshots, and transactions. Reaches 2.7M reads/s and 1.2M YCSB-A ops/s on 8 threads (Zipfian, 1M keys).",
    technologies: ["C++20", "LSM Tree", "MVCC", "SIMD"],
    codeUrl: "https://github.com/RohinJoshi1/HermesDB",
  },
  {
    title: "BusTub",
    description:
      "Disk-based relational database (CMU 15-445) with an ARC buffer pool, a concurrent B+ tree index, iterator-model query executors, cost-based join reordering, and serializable MVCC transactions. Top 5 on the CMU DB leaderboard in 3 of 4 projects.",
    technologies: ["C++", "B+ Tree", "MVCC", "Query Optimization"],
  },
  {
    title: "Hierarchical Key-Value Cluster",
    description:
      "Distributed key-value store whose keys form a filesystem-like directory tree, with the RPC framework and Raft written from scratch. Data is sharded across Raft-replicated groups that tolerate node failures and partitions.",
    technologies: ["Go", "Raft", "Distributed Systems"],
  },
  {
    title: "GopherDB",
    description:
      "Disk-backed NoSQL key-value store in Go with B+ tree indexing, slotted page layout, copy-on-write transactions, and ACID properties.",
    technologies: ["Go", "B+ Tree", "Transactions"],
    codeUrl: "https://github.com/RohinJoshi1/GopherDB",
  },
  {
    title: "Distributed Search Engine",
    description:
      "Distributed document search system using TF-IDF scoring across a cluster of nodes, enabling full-text retrieval from a large corpus.",
    technologies: ["Java", "TF-IDF", "Distributed Systems"],
    codeUrl: "https://github.com/RohinJoshi1/Distributed_Search",
  },
  {
    title: "Jasper",
    description:
      "Transcompiled object-oriented programming language that targets the JVM, with its own compiler and runtime.",
    technologies: ["Java", "Compilers", "JVM"],
    codeUrl: "https://github.com/RohinJoshi1/Jasper",
  },
  {
    title: "Adaptive Contrast RTIVD",
    description:
      "Real-time image and video dehazing on CUDA using adaptive contrast-based enhancement for low-visibility scenes.",
    technologies: ["CUDA", "Computer Vision", "Python"],
    codeUrl: "https://github.com/RohinJoshi1/Adaptive_Contrast_based_RTIVD",
  },
];
