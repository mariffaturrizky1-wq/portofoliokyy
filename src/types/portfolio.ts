export interface ExperienceItem {
  company: string;
  companyEn?: string;
  role: string;
  roleEn?: string;
  period: string;
  periodEn?: string;
  highlight: string;
  highlightEn?: string;
}

export interface Profile {
  name: string;
  monogram: string;
  role: string;
  tagline: string;
  taglineEn?: string;
  availability: string;
  availabilityEn?: string;
  location: string;
  avatarUrl: string;
  heroBackgroundUrl?: string;
  bio: string[];
  bioEn?: string[];
  experience: ExperienceItem[];
}

export type ProjectCategory =
  | 'WebGIS'
  | 'Sistem Informasi'
  | 'Web Sekolah';

export interface Project {
  slug: string;
  index: string;
  title: string;
  titleEn?: string;
  category: ProjectCategory;
  year: string;
  role: string;
  summary: string;
  summaryEn?: string;
  challenge: string;
  challengeEn?: string;
  solution: string;
  solutionEn?: string;
  impact: string[];
  impactEn?: string[];
  tags: string[];
  coverImage: string;
  gallery: string[];
  liveUrl?: string;
  repoUrl?: string;
  githubRepo?: string;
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
  logoUrl: string;
}

export interface ContactInfo {
  email: string;
  socialLinks: SocialLink[];
}
