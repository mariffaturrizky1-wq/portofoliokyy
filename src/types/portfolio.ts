export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  highlight: string;
}

export interface Profile {
  name: string;
  monogram: string;
  role: string;
  tagline: string;
  availability: string;
  location: string;
  avatarUrl: string;
  bio: string[];
  experience: ExperienceItem[];
}

export type ProjectCategory =
  | 'Full Stack Web'
  | 'Web App / Security'
  | 'Web App'
  | 'Backend / Web';

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: ProjectCategory;
  year: string;
  role: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string[];
  tags: string[];
  coverImage: string;
  gallery: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
}

export interface SkillItem {
  name: string;
  level?: string;
  icon?: string;
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export interface SocialLink {
  label: string;
  url: string;
  handle: string;
}

export interface ContactInfo {
  email: string;
  socialLinks: SocialLink[];
}
