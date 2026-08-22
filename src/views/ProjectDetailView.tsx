import React from 'react';
import { Project } from '../types';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { 
  CheckCircle2, 
  TrendingUp, 
  Cpu, 
  Layers, 
  Lightbulb, 
  Radio, 
  Sparkles,
  ArrowLeft
} from 'lucide-react';

interface ProjectDetailViewProps {
  project: Project;
  onNavigate: (href: string) => void;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  onNavigate
}) => {
  const getStepIcon = (title: string) => {
    switch (title) {
      case 'Problem': return <Lightbulb className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />;
      case 'Idea': return <Sparkles className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />;
      case 'Architecture': return <Layers className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />;
      case 'Prototype': return <Cpu className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />;
      case 'Technology': return <Radio className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />;
      case 'Result': return <TrendingUp className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />;
      default: return <CheckCircle2 className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs
        items={[
          { label: 'Projects', href: '/projects' },
          { label: project.title }
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero Header */}
      <div className="relative h-[380px] sm:h-[480px] rounded-[32px] overflow-hidden border border-black/[0.05] dark:border-white/[0.06] flex flex-col justify-end p-8 sm:p-12 text-white">
        <img
          src={project.heroImage}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/20">
              {project.codename}
            </span>
            <span className="text-[11px] font-mono text-neutral-300">
              {project.category} • {project.completionDate}
            </span>
          </div>

          <h1 className="clamp-section font-normal tracking-tight uppercase leading-tight">
            {project.title}
          </h1>

          <p className="text-sm sm:text-base text-neutral-300 font-sans leading-relaxed">
            {project.summary}
          </p>

          <div className="flex items-center gap-4 text-xs font-mono text-neutral-400 pt-2 border-t border-white/10">
            <span>Lead Architect: {project.leadArchitect}</span>
          </div>
        </div>
      </div>

      {/* Verified Deployment Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {project.metrics.map((m, idx) => (
          <div key={idx} className="p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-1 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <div className="text-[11px] font-mono text-neutral-400 uppercase">{m.label}</div>
            <div className="text-2xl sm:text-3xl font-tech text-black dark:text-white mt-1">
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* 7-Step Case Chronicle Narrative */}
      <div className="space-y-8">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            ENGINEERING METHODOLOGY
          </span>
          <span className="text-xs font-mono text-neutral-400">7-STEP CHRONICLE</span>
        </div>

        <div className="space-y-6">
          {project.steps.map(step => (
            <div key={step.stepNumber} className="p-8 sm:p-10 rounded-[28px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
              <div className="flex items-center justify-between pb-3 border-b border-black/[0.04] dark:border-white/[0.05]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.04] dark:border-white/[0.06] flex items-center justify-center">
                    {getStepIcon(step.stepTitle)}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
                      STEP 0{step.stepNumber} • {step.stepTitle}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-normal text-black dark:text-white tracking-tight">
                      {step.headline}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
                {step.description}
              </p>

              {step.details && step.details.length > 0 && (
                <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm font-mono text-neutral-500 dark:text-neutral-400 pt-2">
                  {step.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
