export interface AboutMe {
  name: string;
  title: string;
  institution: string;
  description: string;
  email: string;
  imageUrl?: string;
  blogUrl?: string;
  resumeUrl?: string;
  googleScholarUrl?: string;
  twitterUsername?: string;
  githubUsername?: string;
  linkedinUsername?: string;
  funDescription?: string; // Gets placed in the left sidebar
  secretDescription?: string; // Gets placed in the bottom
  altName?: string;
  institutionUrl?: string;
}

export const aboutMe: AboutMe = {
  name: "Rohin Joshi",
  title: "M.S. Student in Information Security",
  institution: "Carnegie Mellon University",
  description:
    "I'm a graduate student at <a href='https://www.cmu.edu'>Carnegie Mellon University</a> specializing in computer systems, and a contributor to <a href='https://github.com/duckdb/duckdb'>DuckDB</a>. My research interests are in database internals, including query optimization and storage engines, and distributed systems. Previously, I've worked on computational geometry algorithms, OS kernel security and cryptography, and automated and LLM reasoning.<br /><br />Outside of work, I play table tennis, hike, cook, make really good coffee, and love fountain pens and long walks.",
  email: "rohinj@andrew.cmu.edu",
  imageUrl: "/images/profile.jpg",
  googleScholarUrl:
    "https://scholar.google.com/citations?user=XThGjbAAAAAJ&hl=en",
  githubUsername: "RohinJoshi1",
  linkedinUsername: "rohinjoshi1",
  resumeUrl: "/Rohin_Joshi_Resume.pdf",
  institutionUrl: "https://www.cmu.edu",
};
