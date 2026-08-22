import React from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';

interface CompanyViewProps {
  onNavigate: (href: string) => void;
}

export const CompanyView: React.FC<CompanyViewProps> = ({ onNavigate }) => {
  const principles = [
    {
      title: 'Physical Computing First',
      desc: 'Software must respect physical silicon physics. Microseconds matter, deterministic interrupt loops matter, zero unhandled errors.'
    },
    {
      title: 'Zero Forced Cloud Dependencies',
      desc: 'Your living room, microgrid, and agricultural irrigation must never stop running because a remote cloud server lost connectivity.'
    },
    {
      title: 'Liquid Glass Craftsmanship',
      desc: 'Precision design is not a skin. It is the respectful translation of complex physical engineering into quiet, luminous human clarity.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'About' }]} onNavigate={onNavigate} />

      {/* Header */}
      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="15"
          category="Company & Philosophy"
          title="About BINZEO"
          description="We build integrated hardware, software, and edge intelligence systems designed to create autonomous physical environments."
        />
      </div>

      {/* Origin Story Scene */}
      <div className="p-8 sm:p-12 md:p-14 rounded-[32px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
        <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest">
          MISSION &amp; PHILOSOPHY
        </span>
        <h2 className="clamp-section font-normal tracking-tight text-black dark:text-white uppercase leading-none">
          Quiet Computing for a Physical Planet
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed max-w-3xl">
          Founded on the conviction that the future of ambient computing lies in bare silicon and deterministic local state machines, BINZEO engineers hardware controllers, developer studio IDEs, and TinyML neural runtimes that seamlessly bridge the physical and digital universes.
        </p>
      </div>

      {/* Principles */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            ENGINEERING PRINCIPLES
          </span>
          <span className="text-xs font-mono text-neutral-400">CORE TENETS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {principles.map((p, idx) => (
            <MinimalCard key={p.title} className="space-y-3">
              <div className="text-xs font-mono text-neutral-400 font-medium">
                0{idx + 1}. PRINCIPLE
              </div>
              <h3 className="text-xl font-normal text-black dark:text-white tracking-tight">
                {p.title}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
                {p.desc}
              </p>
            </MinimalCard>
          ))}
        </div>
      </div>
    </div>
  );
};
