import React from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';

interface PressViewProps {
  onNavigate: (href: string) => void;
}

export const PressView: React.FC<PressViewProps> = ({ onNavigate }) => {
  const releases = [
    {
      date: 'August 14, 2026',
      title: 'BINZEO Launches Core Controller CX-1 with Dual RISC-V Compute and 3.75kV Optical Isolation',
      summary: 'Setting a new benchmark for silent DIN-rail solid-state automation with zero mechanical moving contacts.'
    },
    {
      date: 'July 28, 2026',
      title: 'BINZEO OS Studio 3.0 Delivers Instant WebAssembly Hardware Compilation & Visual Logic Graph IDE',
      summary: 'Empowering software developers to build deterministic hardware automation rules with zero microcontroller setup.'
    },
    {
      date: 'June 10, 2026',
      title: 'Field Telemetry AG-800 Deployments in Desert Arid Zones Reduce Irrigation Consumption by 42%',
      summary: 'Precision soil moisture dielectric measurements and solar micro-harvesting proven in multi-hectare trials.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'Press' }]} onNavigate={onNavigate} />

      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="16"
          category="Media & Dispatches"
          title="Press Releases"
          description="Official corporate announcements, hardware release statements, and downloadable media kits."
        />
      </div>

      <div className="space-y-4">
        {releases.map((rel, idx) => (
          <MinimalCard key={idx} className="space-y-2">
            <div className="text-xs font-mono text-neutral-400">{rel.date}</div>
            <h3 className="text-xl sm:text-2xl font-normal text-black dark:text-white tracking-tight">
              {rel.title}
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
              {rel.summary}
            </p>
          </MinimalCard>
        ))}
      </div>
    </div>
  );
};
