export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  description?: string;
  icon?: string;
}

export interface MegaCategory {
  title: string;
  items: NavItem[];
}

export const MAIN_NAV: NavItem[] = [
  { label: 'Technology', href: '/technology' },
  { label: 'Products', href: '/products' },
  { label: 'Stories', href: '/stories' },
  { label: 'Developers', href: '/developers' }
];

export const MEGA_MENU_DATA: Record<string, MegaCategory> = {
  EXPLORE: {
    title: 'EXPLORE',
    items: [
      { label: 'Technology Universe', href: '/technology', description: 'The global computing layer' },
      { label: 'AI Intelligence', href: '/ai', description: 'Edge neural runtime & reasoning' },
      { label: 'Software Ecosystem', href: '/software', description: 'OS Studio, IDE & cloud telemetry' },
      { label: 'Hardware & Silicon', href: '/hardware', description: 'Controllers, sensors & PCB nodes' },
      { label: 'Automation Engine', href: '/automation', description: 'Real-time 4-stage signal pipelines' },
      { label: 'Smart Home Architecture', href: '/smart-home', description: 'Living spaces without wall clutter' },
      { label: 'Agricultural Intelligence', href: '/agriculture', description: 'Subterranean telemetry & irrigation' }
    ]
  },
  BUILD: {
    title: 'BUILD',
    items: [
      { label: 'All Products', href: '/products', description: 'Hardware & software catalog' },
      { label: 'Product Compare', href: '/products/compare', description: 'Technical specifications comparator' },
      { label: 'Featured Projects', href: '/projects', description: 'ISYEN Home, HIRYENAK & case studies' },
      { label: 'BINZEO Labs', href: '/labs', description: 'Experimental research & prototypes' }
    ]
  },
  LEARN: {
    title: 'LEARN',
    items: [
      { label: 'Stories & Magazine', href: '/stories', description: 'Editorial deep dives & engineering journals' },
      { label: 'Developer Platform', href: '/developers', description: 'SDKs, APIs, code playgrounds & CLI' },
      { label: 'Documentation Hub', href: '/docs', description: 'Registers, pinouts, guides & tutorials' }
    ]
  },
  COMMUNITY: {
    title: 'COMMUNITY',
    items: [
      { label: 'Member Directory', href: '/members', description: 'Profiles, badges & open contributions' },
      { label: 'Support & Diagnostics', href: '/support', description: 'Troubleshooting & knowledge base' },
      { label: 'Company & Vision', href: '/company', description: 'Philosophy, team & principles' },
      { label: 'Careers', href: '/careers', description: 'Join our hardware & AI engineering teams' },
      { label: 'Press & Media', href: '/press', description: 'Press releases & brand assets' }
    ]
  }
};

export const FOOTER_LINKS = {
  PRODUCTS: [
    { label: 'Controllers & Hardware', href: '/hardware' },
    { label: 'BINZEO OS Studio', href: '/software/binzeo-os-studio' },
    { label: 'Environmental Sensors', href: '/hardware/binzeo-environmental-sensor-e4' },
    { label: 'Agriculture Nodes', href: '/hardware/binzeo-agriculture-node-ag800' },
    { label: 'Product Comparison', href: '/products/compare' }
  ],
  EXPLORE: [
    { label: 'The Technology Layer', href: '/technology' },
    { label: 'AI & Edge Intelligence', href: '/ai' },
    { label: 'Automation Solutions', href: '/automation' },
    { label: 'Smart Home Architecture', href: '/smart-home' },
    { label: 'BINZEO Labs', href: '/labs' }
  ],
  DEVELOPERS: [
    { label: 'Documentation Hub', href: '/docs' },
    { label: 'TypeScript SDK', href: '/docs/software-sdk-telemetry' },
    { label: 'C++ / Rust API', href: '/docs/hardware-api-controllers' },
    { label: 'CLI Toolchain', href: '/developers' },
    { label: 'GitHub Ecosystem', href: 'https://github.com' }
  ],
  COMMUNITY: [
    { label: 'Member Profiles', href: '/members' },
    { label: 'Project Showcase', href: '/projects' },
    { label: 'Stories & Magazine', href: '/stories' },
    { label: 'Support Center', href: '/support' }
  ],
  COMPANY: [
    { label: 'About BINZEO', href: '/company' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press Releases', href: '/press' },
    { label: 'Contact', href: '/contact' },
    { label: 'Admin Console', href: '/admin' }
  ]
};
