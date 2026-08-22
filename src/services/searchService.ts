import { contentRepo } from '../repositories/contentRepository';

export interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  type: 'Product' | 'Hardware' | 'Software' | 'Story' | 'Project' | 'Doc' | 'Lab' | 'Member';
  category: string;
  url: string;
  badge?: string;
}

export class SearchService {
  private getIndex(): SearchResultItem[] {
    const items: SearchResultItem[] = [];

    // Hardware
    contentRepo.getHardwareProducts().forEach(hw => {
      items.push({
        id: hw.id,
        title: hw.name,
        subtitle: hw.tagline,
        type: 'Hardware',
        category: hw.category,
        url: `/hardware/${hw.slug}`,
        badge: hw.status
      });
    });

    // Software
    contentRepo.getSoftwareProducts().forEach(sw => {
      items.push({
        id: sw.id,
        title: sw.name,
        subtitle: sw.tagline,
        type: 'Software',
        category: sw.category,
        url: `/software/${sw.slug}`,
        badge: sw.status
      });
    });

    // Articles / Stories
    contentRepo.getArticles().forEach(art => {
      items.push({
        id: art.id,
        title: art.title,
        subtitle: art.subtitle,
        type: 'Story',
        category: art.category,
        url: `/stories/${art.slug}`,
        badge: art.readingTime
      });
    });

    // Projects
    contentRepo.getProjects().forEach(proj => {
      items.push({
        id: proj.id,
        title: proj.title,
        subtitle: proj.summary,
        type: 'Project',
        category: proj.category,
        url: `/projects/${proj.slug}`,
        badge: proj.codename
      });
    });

    // Docs
    contentRepo.getDocSections().forEach(doc => {
      items.push({
        id: doc.id,
        title: doc.title,
        subtitle: doc.description,
        type: 'Doc',
        category: doc.category,
        url: `/docs/${doc.slug}`,
        badge: 'API / SDK'
      });
    });

    // Labs
    contentRepo.getLabsExperiments().forEach(lab => {
      items.push({
        id: lab.id,
        title: `${lab.code}: ${lab.title}`,
        subtitle: lab.subtitle,
        type: 'Lab',
        category: 'Experimental Research',
        url: `/labs`,
        badge: lab.status
      });
    });

    // Members
    contentRepo.getMembers().forEach(mem => {
      items.push({
        id: mem.id,
        title: `${mem.name} (@${mem.username})`,
        subtitle: mem.bio,
        type: 'Member',
        category: mem.role,
        url: `/member/${mem.username}`,
        badge: mem.location
      });
    });

    return items;
  }

  search(query: string, filterType?: string): SearchResultItem[] {
    const q = query.trim().toLowerCase();
    const index = this.getIndex();

    if (!q) {
      if (filterType && filterType !== 'All') {
        return index.filter(item => item.type.toLowerCase() === filterType.toLowerCase());
      }
      return index.slice(0, 8); // default suggestions
    }

    return index.filter(item => {
      const matchType = !filterType || filterType === 'All' || item.type.toLowerCase() === filterType.toLowerCase();
      const matchQuery = 
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }
}

export const searchService = new SearchService();
