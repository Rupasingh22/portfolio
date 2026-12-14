export type SkillCategory = 'Frontend' | 'Backend' | 'Database & Data' | 'Tools';

export interface SkillItem {
  id: string;
  name: string;
  icon: string;
  category: SkillCategory;
  /** Visual meter value (0-100) for animated progress indicator */
  proficiency: number;
  accentColor: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  image: string;
  fallbackImage: string;
  description: string;
  highlights: string[];
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
  tags: string[];
  /**
   * Replace this with your deployed live URL (e.g. "https://rk-care.vercel.app").
   * Currently points to your GitHub profile until live URLs are provided.
   */
  liveUrl: string;
  sourceUrl: string;
}

export interface CertificateFile {
  id: string;
  title: string;
  fileUrl: string;
  fileName: string;
}

export interface CertificateGroup {
  id: string;
  issuer: string;
  description: string;
  coverImage: string;
  fallbackImage: string;
  certificates: CertificateFile[];
}

export interface SocialLink {
  id: 'instagram' | 'facebook' | 'email' | 'linkedin' | 'github';
  label: string;
  href: string;
}
