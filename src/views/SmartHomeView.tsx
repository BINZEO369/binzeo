import React from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SmartHomeSceneController } from '../components/cinematic/SmartHomeSceneController';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { Lightbulb, Wind, Shield } from 'lucide-react';

interface SmartHomeViewProps {
  onNavigate: (href: string) => void;
}

export const SmartHomeView: React.FC<SmartHomeViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'Smart Home' }]} onNavigate={onNavigate} />

      {/* Header */}
      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="07"
          category="Living Architecture"
          title="Smart Home Environment"
          description="Circadian lighting algorithms, concealed VRF climate dampening, and millimetric thermal presence radar that anticipates living comfort without switches."
        />
      </div>

      {/* Live Interactive Scene Controller */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            01 / RESIDENTIAL CONTROLLER
          </span>
          <span className="text-xs font-mono text-neutral-400">INTERACTIVE PRESETS</span>
        </div>
        <SmartHomeSceneController />
      </div>

      {/* Philosophy Pillars */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            02 / LIVING ARCHITECTURE
          </span>
          <span className="text-xs font-mono text-neutral-400">ZERO-SWITCH PRINCIPLES</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MinimalCard className="space-y-4">
            <div className="w-10 h-10 rounded-full bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.04] dark:border-white/[0.06] flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />
            </div>
            <h3 className="text-xl font-normal text-black dark:text-white tracking-tight">
              Planetary Circadian Curve
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
              Lighting color temperature automatically synchronizes with solar zenith angles—from 1800K warm twilight to 5000K high-CRI focus beams.
            </p>
          </MinimalCard>

          <MinimalCard className="space-y-4">
            <div className="w-10 h-10 rounded-full bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.04] dark:border-white/[0.06] flex items-center justify-center">
              <Wind className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />
            </div>
            <h3 className="text-xl font-normal text-black dark:text-white tracking-tight">
              Sub-Acoustic Climate Dampening
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
              Modulates variable refrigerant flow compressors and fresh air heat-recovery ventilators at under 18 dB silent airflow.
            </p>
          </MinimalCard>

          <MinimalCard className="space-y-4">
            <div className="w-10 h-10 rounded-full bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.04] dark:border-white/[0.06] flex items-center justify-center">
              <Shield className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />
            </div>
            <h3 className="text-xl font-normal text-black dark:text-white tracking-tight">
              Camera-Free Presence Radar
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
              24GHz FMCW micro-radar detects subtle respiration and room entry without invasive visual cameras or privacy compromises.
            </p>
          </MinimalCard>
        </div>
      </div>
    </div>
  );
};
