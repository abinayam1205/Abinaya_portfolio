export interface SkillRowItem {
  id: string;
  num: string;
  category: string;
  skills: string[];
  level: string;
  percent: number;
}

export const skillRowsData: SkillRowItem[] = [
  {
    id: "frontend",
    num: "01",
    category: "Frontend",
    skills: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    level: "Advanced",
    percent: 90,
  },
  {
    id: "backend",
    num: "02",
    category: "Backend",
    skills: ["Python", "Flask", "C", "C++", "Java"],
    level: "Advanced",
    percent: 88,
  },
  {
    id: "databases",
    num: "03",
    category: "Databases",
    skills: ["SQL", "MySQL"],
    level: "Proficient",
    percent: 82,
  },
  {
    id: "ai-tools",
    num: "04",
    category: "AI & Tools",
    skills: ["Power BI", "Tableau", "Excel", "Git", "GitHub", "VS Code"],
    level: "Proficient",
    percent: 85,
  },
];

export const marqueeTools: string[] = [
  "REACT",
  "PYTHON",
  "JAVASCRIPT",
  "FLASK",
  "JAVA",
  "C++",
  "MYSQL",
  "POWER BI",
  "TABLEAU",
  "TAILWIND CSS",
  "GIT",
  "GITHUB",
  "VS CODE",
];
