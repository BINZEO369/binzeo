import React, { useState } from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassTabs } from '../components/glass/GlassTabs';
import { GlassButton } from '../components/glass/GlassButton';
import { contentRepo } from '../repositories/contentRepository';
import { ArrowRight, Terminal, ArrowUpRight } from 'lucide-react';

interface SoftwareViewProps {
  onNavigate: (href: string) => void;
}

export const SoftwareView: React.FC<SoftwareViewProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const softwareList = contentRepo.getSoftwareProducts();

  const categories = [
    { id: 'All', label: 'All Software', count: softwareList.length },
    { id: 'Developer Tools', label: 'Developer Tools' },
    { id: 'AI', label: 'AI Runtimes' }
  ];

  const filtered = activeCategory === 'All'
    ? softwareList
    : softwareList.filter(s => s.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'Software' }]} onNavigate={onNavigate} />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <SectionHeading
          number="04"
          category="Software Ecosystem"
          title="Compilers, IDEs & Runtimes"
          description="From visual node-graph logic IDEs to sub-20mW TinyML inference runtimes and cloud telemetry pipelines."
        />

        <GlassButton
          variant="glass"
          size="md"
          onClick={() => onNavigate('/docs')}
          icon={<Terminal className="w-4 h-4" />}
        >
          CLI & SDK Documentation
        </GlassButton>
      </div>

      <div className="flex justify-start">
        <GlassTabs
          tabs={categories}
          activeTab={activeCategory}
          onChange={setActiveCategory}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {filtered.map(sw => (
          <div
            key={sw.id}
            onClick={() => onNavigate(`/software/${sw.slug}`)}
            className="group relative flex flex-col justify-between rounded-[28px] overflow-hidden bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] hover:border-black/15 dark:hover:border-white/20 transition-all duration-500 shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] cursor-pointer"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
              <img
                src={sw.heroImage}
                alt={sw.name}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              
              <div className="absolute top-4 left-4">
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md text-neutral-800 dark:text-neutral-200 border border-black/[0.04] dark:border-white/[0.08]">
                  {sw.category}
                </span>
              </div>

              <div className="absolute top-4 right-4">
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black">
                  {sw.status}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl sm:text-2xl font-normal text-black dark:text-white group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors tracking-tight">
                    {sw.name}
                  </h3>
                  <div className="shrink-0 w-8 h-8 rounded-full bg-black/[0.03] dark:bg-white/[0.05] flex items-center justify-center text-neutral-600 dark:text-neutral-300 group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all">
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <p className="text-xs font-tech text-neutral-500 dark:text-neutral-400">
                  {sw.tagline}
                </p>

                <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed line-clamp-2 pt-1">
                  {sw.description}
                </p>
              </div>

              <div className="space-y-4 pt-5 border-t border-black/[0.04] dark:border-white/[0.05] text-xs font-mono">
                <div className="flex flex-wrap gap-1.5">
                  {sw.techStack.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-full bg-black/[0.02] dark:bg-white/[0.04] text-neutral-600 dark:text-neutral-400 border border-black/[0.04] dark:border-white/[0.06]">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-1 font-normal text-black dark:text-white">
                  <span className="text-xs text-neutral-400">Runtime Package</span>
                  <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform text-neutral-900 dark:text-neutral-100">
                    View Package <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
