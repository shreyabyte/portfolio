export type ThemeMode = 'dark' | 'light';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'Web Dev' | 'AI / ML' | 'Tools' | 'Open Source';
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  keyFeatures: string[];
  stars?: number;
}

export interface SkillCategory {
  category: 'Languages' | 'Frontend' | 'Backend' | 'Databases' | 'Tools';
  skills: {
    name: string;
    level: 'Advanced' | 'Intermediate' | 'Proficient';
    iconName?: string;
  }[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  duration: string;
  location: string;
  cgpa?: string;
  highlights: string[];
  coursework: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  type: 'Certification' | 'Hackathon' | 'Award' | 'Coding';
  description: string;
  link?: string;
  badge?: string;
}

export interface QuickFact {
  label: string;
  value: string;
  iconName: string;
}

export interface PersonalDetails {
  name: string;
  role: string;
  college: string;
  location: string;
  tagline: string;
  bio: string;
  aboutText: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl?: string;
  openToInternships: boolean;
  currentFocus: string[];
  interests: {
    title: string;
    iconName: string;
    description: string;
  }[];
  quickFacts: QuickFact[];
  stats: {
    label: string;
    value: string;
    subtext: string;
  }[];
}
