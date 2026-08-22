import React from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { contentRepo } from '../repositories/contentRepository';
import { CheckCircle2, Circle, ArrowUpRight } from 'lucide-react';

interface LabsViewProps {
  onNavigate: (href: string) => void;
}

export const LabsView: React.FC<LabsViewProps> = ({ onNavigate }) => {
  const experiments = contentRepo.getLabsExperiments();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'Labs' }]} onNavigate={onNavigate} />

      {/* Header */}
      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="11"
          category="R&D Explorations"
          title="BINZEO Labs"
          description="Exploring the uncharted boundaries of microfluidic architectural glass, zero-power ambient RF energy harvesting, and decentralized swarm robotics."
        />
      </div>

      {/* Experiments Cards */}
      <div className="space-y-8">
        {experiments.map((exp, idx) => (
          <div
            key={exp.id}
            className="p-8 sm:p-12 rounded-[32px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_4px_24px_rgba(0,0,0,0.02)]"
          >
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-mono font-medium px-3 py-1 rounded-full bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.04] dark:border-white/[0.06] text-neutral-800 dark:text-neutral-200">
                  {exp.code}
                </span>
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black">
                  {exp.status}
                </span>
              </div>

              <div className="space-y-1">
                <h2 className="clamp-section font-normal tracking-tight text-black dark:text-white uppercase leading-tight">
                  {exp.title}
                </h2>
                <p className="text-xs font-tech text-neutral-500 dark:text-neutral-400">
                  {exp.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
                {exp.summary}
              </p>

              <div className="p-4 rounded-[18px] bg-[#f8f8f7] dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.05] space-y-1 text-xs font-mono">
                <div className="text-neutral-400 uppercase text-[10px]">Theoretical Basis:</div>
                <div className="text-black dark:text-white">{exp.theoreticalBasis}</div>
              </div>

              {/* Milestones */}
              <div className="space-y-2 pt-2 border-t border-black/[0.04] dark:border-white/[0.05]">
                <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest">
                  Research Milestones:
                </div>
                <div className="space-y-1.5">
                  {exp.milestones.map(m => (
                    <div key={m.title} className="flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2">
                        {m.done ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-black dark:text-white shrink-0" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-neutral-300 dark:text-neutral-600 shrink-0" />
                        )}
                        <span className={m.done ? 'text-black dark:text-white' : 'text-neutral-400'}>
                          {m.title}
                        </span>
                      </div>
                      <span className="text-[10px] text-neutral-400">{m.date}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 text-xs font-mono text-neutral-400">
                Principal Investigator: <span className="text-black dark:text-white font-medium">{exp.leadResearcher}</span>
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-[4/3] rounded-[24px] overflow-hidden bg-neutral-100 dark:bg-neutral-800 border border-black/[0.04] dark:border-white/[0.06]">
              <img
                src={exp.image}
                alt={exp.title}
                className="w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
