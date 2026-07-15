export type BiographyTheme = 'bold_typography' | 'editorial' | 'cosmic' | 'nordic' | 'retro';

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  subtitle?: string;
  description: string;
  category: 'education' | 'career' | 'milestone' | 'creative';
}

export interface SkillItem {
  id: string;
  name: string;
  proficiency: number; // 0 to 100
  category: string;
}

export interface SocialLink {
  id: string;
  platform: 'github' | 'twitter' | 'linkedin' | 'website' | 'email';
  url: string;
}

export interface BiographyData {
  name: string;
  pronouns: string;
  avatarUrl: string;
  role: string;
  company: string;
  location: string;
  tagline: string;
  shortBio: string;
  extendedBio: string;
  quoteText: string;
  quoteAuthor: string;
  timeline: TimelineItem[];
  skills: SkillItem[];
  socialLinks: SocialLink[];
  email: string;
}

export interface ThemeColors {
  id: BiographyTheme;
  name: string;
  bg: string;
  cardBg: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentHover: string;
  border: string;
  accentText: string;
  fontHeading: string;
  fontBody: string;
}
