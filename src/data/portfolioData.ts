export interface PersonalInfo {
  name: string;
  label: string;
  subtitle: string;
  tagline: string;
  bio: string;
  college: string;
  degree: string;
  expectedGraduation: string;
  email: string;
  location: string;
  github: string;
  linkedin: string;
  whatsapp: string;
  resumeUrl: string;
  technologies: string[];
  areasOfFocus: string[];
}

export interface StatItem {
  id: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  longDescription: string;
  techStack: string[];
  image: string;
  github: string;
  demo?: string;
  highlights: string[];
}

export interface ServiceItem {
  num: string;
  title: string;
  badge?: string;
  price: string;
  description: string;
  features: string[];
}

export interface SkillDomain {
  domain: string;
  tools: string;
  level: "ADVANCED" | "PROFICIENT";
}

export interface TechIconTile {
  name: string;
  category: string;
  iconName: string;
  color: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issuerLogo?: string;
  date: string;
  category: "Web Development" | "AI/ML" | "Cloud" | "Programming" | "Workshops/Others";
  image: string;
  credentialUrl: string;
  credentialId?: string;
  skills: string[];
  description: string;
}

export const personalInfo: PersonalInfo = {
  name: "ABINAYA M",
  label: "CS ENGINEER • STUDENT DEVELOPER",
  subtitle: "FULL-STACK DEVELOPER / AI BUILDER",
  tagline: "Building intelligent software, scalable backends, and interactive digital experiences that solve real problems.",
  bio: "Hello! I'm Abinaya, a Computer Science Engineering student and independent software builder at Dr. T. Thimmaiah Institute of Technology, KGF. I specialize in full-stack architecture, computer vision workflows, and ACID relational database design.",
  college: "Dr. T. Thimmaiah Institute of Technology",
  degree: "B.E. Computer Science & Engineering",
  expectedGraduation: "2028",
  email: "contact@abinaya.dev",
  location: "KGF, Karnataka, India",
  github: "https://github.com/abinayam1205",
  linkedin: "https://www.linkedin.com/in/mabinaya12/",
  whatsapp: "+91 7339563994",
  resumeUrl: "/assets/abinaya m (hons degree).pdf",
  technologies: ["React", "TypeScript", "Python", "Flask", "MySQL", "Three.js", "C++", "Java", "Tailwind CSS", "Git"],
  areasOfFocus: ["Full-Stack Architecture", "Computer Vision & ML", "Relational Database Systems", "Interactive 3D Web"],
};

export interface AboutData {
  label: string;
  titleLeft: string;
  titleRight: string;
  introParts: { text: string; highlight?: boolean }[];
  secondaryBio: string;
  technologies: string[];
  areasOfFocus: string[];
  portraitImage: string;
  portraitName: string;
  portraitRole: string;
}

export const aboutData: AboutData = {
  label: "CS ENGINEER • STUDENT DEVELOPER",
  titleLeft: "ABOUT",
  titleRight: "ME.",
  introParts: [
    { text: "I'm a Computer Science Engineering student crafting " },
    { text: "full-stack", highlight: true },
    { text: " web platforms and " },
    { text: "AI-powered", highlight: true },
    { text: " applications designed with precision, speed, and clarity." },
  ],
  secondaryBio:
    "Focused on clean system architecture, resilient backend APIs, and interactive interfaces that turn complex problems into intuitive software.",
  technologies: ["React", "Python", "FastAPI", "PostgreSQL", "Supabase", "Three.js"],
  areasOfFocus: [
    "Full-Stack Development",
    "Backend Engineering",
    "AI-Powered Apps",
  ],
  portraitImage: "/assets/images/abi.png.png",
  portraitName: "ABINAYA",
  portraitRole: "INDEPENDENT DEVELOPER",
};

export const statsData: StatItem[] = [
  { id: "cgpa", value: 9.17, decimals: 2, suffix: "", label: "CURRENT CGPA" },
  { id: "projects", value: 8, decimals: 0, suffix: "+", label: "MAJOR PROJECTS" },
  { id: "certifications", value: 10, decimals: 0, suffix: "+", label: "CERTIFICATIONS" },
  { id: "technologies", value: 9, decimals: 0, suffix: "+", label: "TECHNOLOGIES" },
];

