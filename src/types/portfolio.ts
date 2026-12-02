export type ProjectCategory =
  | "All"
  | "Enterprise SaaS & ERP"
  | "E-Commerce Systems"
  | "Creative SaaS & Plugins"
  | "Web Platforms & AI";

export type ProjectVisualKey =
  | "biznex-erp"
  | "email-marketing"
  | "khamari-agro"
  | "axvoro-bd"
  | "mockuphive"
  | "iconiex"
  | "designxcnc"
  | "olynex-pms"
  | "scale-ranker"
  | "olynex";

export type ProjectVisualMode =
  | "studio-render"
  | "framed-screenshot"
  | "studio-3d-ui";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  visualKey: ProjectVisualKey;
  visualMode: ProjectVisualMode;
  accentGlow?: string;
  featured?: boolean;
  year: string;
  role: string;
  impactBadge: string;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  metrics: ProjectMetric[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** Local path under /images/projects/... */
  screenshot?: string;
  statusNote?: string;
}

export interface ExperienceAchievement {
  title: string;
  metric?: string;
  detail: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  achievements: ExperienceAchievement[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
  details: string;
}

export interface CapabilityPillar {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ProcessStep {
  id: string;
  iconKey: "search" | "pen-tool" | "rocket";
  title: string;
  description: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface QuickLink {
  label: string;
  href: string;
  external?: boolean;
}
