export interface Education {
  year: string;
  institution: string;
  degree: string;
  advisor?: string;
  thesis?: string;
  thesisUrl?: string;
  details?: string[];
}

export const educationData: Education[] = [
  {
    year: "2025—2027",
    institution: "Carnegie Mellon University",
    degree:
      "M.S. in Information Security, Systems Specialization (GPA 3.9)",
    details: [
      "Coursework: Database Systems, Distributed Systems, Computer Systems, Embedded Systems, Networks, LLM Systems",
      "Teaching Assistant, Distributed Systems (14-736), Spring 2027",
    ],
  },
  {
    year: "2020—2024",
    institution: "Ramaiah Institute of Technology",
    degree:
      "B.E. in Information Science and Engineering (GPA 3.94)",
  },
];