export interface FeaturedProjectItem {
  number: string;
  name: string;
  type: string;
  tags: string[];
  description: string;
  previewImage: string;
  liveUrl: string;
  githubUrl: string;
  illustration: "waves" | "bars" | "bubbles" | "network" | "grid";
}

export const featuredProjectsData: FeaturedProjectItem[] = [
  {
    number: "01",
    name: "Blood Management System",
    type: "Healthcare & Relational DB",
    tags: ["Python", "Flask", "PostgreSQL", "Tailwind CSS"],
    description:
      "ACID-compliant blood inventory and donor matching engine built for hospital networks with real-time stock alerts and audit logs.",
    previewImage: "/assets/images/blood.jpg.png",
    liveUrl: "https://abinaya.dev",
    githubUrl: "https://github.com/abinaya",
    illustration: "bars",
  },
  {
    number: "02",
    name: "InventoryPro",
    type: "Warehouse & Stock Suite",
    tags: ["React", "FastAPI", "PostgreSQL", "REST API"],
    description:
      "Multi-warehouse inventory platform featuring automated reorder thresholds, SKU analytics, and streamlined supplier workflows.",
    previewImage: "/assets/images/inventory.jpg.png",
    liveUrl: "https://abinaya.dev",
    githubUrl: "https://github.com/abinaya",
    illustration: "grid",
  },
  {
    number: "03",
    name: "Airline Reservation System",
    type: "Full-Stack Booking Platform",
    tags: ["Java", "MySQL", "React", "Spring Boot"],
    description:
      "End-to-end flight search, seat map selection, and PNR booking engine designed for concurrent transactions and schedule tracking.",
    previewImage: "/assets/images/air.jpg.png",
    liveUrl: "https://abinaya.dev",
    githubUrl: "https://github.com/abinaya",
    illustration: "waves",
  },
  {
    number: "04",
    name: "AI-Based Visual AirScript",
    type: "Computer Vision & Gesture AI",
    tags: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    description:
      "Touchless air-drawing and handwriting recognition pipeline tracking fingertip landmarks in real time via webcam input.",
    previewImage: "/assets/images/airscript-ai.jpg",
    liveUrl: "https://abinaya.dev",
    githubUrl: "https://github.com/abinaya",
    illustration: "waves",
  },
  {
    number: "05",
    name: "Nexora AI",
    type: "AI Career & Placement Platform",
    tags: ["React", "Python", "FastAPI", "NLP"],
    description:
      "Intelligent placement readiness platform with automated mock interview scoring, resume keyword analysis, and coding tracks.",
    previewImage: "/assets/images/nexora-ai.jpg",
    liveUrl: "https://abinaya.dev",
    githubUrl: "https://github.com/abinaya",
    illustration: "network",
  },
  {
    number: "06",
    name: "Smart Attendance System",
    type: "Biometric Face Recognition",
    tags: ["Python", "OpenCV", "Supabase", "React"],
    description:
      "Automated classroom and lab attendance tracker using real-time facial recognition, anti-spoofing checks, and instant CSV exports.",
    previewImage: "/assets/images/attendance-ai.jpg",
    liveUrl: "https://abinaya.dev",
    githubUrl: "https://github.com/abinaya",
    illustration: "bubbles",
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: "nexora-ai",
    num: "01",
    title: "Nexora AI",
    category: "AI & Full-Stack Platform",
    shortDescription: "Intelligent career and placement readiness platform engineered to accelerate CSE students' technical preparation.",
    description: "Placement assistance platform with automated mock interview analysis, technical challenge tracks, and resume NLP match.",
    longDescription: "Nexora AI leverages natural language processing and modern full-stack workflows to deliver instant feedback on technical interview responses, analyze resume keywords against live job descriptions, and benchmark student readiness through intuitive analytics dashboards.",
    techStack: ["Python", "Flask", "React", "Tailwind CSS", "NLP"],
    image: "/assets/images/blood.jpg.png",
    github: "https://github.com/abinaya/nexora-ai",
    demo: "https://nexora.demo.abinaya.dev",
    highlights: [
      "Automated technical mock interview scoring & feedback engine",
      "Dynamic resume keyword match analyzer with score breakdown",
      "Real-time student weakness & progression dashboard",
    ],
  },
  {
    id: "inventorypro",
    num: "02",
    title: "InventoryPro",
    category: "Enterprise Web System",
    shortDescription: "High-reliability inventory and stock oversight system with ACID relational transaction integrity.",
    description: "Flask and MySQL enterprise inventory platform with automated low-stock triggers, vendor logging, and invoice generation.",
    longDescription: "Engineered with Flask and MySQL to solve real-world retail and wholesale stock bottlenecks. Implements strict foreign-key relations, sub-5ms indexed queries, instant PDF receipt generation, and real-time replenishment notifications.",
    techStack: ["Python", "Flask", "MySQL", "SQL", "Bootstrap"],
    image: "/assets/images/inventory.jpg.png",
    github: "https://github.com/abinaya/inventory-pro",
    demo: "https://inventory.demo.abinaya.dev",
    highlights: [
      "ACID-compliant relational database schema in MySQL",
      "Automated low-inventory thresholds and stockout alerts",
      "Printable point-of-sale invoice & purchase order generator",
    ],
  },
  {
    id: "visual-airscript",
    num: "03",
    title: "AI Visual AirScript",
    category: "Computer Vision & HCI",
    shortDescription: "Touchless air-writing and human-computer interaction system leveraging live webcam computer vision.",
    description: "Webcam-driven air canvas utilizing MediaPipe Hands for 21-landmark coordinate tracking and multi-color air drawing.",
    longDescription: "A contactless interaction pipeline built with Python, OpenCV, and MediaPipe. Accurately tracks 21 3D finger landmarks per hand at 60fps, translating free-air gestures into smooth canvas strokes, erase triggers, and character persistence without physical hardware contact.",
    techStack: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    image: "/assets/images/air.jpg.png",
    github: "https://github.com/abinaya/visual-airscript",
    demo: "https://airscript.demo.abinaya.dev",
    highlights: [
      "Sub-millisecond fingertip 3D spatial coordinate localization",
      "Adaptive Kalman smoothing for jitter-free freehand curves",
      "Instant hand gesture triggers for canvas clear and mode toggle",
    ],
  },
  {
    id: "acid-relational-core",
    num: "04",
    title: "ACID Relational Core",
    category: "Database Systems",
    shortDescription: "High-concurrency MySQL transaction engine designed for high throughput and data integrity.",
    description: "Relational data engine built for high-concurrency transactions, automated ledger reconciliation, and indexed queries.",
    longDescription: "Enterprise relational database infrastructure engineered to handle thousands of concurrent read/write operations without deadlocks or race conditions. Features optimized B-tree indexes, stored procedures, and audit logging.",
    techStack: ["SQL", "MySQL", "Python", "Database Architecture"],
    image: "/assets/images/inventory.jpg.png",
    github: "https://github.com/abinaya/relational-core",
    highlights: [
      "Strict ACID transactional consistency with row-level locks",
      "Optimized query plans achieving sub-4ms response times",
      "Full audit trail logging with cascading data integrity",
    ],
  },
  {
    id: "cloud-analytics-engine",
    num: "05",
    title: "Cloud Analytics Engine",
    category: "Data Engineering",
    shortDescription: "Automated data pipeline transforming raw student benchmarks into predictive decision models.",
    description: "Python data analytics pipeline utilizing Pandas and statistical modeling for performance curve forecasting.",
    longDescription: "High-throughput data analytics architecture processing multi-variable academic performance metrics. Computes bell-curve normalizations, identifies high-risk cohorts, and visualizes trends with interactive charts.",
    techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "FastAPI"],
    image: "/assets/images/blood.jpg.png",
    github: "https://github.com/abinaya/analytics-engine",
    highlights: [
      "Automated outlier detection and normalization curves",
      "FastAPI endpoint streaming aggregated JSON metrics",
      "Predictive pass-rate modeling with 92% historical accuracy",
    ],
  },
  {
    id: "campus-academic-suite",
    num: "06",
    title: "Campus Academic Suite",
    category: "Full-Stack Web Portal",
    shortDescription: "Integrated institutional management portal for attendance, grades, and faculty-student collaboration.",
    description: "Responsive portal featuring role-based access control, grade book analytics, and mobile-first student dashboards.",
    longDescription: "Complete institutional suite built with Python, Flask, and Tailwind CSS. Implements JWT authentication, role-based dashboards for faculty and students, and real-time attendance reporting.",
    techStack: ["React", "Python", "Flask", "Tailwind CSS", "JWT"],
    image: "/assets/images/air.jpg.png",
    github: "https://github.com/abinaya/academic-suite",
    highlights: [
      "Role-based access control (RBAC) with secure session handling",
      "Interactive grade curve distribution graphs",
      "Mobile-optimized responsive layouts across all viewports",
    ],
  },
];

