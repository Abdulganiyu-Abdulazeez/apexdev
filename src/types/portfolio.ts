export type ProjectStatus = 'PRODUCTION' | 'LIVE' | 'BETA' | 'EXPERIMENTAL' | 'ONGOING' | 'SIDE_PROJECT';
export type ProjectType = 'LIVE' | 'ONGOING' | 'SIDE_PROJECT';
export type ProjectCategory = 'LIVE' | 'ONGOING' | 'SIDE_PROJECT' | 'ALL';

export interface ArchitectureDetail {
  title: string;
  detail: string;
  techHighlight?: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  change?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  codeNumber: string;
  title: string;
  subtitle: string;
  genre: string;
  actionLabel: string;
  engine: string;
  status: ProjectStatus;
  category: ProjectCategory;
  projectType: ProjectType;
  summary: string;
  challenge: string;
  myRole: string;
  previewImage?: string;
  logoUrl?: string;
  screenshots?: string[];
  architecturePoints: ArchitectureDetail[];
  metrics: ProjectMetric[];
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  accentColor?: string;
  architectureSnippet?: {
    filename: string;
    language: string;
    code: string;
  };
}

export interface CapabilityItem {
  id: string;
  code: string;
  title: string;
  description: string;
  deliverables: string[];
  iconName: string;
  metric: string;
}

export interface TechSkill {
  name: string;
  level: 'EXPERT' | 'ADVANCED' | 'PROFICIENT';
  icon?: string;
  featured?: boolean;
}

export interface TechStackCategory {
  category: string;
  code: string;
  description: string;
  skills: TechSkill[];
}

export interface TelemetryMetric {
  label: string;
  value: string;
  sublabel: string;
  status: 'ONLINE' | 'ACTIVE' | 'OPTIMAL';
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  status: 'CURRENT' | 'COMPLETED';
  description: string;
  responsibilities: string[];
  achievements: string[];
  link?: string;
  tech: string[];
}

export interface HonorItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  category: 'OLYMPIAD' | 'CERTIFICATION' | 'LEADERSHIP';
  badge: string;
  description: string;
}

export interface PersonalBio {
  name: string;
  callsign: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  twitter: string;
  instagram: string;
  substack: string;
  resumeUrl: string;
  summary: string;
  coreEthos: string[];
  stats: {
    experienceYears: string;
    productionApps: string;
    mathHonors: string;
    framerateTarget: string;
  };
}
