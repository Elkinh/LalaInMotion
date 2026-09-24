export type ActiveView = 'selector' | 'empresas' | 'personas' | 'acerca' | 'artistico' | 'filosofia' | 'book' | 'en-escena' | 'reel';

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
  classDetails: {
    level: string;
    location: string;
    objectives: string[];
  };
}

export interface AcademicCredential {
  title: string;
  institution: string;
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
}

export interface BookingModalState {
  isOpen: boolean;
  serviceTitle: string;
  serviceCategory: 'empresas' | 'personas' | 'general';
  prefilledMessage: string;
}