export const servicesData: ServiceItem[] = [
  {
    num: "01",
    title: "Full-Stack Web Applications",
    badge: "SPECIALTY",
    price: "STARTS FROM ₹15,000",
    description: "Production-grade, highly-responsive web applications built with modern React, TypeScript frontends and robust Python/Flask backends with secure authentication and database integration.",
    features: [
      "Modern React & TypeScript responsive UI/UX",
      "Scalable REST API endpoints with auth & validation",
      "ACID relational database schema design",
      "Smooth 60fps animations & mobile-first layouts",
    ],
  },
  {
    num: "02",
    title: "AI-Powered Apps & Computer Vision",
    badge: "POPULAR",
    price: "STARTS FROM ₹10,000",
    description: "Intelligent software solutions leveraging real-time computer vision (OpenCV, MediaPipe), automated NLP text ranking pipelines, and applied machine learning models.",
    features: [
      "Real-time webcam tracking & gesture recognition",
      "NLP text analysis, resume scoring & question banks",
      "Automated analytics reporting & metric dashboards",
      "Low-latency edge processing with Python & NumPy",
    ],
  },
  {
    num: "03",
    title: "Backend APIs & Database Architecture",
    badge: "ACID COMPLIANT",
    price: "STARTS FROM ₹8,000",
    description: "High-reliability backend architectures and relational database schemas engineered for data consistency, query optimization, and secure transactional CRUD operations.",
    features: [
      "Relational schema modeling (MySQL / PostgreSQL)",
      "Optimized indexing & sub-5ms query performance",
      "JWT authentication & role-based access control (RBAC)",
      "Data migration scripts & backup automation",
    ],
  },
  {
    num: "04",
    title: "Interactive 3D Web Experiences",
    badge: "IMMERSIVE",
    price: "STARTS FROM ₹12,000",
    description: "Futuristic interactive web experiences engineered with Three.js, React Three Fiber, GSAP ScrollTrigger, and custom GLSL shader particle tunnels.",
    features: [
      "3D model rendering, camera choreography & lighting",
      "Scroll-scrubbed GSAP pinning & timeline animations",
      "Interactive canvas particle systems & physics",
      "60fps hardware-accelerated WebGL performance",
    ],
  },
  {
    num: "05",
    title: "Performance Optimization & Auditing",
    badge: "EFFICIENCY",
    price: "STARTS FROM ₹6,000",
    description: "Comprehensive code and database audits to eliminate bottlenecks, minimize bundle payloads, optimize SQL queries, and achieve 95+ Lighthouse metrics.",
    features: [
      "Database query plan profiling & index tuning",
      "React render memoization & bundle size minimization",
      "Core Web Vitals enhancement (LCP, FID, CLS)",
      "Cross-browser consistency & accessibility checks",
    ],
  },
];

