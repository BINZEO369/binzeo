export type ContentCategory = 
  | 'Technology' 
  | 'AI' 
  | 'Software' 
  | 'Hardware' 
  | 'Automation' 
  | 'Smart Home' 
  | 'Agriculture' 
  | 'IoT' 
  | 'Labs' 
  | 'Developers';

export interface Author {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  handle: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: ContentCategory;
  author: Author;
  publishedAt: string;
  readingTime: string;
  featured?: boolean;
  tags: string[];
  pullQuote?: string;
  stats?: { label: string; value: string }[];
  relatedSlugs?: string[];
}

export interface Hotspot {
  id: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  title: string;
  description: string;
  spec: string;
}

export interface HardwareProduct {
  id: string;
  slug: string;
  name: string;
  category: 'IoT' | 'Controllers' | 'Sensors' | 'Lighting' | 'Fans' | 'Power' | 'Agriculture';
  tagline: string;
  description: string;
  heroImage: string;
  secondaryImage: string;
  priceEstimate: string;
  status: 'Production' | 'Pre-order' | 'Engineering Sample' | 'Open Source Reference';
  specs: {
    mcu: string;
    connectivity: string[];
    power: string;
    operatingTemp: string;
    dimensions: string;
    firmware: string;
    gpio: string;
    certifications: string[];
  };
  features: string[];
  hotspots: Hotspot[];
  pinoutDiagram?: string;
  downloads: { name: string; type: string; size: string; url: string }[];
  relatedSoftwareSlugs: string[];
  relatedProjectSlugs: string[];
  documentationSlug: string;
}

export interface SoftwareProduct {
  id: string;
  slug: string;
  name: string;
  category: 'Apps' | 'Web' | 'AI' | 'Cloud' | 'Developer Tools' | 'Automation';
  tagline: string;
  description: string;
  heroImage: string;
  architectureImage?: string;
  status: 'Stable v2.4' | 'Beta' | 'LTS' | 'Active Release';
  techStack: string[];
  keyFeatures: { title: string; description: string }[];
  codeSnippet: string;
  compatibility: string[];
  changelog: { version: string; date: string; notes: string[] }[];
  downloads: { platform: string; version: string; command?: string; url: string }[];
  relatedHardwareSlugs: string[];
  documentationSlug: string;
}

export interface UnifiedProduct {
  id: string;
  slug: string;
  name: string;
  type: 'Hardware' | 'Software' | 'Ecosystem Hub' | 'Sensory Node';
  category: ContentCategory;
  tagline: string;
  summary: string;
  price: string;
  image: string;
  badge?: string;
  specsSummary: string[];
  inStock: boolean;
}

export interface ProjectStoryStep {
  stepNumber: string;
  stepTitle: 'Problem' | 'Idea' | 'Architecture' | 'Prototype' | 'Technology' | 'Result' | 'Future';
  headline: string;
  description: string;
  details: string[];
  image?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  codename: string;
  category: ContentCategory;
  summary: string;
  heroImage: string;
  leadArchitect: string;
  completionDate: string;
  metrics: { label: string; value: string }[];
  technologies: string[];
  steps: ProjectStoryStep[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface AutomationNode {
  id: string;
  stage: 'INPUT' | 'PROCESS' | 'INTELLIGENCE' | 'OUTPUT';
  title: string;
  subtitle: string;
  type: string;
  status: 'ACTIVE' | 'SYNCED' | 'STANDBY';
  telemetry: string;
  description: string;
}

export interface AutomationSolution {
  id: string;
  slug: string;
  title: string;
  domain: 'Home' | 'Agriculture' | 'Industrial' | 'Energy' | 'Security';
  summary: string;
  heroImage: string;
  nodes: AutomationNode[];
  logicRule: string;
  latency: string;
  throughput: string;
}

export interface SmartHomeRoom {
  id: string;
  name: string;
  image: string;
  devices: {
    id: string;
    name: string;
    type: 'Lighting' | 'Climate' | 'Fan' | 'Security' | 'Energy' | 'Media';
    state: boolean;
    value: string | number;
    unit?: string;
  }[];
  ambientScene: string;
  energyConsumptionWatts: number;
}

export interface AgricultureTelemetryData {
  fieldId: string;
  fieldName: string;
  cropType: string;
  soilMoisturePct: number;
  soilNitrogenPpm: number;
  temperatureCelsius: number;
  ambientHumidityPct: number;
  solarIrradianceWm2: number;
  irrigationStatus: 'ACTIVE' | 'STANDBY' | 'SCHEDULED';
  aiRecommendation: string;
  lastUpdated: string;
}

export interface LabsExperiment {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  status: 'EXPERIMENTAL' | 'EXPLORATORY' | 'ALPHA RESEARCH' | 'ARCHIVED';
  leadResearcher: string;
  summary: string;
  theoreticalBasis: string;
  image: string;
  milestones: { title: string; done: boolean; date: string }[];
  paperLink?: string;
}

export interface DocSection {
  id: string;
  slug: string;
  title: string;
  category: 'Getting Started' | 'Software SDK' | 'Hardware API' | 'Automation Protocols' | 'Cloud Telemetry';
  description: string;
  content: string;
  codeExamples?: { lang: string; title: string; code: string }[];
  subsections?: { id: string; title: string }[];
}

export interface MemberProfile {
  id: string;
  username: string;
  name: string;
  avatar: string;
  role: 'MEMBER' | 'DEVELOPER' | 'CREATOR' | 'CORE ARCHITECT' | 'CONTRIBUTOR';
  bio: string;
  location: string;
  joinedDate: string;
  badges: string[];
  skills: string[];
  projectsCount: number;
  contributions: number;
  verified: boolean;
  socials: { github?: string; twitter?: string; website?: string };
}

export interface JobOpening {
  id: string;
  slug: string;
  title: string;
  department: 'Hardware Engineering' | 'Firmware & Embedded' | 'AI Systems' | 'Design & Material' | 'Cloud Infrastructure';
  location: string;
  type: 'Full-time' | 'Remote / Global' | 'Hybrid';
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export interface PressRelease {
  id: string;
  slug: string;
  title: string;
  date: string;
  location: string;
  summary: string;
  body: string;
  mediaKitUrl: string;
}

export interface SupportFaq {
  id: string;
  category: 'Hardware' | 'Software' | 'Connectivity' | 'Account & Cloud';
  question: string;
  answer: string;
}
