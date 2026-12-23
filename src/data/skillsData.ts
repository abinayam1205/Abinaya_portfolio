export interface SkillCardItem {
  id: string;
  num: string;
  category: string;
  description: string;
  skills: string[];
  accent: "violet" | "lavender";
}

export const skillCardsData: SkillCardItem[] = [
  {
    id: "programming",
    num: "01",
    category: "Programming",
    description:
      "Core systems thinking, object-oriented design, and algorithmic problem solving.",
    skills: ["C", "C++", "Java", "Python"],
    accent: "violet",
  },
  {
    id: "web",
    num: "02",
    category: "Web Development",
    description:
      "Structured interfaces, responsive styling, and server-side web architecture.",
    skills: ["HTML", "CSS", "JavaScript", "Flask"],
    accent: "lavender",
  },
  {
    id: "database",
    num: "03",
    category: "Database",
    description:
      "Relational schema design, data integrity, and structured query optimization.",
    skills: ["SQL", "MySQL"],
    accent: "violet",
  },
  {
    id: "tools",
    num: "04",
    category: "Developer Tools",
    description:
      "Version-controlled workflows, collaborative repositories, and modern editing.",
    skills: ["Git", "GitHub", "VS Code"],
    accent: "lavender",
  },
  {
    id: "analytics",
    num: "05",
    category: "Data Analytics",
    description:
      "Transforming raw datasets into clear visual narratives and decision models.",
    skills: ["Excel", "Power BI", "Tableau"],
    accent: "violet",
  },
];

export const marqueeTools: string[] = [
  "PYTHON",
  "JAVA",
  "C++",
  "C",
  "HTML",
  "CSS",
  "JAVASCRIPT",
  "FLASK",
  "SQL",
  "MYSQL",
  "POWER BI",
  "TABLEAU",
  "EXCEL",
  "GIT",
  "GITHUB",
  "VS CODE",
];