export const skillDomainsData: SkillDomain[] = [
  {
    domain: "Web & Full-Stack Architecture",
    tools: "REACT • TYPESCRIPT • TAILWIND CSS • FLASK",
    level: "ADVANCED",
  },
  {
    domain: "AI & Computer Vision",
    tools: "OPENCV • MEDIAPIPE • NUMPY • PYTHON ML",
    level: "PROFICIENT",
  },
  {
    domain: "Databases & Systems",
    tools: "SQL • MYSQL • ACID TRANSACTIONS • SCHEMA DESIGN",
    level: "ADVANCED",
  },
  {
    domain: "Core Computer Science",
    tools: "C • C++ • JAVA • DATA STRUCTURES & ALGORITHMS",
    level: "ADVANCED",
  },
];

export const techTilesData: TechIconTile[] = [
  { name: "React", category: "Frontend", iconName: "Code", color: "#22d3ee" },
  { name: "TypeScript", category: "Language", iconName: "Terminal", color: "#2f6bff" },
  { name: "Python", category: "Backend / AI", iconName: "Code", color: "#38bdf8" },
  { name: "Three.js", category: "3D Graphics", iconName: "Cpu", color: "#60a5fa" },
  { name: "MySQL", category: "Relational DB", iconName: "Database", color: "#0ea5e9" },
  { name: "Flask", category: "Python Backend", iconName: "Globe", color: "#818cf8" },
  { name: "C++", category: "Systems & DSA", iconName: "Cpu", color: "#2563eb" },
  { name: "Java", category: "Enterprise OOP", iconName: "Terminal", color: "#3b82f6" },
  { name: "Tailwind CSS", category: "Styling", iconName: "Globe", color: "#06b6d4" },
  { name: "OpenCV", category: "Computer Vision", iconName: "Cpu", color: "#67e8f9" },
  { name: "Git & GitHub", category: "Version Control", iconName: "GitBranch", color: "#93c5fd" },
  { name: "SQLite", category: "Embedded DB", iconName: "Database", color: "#38bdf8" },
];

