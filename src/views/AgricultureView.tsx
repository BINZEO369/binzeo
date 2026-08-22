import React from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { AgricultureTelemetryMatrix } from '../components/cinematic/AgricultureTelemetryMatrix';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { GlassButton } from '../components/glass/GlassButton';
import { ArrowRight, Sprout, Droplets, SunMedium } from 'lucide-react';

interface AgricultureViewProps {
  onNavigate: (href: string) => void;
}

export const AgricultureView: React.FC<AgricultureViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'Agriculture' }]} onNavigate={onNavigate} />

      {/* Header */}
      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="08"
          category="Agronomy Intelligence"
          title="Agricultural Ecosystem"
          description="Combining dielectric soil moisture permittivity, LoRa mesh transceivers, and edge evapotranspiration algorithms for sustainable harvest yields."
        />
      </div>

      {/* Live Agricultural Telemetry Matrix */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            01 / FIELD TELEMETRY
          </span>
          <span className="text-xs font-mono text-neutral-400">REAL-TIME SIMULATION</span>
        </div>
        <AgricultureTelemetryMatrix />
      </div>

      {/* Deploying AG-800 Node Spotlight */}
      <div className="p-8 sm:p-12 rounded-[32px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
        <div className="lg:col-span-6 space-y-6">
          <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest">
            02 / FIELD HARDWARE SPECIFICATION
          </div>
          <h2 className="clamp-section font-normal tracking-tight text-black dark:text-white uppercase leading-none">
            BINZEO AG-800 Node
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
            Engineered with high-durability monocrystalline solar harvesting cells and stainless-steel multi-depth dielectric probes that measure moisture from 10cm to 60cm root zones.
          </p>

          <div className="grid grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-4 rounded-[18px] bg-[#f8f8f7] dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.05]">
              <div className="text-neutral-400 text-[10px] uppercase">LoRa Range</div>
              <div className="text-black dark:text-white font-tech text-base mt-0.5">15 km LOS</div>
            </div>
            <div className="p-4 rounded-[18px] bg-[#f8f8f7] dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.05]">
              <div className="text-neutral-400 text-[10px] uppercase">Solar Harvesting</div>
              <div className="text-black dark:text-white font-tech text-base mt-0.5">Perpetual Energy</div>
            </div>
          </div>

          <GlassButton
            variant="primary"
            size="md"
            onClick={() => onNavigate('/hardware/binzeo-agriculture-node-ag800')}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Inspect AG-800 Hardware Board
          </GlassButton>
        </div>

        <div className="lg:col-span-6 relative aspect-[4/3] rounded-[24px] overflow-hidden bg-neutral-100 dark:bg-neutral-800 border border-black/[0.04] dark:border-white/[0.06]">
          <img
            src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80"
            alt="AG-800 Node in Field"
            className="w-full h-full object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  );
};
