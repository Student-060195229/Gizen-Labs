export interface NavItem {
  label: string;
  href: string;
}

export interface BusinessProblem {
  id: string;
  number: string;
  title: string;
  description: string;
  impact: string;
  recommendedSolution: string;
  solutionId: string;
}

export interface CoreServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  customerProblems: string[];
  solutionApproach: string;
  capabilities: string[];
  deliverables: string[];
  deliveryModes: ('Consulting' | 'Implementation' | 'Managed Services')[];
  commercialNote?: string;
  icon: string;
}

export interface SupportingServiceItem {
  id: string;
  title: string;
  description: string;
  whenRelevant: string;
  icon: string;
}

export interface DeliveryModel {
  id: string;
  code: 'A' | 'B' | 'C';
  name: string;
  subtitle: string;
  description: string;
  engagementBasis: string;
  examples: string[];
  icon: string;
}

export interface TechToolItem {
  name: string;
  role: string;
  description: string;
}

export interface TechCategory {
  id: string;
  category: string;
  icon: string;
  summary: string;
  tools: TechToolItem[];
}

export interface TransparencyCostItem {
  id: string;
  label: string;
  paidTo: string;
  description: string;
}

export type CaseStudyStatus =
  | 'Real Portfolio'
  | 'Concept Project'
  | 'Solution Demonstration'
  | 'Supporting Digital Implementation';

export interface CaseStudyItem {
  id: string;
  title: string;
  statusLabel: CaseStudyStatus;
  isAiProject: boolean;
  category:
    | 'Website Bisnis'
    | 'Workflow Automation'
    | 'CRM & Sales Pipeline'
    | 'Desain Iklan & Materi Promosi'
    | 'AI Consulting'
    | 'Web & System Foundation';
  demoTypeLabel?: string;
  demoFilterKey?:
    | 'Website & Aplikasi Web'
    | 'Asisten AI'
    | 'Otomasi'
    | 'CRM & Pengelolaan Prospek'
    | 'Desain Promosi';
  demoUrl?: string;
  clientContext: string;
  overview: string;
  businessChallenge: string;
  proposedSolution: string;
  techUsed: string[];
  implementationProcess: string[];
  deliverables: string[];
  results: string[];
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
  number: string;
  title: string;
  description: string;
  highlight: string;
  icon: string;
}

export interface TargetClientGroup {
  id: string;
  name: string;
  segment: 'Utama' | 'Sekunder';
  description: string;
  painPoints: string[];
  gizenSolution: string;
  icon: string;
}

export interface InsightCategory {
  id: string;
  name: string;
  description: string;
  plannedTopics: string[];
  icon: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category:
    | 'Layanan'
    | 'Biaya'
    | 'Proses Kerja'
    | 'Konsultasi'
    | 'Studi Kasus'
    | 'Aplikasi Pihak Ketiga'
    | 'Pemeliharaan';
}
