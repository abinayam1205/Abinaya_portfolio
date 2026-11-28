import type {
  PersonalInfo,
  SkillItem,
  ProjectItem,
  CertificateItem,
  NavItem,
  EducationItem,
  ExperienceItem,
} from "../types/portfolio";

export const personalInfo: PersonalInfo = {
  name: "Abinaya M",
  greeting: "Hello, I'm",
  title: "Computer Science Engineering Student",
  tagline:
    "Passionate about building meaningful digital experiences, exploring technology, and turning ideas into reality.",
  bio:
    "Hello! I'm Abinaya, a Computer Science Engineering student passionate about technology, software development and building meaningful digital experiences. Currently pursuing my engineering degree at Dr. T. Thimmaiah Institute of Technology, KGF. I enjoy exploring new technologies, solving problems and turning creative ideas into practical solutions.",
  longBio:
    "Hello! I'm Abinaya, a Computer Science Engineering student passionate about technology, software development and building meaningful digital experiences. Currently pursuing my engineering degree at Dr. T. Thimmaiah Institute of Technology, KGF. I enjoy exploring new technologies, solving problems and turning creative ideas into practical solutions.",
  college: "Dr. T. Thimmaiah Institute of Technology",
  degree: "B.E. Computer Science and Engineering",
  semester: "5th Semester",
  expectedGraduation: "2028",
  graduationYear: "2028",
  interests: [
    "Full-Stack Web Development",
    "Applied Machine Learning & Computer Vision",
    "Software Architecture & Backend Systems",
    "Data Analytics & Decision Systems",
  ],
  strengths: [
    "Clean & Maintainable Code Architecture",
    "Algorithmic Problem Solving & Data Structures",
    "Rapid Adaptability to Emerging Tech",
    "Attention to Detail & User-Centered UX",
  ],
  careerGoals:
    "Dedicated to evolving into a high-impact software engineer, designing robust enterprise backends and intuitive user interfaces that solve real-world problems at scale.",
  email: "contact@abinaya.dev",
  linkedin: "https://www.linkedin.com/in/mabinaya12/",
  github: "https://github.com/abinaya",
  instagram: "https://instagram.com",
  resumeUrl: "/assets/abinaya m (hons degree).pdf",
  available: true,
  location: "KGF, Karnataka, India",
  typingStrings: [
    "Computer Science Engineering Student",
    "Software Developer",
    "Web Developer",
    "Problem Solver",
  ],
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const navLinks = navItems;

export const skillsData: SkillItem[] = [
  // Programming
  { name: "C", category: "Programming", color: "#00599C", level: 85, description: "Core systems programming." },
  { name: "C++", category: "Programming", color: "#004482", level: 85, description: "OOP & data structures." },
  { name: "Java", category: "Programming", color: "#EA2D2E", level: 88, description: "Enterprise backend & OOP." },
  { name: "Python", category: "Programming", color: "#3776AB", level: 90, description: "Data analytics & web backend." },

  // Web Development
  { name: "HTML", category: "Web Development", color: "#E34F26", level: 95, description: "Semantic web structure." },
  { name: "CSS", category: "Web Development", color: "#1572B6", level: 90, description: "Responsive layouts & styles." },
  { name: "JavaScript", category: "Web Development", color: "#F7DF1E", level: 85, description: "Interactive frontends." },
  { name: "Flask", category: "Web Development", color: "#A855F7", level: 82, description: "Python web services." },

  // Database
  { name: "SQL", category: "Database", color: "#336791", level: 85, description: "Relational queries." },
  { name: "MySQL", category: "Database", color: "#00758F", level: 85, description: "ACID database management." },

  // Tools and Data
  { name: "Git", category: "Tools and Data", color: "#F05032", level: 88, description: "Version control." },
  { name: "GitHub", category: "Tools and Data", color: "#C084FC", level: 88, description: "Source collaboration." },
  { name: "Excel", category: "Tools and Data", color: "#217346", level: 82, description: "Spreadsheet modeling." },
  { name: "Power BI", category: "Tools and Data", color: "#F2C811", level: 80, description: "Business dashboards." },
  { name: "Tableau", category: "Tools and Data", color: "#E97627", level: 78, description: "Visual analytics." },
  { name: "Python Data Analysis", category: "Tools and Data", color: "#8B5CF6", level: 88, description: "Pandas & statistical analysis." },
];

export const skills = skillsData;

export const projectsData: ProjectItem[] = [
  {
    id: "nexora-ai",
    title: "Nexora AI",
    category: "AI & Web Application",
    shortDescription: "Placement assistance platform for students.",
    description: "Placement assistance platform for students.",
    longDescription:
      "Nexora AI is an intelligent placement assistance platform engineered to accelerate CSE students' career readiness. It provides automated mock interview analysis, curated technical question banks, resume keyword matching against real job descriptions, and performance tracking.",
    techStack: ["Python", "Flask", "NLP", "React", "Tailwind CSS"],
    image: "/assets/images/blood.jpg.png",
    github: "https://github.com/abinaya/nexora-ai",
    demo: "https://nexora-ai.demo.abinaya.dev",
    featured: true,
    highlights: [
      "AI-driven resume keyword analysis with targeted feedback",
      "Interactive technical interview practice tracks",
      "Real-time student readiness and weakness reporting dashboard",
    ],
    features: [
      "Automated mock interview scoring & feedback",
      "Curated coding challenge tracks for placements",
      "Student readiness dashboard",
    ],
  },
  {
    id: "inventorypro",
    title: "InventoryPro",
    category: "Full-Stack Web System",
    shortDescription: "Inventory Management System using Flask and MySQL.",
    description: "Inventory Management System using Flask and MySQL.",
    longDescription:
      "A high-reliability inventory management system built with Flask and MySQL. It delivers end-to-end stock oversight, automated low-inventory alerts, vendor order logging, point-of-sale invoice generation, and relational data integrity with full CRUD operations.",
    techStack: ["Python", "Flask", "MySQL", "SQL", "Bootstrap"],
    image: "/assets/images/inventory.jpg.png",
    github: "https://github.com/abinaya/inventory-pro",
    demo: "https://inventory-pro.demo.abinaya.dev",
    featured: true,
    highlights: [
      "ACID-compliant relational database schema in MySQL",
      "Dynamic low-stock threshold triggers and re-order alerts",
      "Instant PDF invoice generator for retail and wholesale transactions",
    ],
    features: [
      "Dynamic low-stock threshold triggers and re-order alerts",
      "Point-of-sale printable invoice generator",
      "Full relational data integrity with CRUD ops",
    ],
  },
  {
    id: "visual-airscript",
    title: "AI-Based Visual AirScript",
    category: "Computer Vision",
    shortDescription: "Webcam-based air-writing and gesture recognition system.",
    description: "Webcam-based air-writing and gesture recognition system.",
    longDescription:
      "A touchless human-computer interaction system leveraging OpenCV and MediaPipe. Captures live webcam video, tracks 21 fingertip landmark coordinates in real-time space, and allows users to draw, write characters, and execute shortcuts in free air without physical contact.",
    techStack: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    image: "/assets/images/air.jpg.png",
    github: "https://github.com/abinaya/visual-airscript",
    demo: "https://airscript.demo.abinaya.dev",
    featured: true,
    highlights: [
      "Sub-millisecond fingertip landmark localization with MediaPipe Hands",
      "Canvas mode with dynamic color switching, erasing, and stroke smoothing",
      "Gesture recognition triggers for canvas clearing and character persistence",
    ],
    features: [
      "Real-time fingertip tracking via standard webcam",
      "Virtual whiteboard canvas with multi-color drawing",
      "Hand gesture shortcuts for erase and clear",
    ],
  },
];

export const projects = projectsData;

export const certificatesData: CertificateItem[] = [
  {
    id: "nptel-da",
    title: "Data Analytics with Python",
    issuer: "NPTEL",
    date: "May 2025",
    year: "2025",
    file: "/assets/certificates/Abinaya M(NPTEL DA certificate ).pdf",
    color: "#a855f7",
    credentialId: "NPTEL25CS04",
    hasPreview: true,
    skillsLearned: ["Python for Data Science", "Pandas & NumPy", "Data Visualization"],
  },
  {
    id: "nptel-c",
    title: "Problem Solving Through Programming in C",
    issuer: "NPTEL",
    date: "2024",
    year: "2024",
    color: "#8b5cf6",
    hasPreview: false,
    skillsLearned: ["C Programming", "Algorithms", "Memory Management"],
  },
  {
    id: "infosys-java",
    title: "Java Programming Fundamentals",
    issuer: "Infosys Springboard",
    date: "2024",
    year: "2024",
    file: "/assets/certificates/Abinaya (DSA Certificate).pdf",
    color: "#c084fc",
    credentialId: "INFY-JAVA-2024",
    hasPreview: true,
    skillsLearned: ["Object-Oriented Programming", "Java Collections", "Problem Solving"],
  },
  {
    id: "cisco-networks",
    title: "Introduction to Networks (CCNA)",
    issuer: "Cisco Networking Academy",
    date: "2024",
    year: "2024",
    file: "/assets/certificates/CISCO.pdf",
    color: "#818cf8",
    credentialId: "CISCO-NET-2024",
    hasPreview: true,
    skillsLearned: ["IPv4 / IPv6 Addressing", "Subnetting", "Routing Protocols"],
  },
  {
    id: "deloitte-simulation",
    title: "Technology Job Simulation",
    issuer: "Deloitte (Forage)",
    date: "2024",
    year: "2024",
    file: "/assets/certificates/deloitte certificate.pdf",
    color: "#a78bfa",
    credentialId: "FORAGE-DEL-8924",
    hasPreview: true,
    skillsLearned: ["System Architecture", "Technology Consulting", "Code Review"],
  },
  {
    id: "tcs-genai",
    title: "Generative AI Essentials",
    issuer: "TCS Career Edge",
    date: "2024",
    year: "2024",
    color: "#d8b4fe",
    hasPreview: false,
    skillsLearned: ["Generative AI", "LLM Foundations", "Prompt Engineering"],
  },
];

export const certificates = certificatesData;

export const educationData: EducationItem[] = [
  {
    institution: "Dr. T. Thimmaiah Institute of Technology",
    location: "KGF, Karnataka",
    degree: "Bachelor of Engineering (B.E.)",
    field: "Computer Science & Engineering",
    duration: "2024 - 2028",
    graduationYear: "2028 Graduate",
    status: "Currently in 5th Semester",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java/C++)",
      "Database Management Systems (DBMS)",
      "Computer Networks",
      "Web Technologies",
      "Python Data Analytics",
    ],
    highlights: [
      "Pursuing B.E. in Computer Science & Engineering",
      "Consistent strong academic foundation across foundational and core CS",
      "Hands-on project work in Python, Java, and Web Technologies",
    ],
  },
];

export const experienceData: ExperienceItem[] = [
  {
    role: "Technology Job Simulation Participant",
    companyOrOrg: "Deloitte (Forage Virtual Experience)",
    location: "Virtual / Global",
    period: "2024",
    type: "Simulation",
    badge: "Enterprise Simulation",
    description: [
      "Completed real-world technical challenges mimicking Deloitte client engineering workflows.",
      "Drafted technology feasibility assessments and cloud transformation recommendations for enterprise clients.",
      "Reviewed codebase security standards, code hygiene, and microservice architectural trade-offs.",
    ],
    technologies: [
      "Technology Consulting",
      "System Architecture",
      "Cloud Migration",
      "Code Review Standards",
    ],
    certificateUrl: "/assets/certificates/deloitte certificate.pdf",
  },
];
