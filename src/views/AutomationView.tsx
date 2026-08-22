import React from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { InteractiveAutomationFlow } from '../components/cinematic/InteractiveAutomationFlow';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { GlassButton } from '../components/glass/GlassButton';
import { contentRepo } from '../repositories/contentRepository';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface AutomationViewProps {
  onNavigate: (href: string) => void;
}

export const AutomationView: React.FC<AutomationViewProps> = ({ onNavigate }) => {
  const solutions = contentRepo.getAutomationSolutions();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'Automation' }]} onNavigate={onNavigate} />

      {/* Header */}
      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="06"
          category="Deterministic Logic"
          title="Automation Engine"
          description="From analog sensor sampling to zero-voltage crossing SSR relay actuation. Sub-2 millisecond latency executed 100% offline with hardware-level guarantees."
        />
      </div>

      {/* Live Interactive 4-Stage Simulator */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            01 / INTERACTIVE SIMULATOR
          </span>
          <span className="text-xs font-mono text-neutral-400">4-STAGE PIPELINE</span>
        </div>
        <InteractiveAutomationFlow />
      </div>

      {/* Enterprise & Home Automation Solutions */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            02 / PACKAGED SOLUTIONS
          </span>
          <span className="text-xs font-mono text-neutral-400">{solutions.length} ARCHITECTURES</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {solutions.map(sol => (
            <div 
              key={sol.id} 
              className="group rounded-[28px] overflow-hidden bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] hover:border-black/15 dark:hover:border-white/20 transition-all duration-500 shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] flex flex-col justify-between"
            >
              <div className="space-y-5 p-6 sm:p-8">
                <div className="relative aspect-[16/9] rounded-[20px] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                  <img
                    src={sol.heroImage}
                    alt={sol.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3.5 left-3.5 text-[11px] font-mono px-3 py-1 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md text-neutral-800 dark:text-neutral-200 border border-black/[0.04] dark:border-white/[0.08]">
                    {sol.domain}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-normal text-black dark:text-white tracking-tight">
                    {sol.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
                    {sol.summary}
                  </p>
                </div>

                <div className="p-4 rounded-[18px] bg-[#f8f8f7] dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.05] space-y-1 text-xs font-mono">
                  <div className="text-neutral-400 uppercase text-[10px]">Deterministic Rule:</div>
                  <div className="text-black dark:text-white font-tech">{sol.logicRule}</div>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-black/[0.04] dark:border-white/[0.05] flex items-center justify-between text-xs font-mono">
                <span className="text-neutral-400">Latency: <span className="text-black dark:text-white">{sol.latency}</span></span>
                <GlassButton
                  variant="primary"
                  size="sm"
                  onClick={() => onNavigate('/hardware')}
                  icon={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  Configure Hardware
                </GlassButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