export const certificatesData: CertificateItem[] = [
  {
    id: "nptel-da",
    title: "Data Analytics with Python",
    issuer: "NPTEL (IIT Madras / Swayam)",
    date: "May 2025",
    category: "AI/ML",
    image: "/assets/images/blood.jpg.png",
    credentialUrl: "/assets/certificates/Abinaya M(NPTEL DA certificate ).pdf",
    credentialId: "NPTEL25CS04",
    skills: ["Python for Data Science", "Pandas & NumPy", "Data Visualization", "Statistical Analysis"],
    description: "Rigorous 12-week national certification covering data wrangling, hypothesis testing, exploratory data analysis, and predictive modeling.",
  },
  {
    id: "nptel-c",
    title: "Problem Solving Through Programming in C",
    issuer: "NPTEL (IIT Kharagpur)",
    date: "Dec 2024",
    category: "Programming",
    image: "/assets/images/inventory.jpg.png",
    credentialUrl: "https://nptel.ac.in",
    credentialId: "NPTEL24CS11",
    skills: ["C Programming", "Algorithms", "Pointers & Memory Management", "Data Structures"],
    description: "In-depth coursework on procedural programming, algorithmic problem-solving, dynamic memory allocation, and computational complexity.",
  },
  {
    id: "infosys-java",
    title: "Java Programming Fundamentals & OOP",
    issuer: "Infosys Springboard",
    date: "Oct 2024",
    category: "Programming",
    image: "/assets/images/air.jpg.png",
    credentialUrl: "/assets/certificates/Abinaya (DSA Certificate).pdf",
    credentialId: "INFY-JAVA-2024",
    skills: ["Object-Oriented Programming", "Java Collections", "Exception Handling", "DSA in Java"],
    description: "Industry-standard certification validating competency in core Java, encapsulation, inheritance, polymorphism, and Java Collections framework.",
  },
  {
    id: "cisco-networks",
    title: "Introduction to Networks (CCNA)",
    issuer: "Cisco Networking Academy",
    date: "Aug 2024",
    category: "Cloud",
    image: "/assets/images/blood.jpg.png",
    credentialUrl: "/assets/certificates/CISCO.pdf",
    credentialId: "CISCO-NET-2024",
    skills: ["IPv4 / IPv6 Subnetting", "Ethernet Protocols", "Routing & Switching", "Network Security"],
    description: "Comprehensive foundational certification in networking architecture, OSI layer model, subnetting calculations, and packet routing.",
  },
  {
    id: "deloitte-simulation",
    title: "Technology Job Simulation",
    issuer: "Deloitte / Forage",
    date: "Jul 2024",
    category: "Workshops/Others",
    image: "/assets/images/inventory.jpg.png",
    credentialUrl: "https://forage.com",
    credentialId: "DELOITTE-TECH-2024",
    skills: ["Software Architecture", "Client Solution Design", "Data Security", "Technical Consulting"],
    description: "Practical engineering job simulation analyzing business requirements, proposing technical architectures, and presenting engineering roadmaps.",
  },
  {
    id: "meta-fullstack",
    title: "Modern Full-Stack Web Architecture",
    issuer: "Meta / Coursera",
    date: "Jun 2024",
    category: "Web Development",
    image: "/assets/images/air.jpg.png",
    credentialUrl: "https://coursera.org",
    credentialId: "META-FS-2024",
    skills: ["React Components", "REST APIs", "State Management", "Responsive UI"],
    description: "Comprehensive program covering modern frontend design patterns, asynchronous state, REST API integration, and production web deployment.",
  },
  {
    id: "ibm-ml",
    title: "Applied Machine Learning with Python",
    issuer: "IBM Skills Network",
    date: "May 2024",
    category: "AI/ML",
    image: "/assets/images/blood.jpg.png",
    credentialUrl: "https://ibm.com",
    credentialId: "IBM-ML-2024",
    skills: ["Supervised Learning", "Scikit-Learn", "Regression & Classification", "Model Evaluation"],
    description: "Applied machine learning training covering feature engineering, cross-validation, decision trees, regression, and model evaluation metrics.",
  },
  {
    id: "aws-cloud",
    title: "Cloud Infrastructure Foundations",
    issuer: "AWS Educate",
    date: "Apr 2024",
    category: "Cloud",
    image: "/assets/images/inventory.jpg.png",
    credentialUrl: "https://aws.amazon.com",
    credentialId: "AWS-FOUND-2024",
    skills: ["Cloud Compute (EC2)", "Cloud Storage (S3)", "Virtual Private Cloud (VPC)", "IAM Policies"],
    description: "Foundational cloud computing certification covering compute instances, object storage, virtual networking topologies, and security configurations.",
  },
];

