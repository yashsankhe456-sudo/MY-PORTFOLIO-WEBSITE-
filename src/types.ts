export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  category: 'Full-Stack' | 'Frontend' | 'Mobile' | 'Design' | 'AI & Data';
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  keyFeatures: string[];
  metrics?: { label: string; value: string };
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'Languages' | 'Frontend' | 'Backend' | 'Tools & Cloud' | 'Design & Other';
  iconName: string;
  yearsOfExperience: number;
}

export interface Milestone {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  type: 'experience' | 'education';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface PortfolioConfig {
  personalInfo: {
    name: string;
    tagline: string;
    subTagline: string;
    bio: string;
    location: string;
    email: string;
    github: string;
    linkedin: string;
    twitter?: string;
    resumeUrl?: string;
    profilePhotoUrl?: string;
  };
  projects: Project[];
  skills: Skill[];
  timeline: Milestone[];
  funStats: {
    label: string;
    value: string;
    suffix?: string;
  }[];
}
