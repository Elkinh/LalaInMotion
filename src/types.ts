export type ActiveFunnel = 'all' | 'empresas' | 'personas';
export type ActiveView = 'selector' | 'empresas' | 'personas' | 'portafolio' | 'acerca' | 'artistico' | 'filosofia' | 'book' | 'en-escena' | 'reel';

export interface ServiceCardB2B {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  imageUrl?: string;
  features: string[];
  impactMetric: string;
  iconName: string;
  bgGradient: string;
  recommendedFor: string;
  ctaText: string;
  technicalDetails: {
    duration: string;
    modality: string;
    teamSize: string;
    deliverables: string[];
  };
}

export interface ServiceCardB2C {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  scheduleBadge: string;
  ctaText: string;
  classDetails: {
    level: string;
    modality: string;
    duration: string;
    location: string;
    objectives: string[];
  };
}

export interface ReelItem {
  id: string;
  title: string;
  category: 'b2b' | 'b2c' | 'escena';
  typeLabel: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl: string; // HTML5 preview or embedded sample
  description: string;
  keyHighlights: string[];
}

export interface AcademicCredential {
  title: string;
  institution: string;
  type: string;
  description: string;
  skills: string[];
  year: string;
  certificateUrl?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  companyOrContext: string;
  category: 'empresas' | 'personas';
  avatarUrl?: string;
}

export interface ClassScheduleItem {
  id: string;
  className: string;
  day: string;
  time: string;
  mode: 'Presencial' | 'Online' | 'Híbrido';
  spotsAvailable: number;
  location: string;
}

export interface BookingModalState {
  isOpen: boolean;
  serviceTitle: string;
  serviceCategory: 'empresas' | 'personas' | 'general';
  prefilledMessage: string;
}

export interface VideoModalState {
  isOpen: boolean;
  reel: ReelItem | null;
}

export interface CommentItem {
  id: string;
  section: 'empresas' | 'personas';
  authorName: string;
  authorRole?: string;
  comment: string;
  rating?: number;
  createdAt: any;
}
