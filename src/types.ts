export type SectionId = 'home' | 'intro-video' | 'about' | 'portfolio' | 'skills' | 'reviews' | 'contact';

export type EditCategory = 'all' | 'reels' | 'youtube' | 'color-grade' | 'commercial' | 'motion-graphics' | 'capcut';

export interface EditProject {
  id: string;
  title: string;
  category: string;
  client: string;
  platform?: string;
  views?: string;
  retention?: string;
  thumbnail: string;
  thumbnailUrl?: string;
  videoUrl?: string;
  duration: string;
  tags?: string[];
  software?: string[];
  description: string;
  beforeImage?: string;
  afterImage?: string;
  highlightMetric?: string;
  isFeatured?: boolean;
}

export type PortfolioVideo = EditProject;

export interface SkillItem {
  name: string;
  category: 'editing' | 'tools';
  level: number; // 0-100
  experience: string;
  iconName: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  companyOrChannel: string;
  avatar: string;
  rating: number;
  text: string;
  projectType?: string;
  featured?: boolean;
  location?: string;
  verifiedIndia?: boolean;
  date?: string;
}

export interface Inquiry {
  id?: string;
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
  createdAt?: string;
}

