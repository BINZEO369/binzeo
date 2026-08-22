import React, { useState } from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { searchService } from '../services/searchService';
import { Search, ArrowRight, ArrowUpRight } from 'lucide-react';

interface SearchViewProps {
  onNavigate: (href: string) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const results = searchService.search(query);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-12">
      <Breadcrumbs items={[{ label: 'Search' }]} onNavigate={onNavigate} />

      <div className="space-y-6">
        <SectionHeading
          number="19"
          category="Search & Discovery"
          title="Search Ecosystem"
          description="Index across all hardware boards, software IDEs, research papers, documentation guides, projects, and magazine journals."
        />
      </div>

      {/* Main Search Input */}
      <div className="relative">
        <Search className="w-5 h-5 text-neutral-400 absolute left-5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for 'RISC-V', 'Matter', 'LoRa', 'Sub-2ms', 'AG-800'..."
          className="w-full pl-14 pr-6 py-4 rounded-[22px] bg-white dark:bg-[#121212] border border-black/[0.06] dark:border-white/[0.08] text-base font-mono text-black dark:text-white placeholder:text-neutral-400 outline-none focus:border-black/20 dark:focus:border-white/20 shadow-[0_4px_24px_rgba(0,0,0,0.02)] transition-all"
        />
      </div>

      {/* Results */}
      <div className="space-y-4">
        <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest">
          {query.trim() ? `Found ${results.length} matches` : 'Recently Indexed Entries'}
        </div>

        <div className="space-y-3">
          {results.map(item => (
            <div
              key={item.id}
              onClick={() => onNavigate(item.url)}
              className="p-5 sm:p-6 rounded-[22px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] hover:border-black/15 dark:hover:border-white/20 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex items-center justify-between group cursor-pointer"
            >
              <div className="space-y-1.5 min-w-0 pr-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-black/[0.03] dark:bg-white/[0.05] text-neutral-600 dark:text-neutral-400 border border-black/[0.04] dark:border-white/[0.06]">
                    {item.type}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">{item.category}</span>
                  {item.badge && (
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black">
                      {item.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-base font-normal text-black dark:text-white group-hover:text-neutral-500 transition-colors truncate">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-sans line-clamp-1">
                  {item.subtitle}
                </p>
              </div>

              <div className="w-8 h-8 rounded-full bg-black/[0.03] dark:bg-white/[0.05] flex items-center justify-center text-neutral-600 dark:text-neutral-300 group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all shrink-0">
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
