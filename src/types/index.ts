export interface Project {
  id: string;
  title: string;
  category: 'Full Stack' | 'Web App' | 'AI & ML' | 'Hardware / IoT';
  period?: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  github?: string;
  live?: string;
  video?: string;
  certificate?: string;
  featured: boolean;
  highlights?: string[];
  
  // Award-quality Case Study Fields
  problemStatement?: string;
  solutionArchitecture?: string;
  myRole?: string;
  keyOutcomes?: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  type: string;
  description: string[];
  technologies: string[];
  certificateUrl?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade: string;
  highlights?: string[];
  location?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
  badge?: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  year?: string;
  description: string;
  iconName?: string;
  credentialUrl?: string;
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level?: string;
    icon?: string;
  }[];
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  icon: string;
  description?: string;
}

export interface NavSection {
  number: string;
  id: string;
  title: string;
  previewSnippet: string;
  previewImage?: string;
}
