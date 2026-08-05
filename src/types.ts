export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  capabilities: string[];
  keyBenefits: string[];
  techStack: string[];
  metrics: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  clientType: 'Small & Medium Business' | 'Enterprise' | 'Startup' | 'Government' | 'Organization';
  category: 'Software Engineering' | 'Digital Transformation' | 'Business Intelligence' | 'Technology Consulting' | 'UI/UX & Product Design' | 'Emerging Technology';
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  metricsHighlight: string;
  techStack: string[];
  imageUrl: string;
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  stage: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export interface WhyUsPillar {
  id: string;
  title: string;
  description: string;
  highlight: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  clientCategory: 'Enterprise' | 'SMB' | 'Startup' | 'Government';
  avatar: string;
  rating: number;
  impactMetric: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Engineering' | 'Consulting' | 'Security & Compliance' | 'Process';
}

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
  description: string;
  icon: string;
}

export interface TargetClientGroup {
  id: string;
  name: string;
  description: string;
  painPoints: string[];
  gizenSolution: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}
