import React from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { contentRepo } from '../repositories/contentRepository';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface ProjectsViewProps {
  onNavigate: (href: string) => void;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onNavigate }) => {
  const projects = contentRepo.getProjects();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'Projects' }]} onNavigate={onNavigate} />

      {/* Header */}
      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="09"
          category="Case Chronicles"
          title="Deployed Living Architecture"
          description="Deep-dive 7-step engineering chronicles into whole-residence ambient automation and multi-hectare agricultural field telemetries."
        />
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
        {projects.map(proj => (
          <div
            key={proj.id}
            onClick={() => onNavigate(`/projects/${proj.slug}`)}
            className="group rounded-[32px] overflow-hidden bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] hover:border-black/15 dark:hover:border-white/20 transition-all duration-500 shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] flex flex-col justify-between cursor-pointer"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
              <img
                src={proj.heroImage}
                alt={proj.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

              <div className="absolute top-4 left-4">
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md text-neutral-800 dark:text-neutral-200 border border-black/[0.04] dark:border-white/[0.08]">
                  {proj.codename}
                </span>
              </div>

              <div className="absolute top-4 right-4">
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-neutral-900/80 text-white backdrop-blur-md border border-white/10">
                  {proj.category}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-normal text-black dark:text-white tracking-tight leading-snug group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                    {proj.title}
                  </h3>
                  <div className="shrink-0 w-8 h-8 rounded-full bg-black/[0.03] dark:bg-white/[0.05] flex items-center justify-center text-neutral-600 dark:text-neutral-300 group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black transition-all">
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed line-clamp-2">
                  {proj.summary}
                </p>
              </div>

              <div className="space-y-4 pt-5 border-t border-black/[0.04] dark:border-white/[0.05]">
                <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                  {proj.metrics.slice(0, 2).map((m, idx) => (
                    <div key={idx}>
                      <div className="text-neutral-400 text-[10px] uppercase">{m.label}</div>
                      <div className="text-black dark:text-white font-tech text-sm mt-0.5">{m.value}</div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between text-xs font-mono text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-500 transition-colors">
                  <span>Read 7-Step Case Chronicle</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
