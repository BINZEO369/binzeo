import React from 'react';
import { HardwareProduct } from '../types';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { HardwareHotspotViewer } from '../components/cinematic/HardwareHotspotViewer';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { GlassButton } from '../components/glass/GlassButton';
import { 
  Download, 
  Cpu, 
  Radio, 
  Zap, 
  ShieldCheck, 
  BookOpen, 
  CheckCircle2,
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface HardwareDetailViewProps {
  hardware: HardwareProduct;
  onNavigate: (href: string) => void;
}

export const HardwareDetailView: React.FC<HardwareDetailViewProps> = ({
  hardware,
  onNavigate
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs
        items={[
          { label: 'Hardware', href: '/hardware' },
          { label: hardware.name }
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-black/[0.03] dark:bg-white/[0.05] text-neutral-600 dark:text-neutral-300 border border-black/[0.04] dark:border-white/[0.06]">
              {hardware.category}
            </span>
            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black">
              {hardware.status}
            </span>
          </div>

          <h1 className="clamp-section font-normal tracking-tight text-black dark:text-white uppercase leading-none">
            {hardware.name}
          </h1>

          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 font-sans font-normal leading-relaxed">
            {hardware.tagline}
          </p>

          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-2xl">
            {hardware.description}
          </p>
        </div>

        {/* Pricing / Ordering Glass Panel */}
        <div className="lg:col-span-4 p-6 sm:p-8 rounded-[28px] bg-[#f8f8f7] dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-6">
          <div>
            <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest">Engineering Sample Tier</div>
            <div className="text-3xl font-tech font-normal text-black dark:text-white mt-1">
              {hardware.priceEstimate}
            </div>
          </div>

          <div className="space-y-2.5 text-xs font-mono text-neutral-600 dark:text-neutral-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-black dark:text-white" />
              <span>Full C++ & Rust toolchains included</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-black dark:text-white" />
              <span>Global express engineering dispatch</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-black dark:text-white" />
              <span>Pre-flashed deterministic RTOS</span>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <GlassButton
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => onNavigate('/support')}
            >
              Request Hardware Sample
            </GlassButton>
            <GlassButton
              variant="glass"
              size="md"
              className="w-full"
              onClick={() => onNavigate('/docs')}
              icon={<BookOpen className="w-4 h-4" />}
            >
              View API Documentation
            </GlassButton>
          </div>
        </div>
      </div>

      {/* Interactive Hotspot Inspector */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            01 / INTERACTIVE EXPLORER
          </span>
          <span className="text-xs font-mono text-neutral-400">360° Component Hotspots</span>
        </div>
        <HardwareHotspotViewer hardware={hardware} />
      </div>

      {/* Full Technical Specifications Matrix */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            02 / SPECIFICATIONS
          </span>
          <span className="text-xs font-mono text-neutral-400">HARDWARE DATASHEET</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-2">
            <div className="text-[11px] font-mono text-neutral-400 uppercase flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-neutral-800 dark:text-neutral-200" />
              <span>Microcontroller</span>
            </div>
            <div className="text-sm font-tech text-black dark:text-white">
              {hardware.specs.mcu}
            </div>
          </div>

          <div className="p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-2">
            <div className="text-[11px] font-mono text-neutral-400 uppercase flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-neutral-800 dark:text-neutral-200" />
              <span>Connectivity</span>
            </div>
            <div className="text-sm font-tech text-black dark:text-white">
              {hardware.specs.connectivity.join(' • ')}
            </div>
          </div>

          <div className="p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-2">
            <div className="text-[11px] font-mono text-neutral-400 uppercase flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-neutral-800 dark:text-neutral-200" />
              <span>Power Input</span>
            </div>
            <div className="text-sm font-tech text-black dark:text-white">
              {hardware.specs.power}
            </div>
          </div>

          <div className="p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-2">
            <div className="text-[11px] font-mono text-neutral-400 uppercase flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-neutral-800 dark:text-neutral-200" />
              <span>Operating Temp</span>
            </div>
            <div className="text-sm font-tech text-black dark:text-white">
              {hardware.specs.operatingTemp}
            </div>
          </div>

          <div className="p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-2">
            <div className="text-[11px] font-mono text-neutral-400 uppercase">Dimensions</div>
            <div className="text-sm font-tech text-black dark:text-white">
              {hardware.specs.dimensions}
            </div>
          </div>

          <div className="p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-2">
            <div className="text-[11px] font-mono text-neutral-400 uppercase">Firmware Core</div>
            <div className="text-sm font-tech text-black dark:text-white">
              {hardware.specs.firmware}
            </div>
          </div>

          <div className="p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-2">
            <div className="text-[11px] font-mono text-neutral-400 uppercase">GPIO & I/O Stage</div>
            <div className="text-sm font-tech text-black dark:text-white">
              {hardware.specs.gpio}
            </div>
          </div>

          <div className="p-6 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-2">
            <div className="text-[11px] font-mono text-neutral-400 uppercase">Certifications</div>
            <div className="text-sm font-tech text-black dark:text-white">
              {hardware.specs.certifications.join(', ')}
            </div>
          </div>
        </div>
      </div>

      {/* Engineering Downloads & CAD Models */}
      <div className="p-8 sm:p-10 rounded-[28px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-black/[0.04] dark:border-white/[0.05]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
              03 / ASSETS & CAD
            </span>
            <h3 className="text-xl font-normal text-black dark:text-white mt-1">
              Engineering Files & Schematics
            </h3>
          </div>
          <Download className="w-5 h-5 text-neutral-400" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {hardware.downloads.map(dl => (
            <div
              key={dl.name}
              className="p-4 rounded-[18px] bg-[#f8f8f7] dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.05] flex items-center justify-between hover:border-black/20 dark:hover:border-white/20 transition-all cursor-pointer group"
            >
              <div className="space-y-0.5">
                <div className="text-xs font-mono font-medium text-black dark:text-white truncate max-w-[200px] group-hover:text-neutral-500">
                  {dl.name}
                </div>
                <div className="text-[10px] text-neutral-400 font-mono">
                  {dl.type} • {dl.size}
                </div>
              </div>
              <Download className="w-4 h-4 text-neutral-500 group-hover:text-black dark:group-hover:text-white shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
