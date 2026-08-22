import { 
  Article, 
  HardwareProduct, 
  SoftwareProduct, 
  UnifiedProduct, 
  Project, 
  AutomationSolution, 
  SmartHomeRoom, 
  AgricultureTelemetryData, 
  LabsExperiment, 
  DocSection, 
  MemberProfile, 
  JobOpening, 
  PressRelease, 
  SupportFaq 
} from '../types';
import { 
  SEED_ARTICLES, 
  SEED_HARDWARE, 
  SEED_SOFTWARE, 
  SEED_PROJECTS, 
  SEED_AUTOMATION_SOLUTIONS, 
  SEED_SMART_HOME_ROOMS, 
  SEED_AGRI_DATA, 
  SEED_LABS_EXPERIMENTS, 
  SEED_DOCS, 
  SEED_MEMBERS, 
  SEED_JOBS, 
  SEED_PRESS, 
  SEED_FAQS 
} from '../data/seedData';

class ContentRepository {
  // Articles
  getArticles(): Article[] {
    return SEED_ARTICLES;
  }

  getFeaturedArticles(): Article[] {
    return SEED_ARTICLES.filter(a => a.featured);
  }

  getArticleBySlug(slug: string): Article | undefined {
    return SEED_ARTICLES.find(a => a.slug === slug);
  }

  // Hardware
  getHardwareProducts(): HardwareProduct[] {
    return SEED_HARDWARE;
  }

  getHardwareBySlug(slug: string): HardwareProduct | undefined {
    return SEED_HARDWARE.find(h => h.slug === slug);
  }

  // Software
  getSoftwareProducts(): SoftwareProduct[] {
    return SEED_SOFTWARE;
  }

  getSoftwareBySlug(slug: string): SoftwareProduct | undefined {
    return SEED_SOFTWARE.find(s => s.slug === slug);
  }

  // Unified Products list (for Products catalog & comparison)
  getAllProducts(): UnifiedProduct[] {
    const hw: UnifiedProduct[] = SEED_HARDWARE.map(h => ({
      id: h.id,
      slug: h.slug,
      name: h.name,
      type: 'Hardware',
      category: 'Hardware',
      tagline: h.tagline,
      summary: h.description,
      price: h.priceEstimate,
      image: h.heroImage,
      badge: h.status,
      specsSummary: [h.specs.mcu, h.specs.power, h.specs.operatingTemp],
      inStock: true
    }));

    const sw: UnifiedProduct[] = SEED_SOFTWARE.map(s => ({
      id: s.id,
      slug: s.slug,
      name: s.name,
      type: 'Software',
      category: 'Software',
      tagline: s.tagline,
      summary: s.description,
      price: 'Open Developer Tier / Enterprise',
      image: s.heroImage,
      badge: s.status,
      specsSummary: s.techStack,
      inStock: true
    }));

    return [...hw, ...sw];
  }

  getProductBySlug(slug: string): (HardwareProduct | SoftwareProduct | undefined) {
    return this.getHardwareBySlug(slug) || this.getSoftwareBySlug(slug);
  }

  // Projects
  getProjects(): Project[] {
    return SEED_PROJECTS;
  }

  getProjectBySlug(slug: string): Project | undefined {
    return SEED_PROJECTS.find(p => p.slug === slug);
  }

  // Automation Solutions
  getAutomationSolutions(): AutomationSolution[] {
    return SEED_AUTOMATION_SOLUTIONS;
  }

  getAutomationBySlug(slug: string): AutomationSolution | undefined {
    return SEED_AUTOMATION_SOLUTIONS.find(a => a.slug === slug);
  }

  // Smart Home
  getSmartHomeRooms(): SmartHomeRoom[] {
    return SEED_SMART_HOME_ROOMS;
  }

  // Agriculture
  getAgricultureTelemetry(): AgricultureTelemetryData {
    return SEED_AGRI_DATA;
  }

  // Labs Experiments
  getLabsExperiments(): LabsExperiment[] {
    return SEED_LABS_EXPERIMENTS;
  }

  getLabExperimentById(idOrCode: string): LabsExperiment | undefined {
    return SEED_LABS_EXPERIMENTS.find(e => e.id === idOrCode || e.code.toLowerCase() === idOrCode.toLowerCase());
  }

  // Docs
  getDocSections(): DocSection[] {
    return SEED_DOCS;
  }

  getDocBySlug(slug: string): DocSection | undefined {
    return SEED_DOCS.find(d => d.slug === slug);
  }

  // Community & Members
  getMembers(): MemberProfile[] {
    return SEED_MEMBERS;
  }

  getMemberByUsername(username: string): MemberProfile | undefined {
    return SEED_MEMBERS.find(m => m.username.toLowerCase() === username.toLowerCase());
  }

  // Careers / Jobs
  getJobs(): JobOpening[] {
    return SEED_JOBS;
  }

  getJobBySlug(slug: string): JobOpening | undefined {
    return SEED_JOBS.find(j => j.slug === slug);
  }

  // Press
  getPressReleases(): PressRelease[] {
    return SEED_PRESS;
  }

  // Support FAQs
  getFaqs(): SupportFaq[] {
    return SEED_FAQS;
  }

  // Content Graph Resolver: Find related items across the ecosystem
  getRelatedItems(categoryOrTag: string) {
    const cat = categoryOrTag.toLowerCase();
    const articles = SEED_ARTICLES.filter(a => 
      a.category.toLowerCase().includes(cat) || a.tags.some(t => t.toLowerCase().includes(cat))
    );
    const hardware = SEED_HARDWARE.filter(h => 
      h.category.toLowerCase().includes(cat) || h.tagline.toLowerCase().includes(cat)
    );
    const software = SEED_SOFTWARE.filter(s => 
      s.category.toLowerCase().includes(cat) || s.tagline.toLowerCase().includes(cat)
    );
    const projects = SEED_PROJECTS.filter(p => 
      p.category.toLowerCase().includes(cat) || p.technologies.some(t => t.toLowerCase().includes(cat))
    );

    return { articles, hardware, software, projects };
  }
}

export const contentRepo = new ContentRepository();
