import React from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { GlassButton } from '../components/glass/GlassButton';
import { MapPin } from 'lucide-react';

interface CareersViewProps {
  onNavigate: (href: string) => void;
}

export const CareersView: React.FC<CareersViewProps> = ({ onNavigate }) => {
  const jobs = [
    {
      title: 'Principal Embedded Systems Architect (RISC-V / C++20)',
      dept: 'Hardware Engineering',
      location: 'Zurich / Remote',
      type: 'Full-time'
    },
    {
      title: 'TinyML Neural Compiler Engineer',
      dept: 'AI & Silicon Runtime',
      location: 'San Francisco / Remote',
      type: 'Full-time'
    },
    {
      title: 'Senior Industrial Designer (Liquid Glass Ergonomics)',
      dept: 'Product Design',
      location: 'Tokyo / Remote',
      type: 'Full-time'
    },
    {
      title: 'Agricultural IoT Telemetry Systems Lead',
      dept: 'Field Intelligence',
      location: 'Remote',
      type: 'Full-time'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'Careers' }]} onNavigate={onNavigate} />

      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="17"
          category="Opportunities"
          title="Work at BINZEO"
          description="Help build physical computing hardware, deterministic automation microkernels, and edge artificial intelligence systems."
        />
      </div>

      <div className="space-y-4">
        {jobs.map((job, idx) => (
          <div 
            key={idx} 
            className="p-6 sm:p-8 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)]"
          >
            <div className="space-y-1.5">
              <div className="text-xs font-mono text-neutral-400 font-medium">{job.dept}</div>
              <h3 className="text-lg sm:text-xl font-normal text-black dark:text-white tracking-tight">{job.title}</h3>
              <div className="text-xs font-mono text-neutral-400 flex items-center gap-3 pt-0.5">
                <span><MapPin className="w-3 h-3 inline mr-1 text-neutral-400" />{job.location}</span>
                <span>• {job.type}</span>
              </div>
            </div>

            <GlassButton variant="primary" size="sm" onClick={() => onNavigate('/support')}>
              Apply for Role
            </GlassButton>
          </div>
        ))}
      </div>
    </div>
  );
};
