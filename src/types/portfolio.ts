export interface PersonalInfo {
  name: string;
  greeting: string;
  title: string;
  tagline: string;
  bio: string;
  longBio?: string;
  college: string;
  degree: string;
  semester?: string;
  graduationYear?: string;
  expectedGraduation: string;
  interests: string[];
  strengths: string[];
  careerGoals: string;
  email: string;
  linkedin: string;
  github: string;
  instagram?: string;
  resumeUrl: string;
  available?: boolean;
  location: string;
  typingStrings?: string[];
}

export type SkillCategory =
  | "Programming"
  | "Web Development"
  | "Database"
  | "Tools and Data"
  | "Languages"
  | "Web"
  | "Databases & Tools"
  | "Core CS";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  iconName?: string;
  color?: string;
  tag?: string;
  level?: number;
  icon?: string | null;
  description?: string;
}

export type Skill = SkillItem;

export interface ProjectItem {
  id: string | number;
  title: string;
  shortDescription: string;
  longDescription: string;
  description?: string;
  techStack: string[];
  image: string;
  github?: string;
  demo?: string;
  category: string;
  featured: boolean;
  highlights?: string[];
  features: string[];
  status?: string;
  emoji?: string;
}

export type Project = ProjectItem;

export interface CertificateItem {
  id: string | number;
  title: string;
  issuer: string;
  date?: string;
  year?: string;
  file?: string;
  credentialId?: string;
  color: string;
  hasPreview: boolean;
  skillsLearned: string[];
}

export type Certificate = CertificateItem;

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  field: string;
  duration: string;
  graduationYear: string;
  status: string;
  coursework: string[];
  highlights: string[];
}

export interface ExperienceItem {
  role: string;
  companyOrOrg: string;
  location: string;
  period: string;
  type: string;
  description: string[];
  technologies: string[];
  badge: string;
  certificateUrl?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export type NavLink = NavItem;
