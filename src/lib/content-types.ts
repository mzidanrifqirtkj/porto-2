export interface SkillCategory {
  name: string;
  items: string[];
}

export interface ExperienceRole {
  company: string;
  role: string;
  location: string;
  dateRange: string;
  bullets: string[];
  techStack: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  techStack: string[];
  demoUrl: string | null;
  githubUrl: string | null;
  image?: string | null;
}
