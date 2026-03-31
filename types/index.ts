export interface AboutData {
  id: string;
  name: string;
  title: string;
  bio: string;
  email: string;
  phone?: string | null;
  location?: string | null;
  avatarUrl?: string | null;
  resumeUrl?: string | null;
  github?: string | null;
  linkedin?: string | null;
  twitter?: string | null;
}

export interface ProjectData {
  id: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  techStack: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  featured: boolean;
  order: number;
}

export interface ExperienceData {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate?: string | null;
  current: boolean;
  location?: string | null;
  description: string[];
  order: number;
}

export interface SkillData {
  id: string;
  name: string;
  category: string;
  level: number;
  icon?: string | null;
  order: number;
}