export interface SkillCategoryItem {
  id: string;
  category: string;
  items: string[];
}

export const skillCategoriesData: SkillCategoryItem[] = [
  {
    id: "programming",
    category: "Programming",
    items: ["C", "C++", "Java", "Python"],
  },
  {
    id: "web",
    category: "Web Development",
    items: ["HTML", "CSS", "JavaScript", "Flask"],
  },
  {
    id: "database",
    category: "Database",
    items: ["SQL", "MySQL"],
  },
  {
    id: "tools",
    category: "Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
  {
    id: "analytics",
    category: "Data Analytics",
    items: ["Excel", "Power BI", "Tableau"],
  },
];

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  status: string;
  cgpa: string;
}

export const educationData: EducationItem[] = [
  {
    id: "be-cse",
    institution: "Dr. T. Thimmaiah Institute of Technology, KGF",
    degree: "Bachelor of Engineering – Computer Science and Engineering",
    status: "Currently pursuing 5th semester",
    cgpa: "9.17",
  },
];

export interface CertShowcaseItem {
  id: string;
  title: string;
  provider: string;
  fileUrl?: string;
}

export const certificationsShowcaseData: CertShowcaseItem[] = [
  {
    id: "nptel-da-python",
    title: "Data Analytics with Python",
    provider: "NPTEL",
    fileUrl: "/assets/certificates/Abinaya M(NPTEL DA certificate ).pdf",
  },
  {
    id: "infosys-java",
    title: "Java",
    provider: "Infosys Springboard",
  },
  {
    id: "cisco-networks",
    title: "Introduction to Networks",
    provider: "Cisco",
    fileUrl: "/assets/certificates/CISCO.pdf",
  },
  {
    id: "deloitte-tech",
    title: "Technology Job Simulation",
    provider: "Deloitte",
    fileUrl: "/assets/certificates/deloitte certificate.pdf",
  },
  {
    id: "nptel-c",
    title: "Problem Solving Through Programming in C",
    provider: "NPTEL",
  },
  {
    id: "tcs-genai",
    title: "Generative AI Essentials",
    provider: "TCS Career Edge",
  },
];
