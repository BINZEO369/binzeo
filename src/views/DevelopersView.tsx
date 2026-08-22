import React, { useState } from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { GlassButton } from '../components/glass/GlassButton';
import { 
  Terminal, 
  BookOpen, 
  Copy, 
  Check, 
  ArrowRight
} from 'lucide-react';

interface DevelopersViewProps {
  onNavigate: (href: string) => void;
}

export const DevelopersView: React.FC<DevelopersViewProps> = ({ onNavigate }) => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const handleCopy = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  const sdks = [
    {
      name: '@binzeo/core',
      lang: 'TypeScript / Node.js',
      desc: 'Deterministic RTOS state synchronization, local mesh sensor ingress, and zero-crossing relay bindings.',
      cmd: 'npm install @binzeo/core'
    },
    {
      name: 'binzeo-rtos-kernel',
      lang: 'C++20 / Bare Metal',
      desc: 'Microsecond-accurate interrupt state scheduler designed for RISC-V and ESP32-S3 dual-core silicon.',
      cmd: 'git clone https://github.com/binzeo/binzeo-rtos-kernel.git'
    },
    {
      name: 'binzeo-tinyml-rs',
      lang: 'Rust / Embedded',
      desc: 'Quantized INT8 neural model micro-inference engine running in under 48KB RAM with SIMD acceleration.',
      cmd: 'cargo add binzeo-tinyml'
    },
    {
      name: 'binzeo-py-telemetry',
      lang: 'Python 3.11+',
      desc: 'Streaming agricultural microgrid telemetry analytics, LoRaWAN decoders, and field mapping tools.',
      cmd: 'pip install binzeo-telemetry'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'Developers' }]} onNavigate={onNavigate} />

      {/* Header */}
      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="12"
          category="Developer Platform"
          title="Open Toolchains & SDKs"
          description="Open toolchains for physical computing. Build, simulate, and flash deterministic hardware automations in minutes."
        />
      </div>

      {/* Quickstart Interactive CLI Box */}
      <div className="p-8 sm:p-12 rounded-[32px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
        <div className="flex items-center justify-between pb-4 border-b border-black/[0.04] dark:border-white/[0.05]">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-black dark:text-white" />
            <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">
              BINZEO CLI QUICKSTART
            </span>
          </div>
          <span className="text-xs font-mono text-neutral-500">v3.4.0 Live</span>
        </div>

        <div className="space-y-3">
          <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans">
            Bootstrap a new deterministic physical automation project with zero configuration:
          </p>

          <div className="p-4 rounded-[18px] bg-[#f8f8f7] dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.05] flex items-center justify-between font-mono text-xs sm:text-sm">
            <span className="text-black dark:text-white">$ npx create-binzeo-project my-living-room</span>
            <button
              onClick={() => handleCopy('npx create-binzeo-project my-living-room')}
              className="p-1.5 rounded-full bg-white dark:bg-black/50 border border-black/[0.05] dark:border-white/[0.08] text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            >
              {copiedCmd === 'npx create-binzeo-project my-living-room' ? (
                <Check className="w-4 h-4 text-black dark:text-white" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <GlassButton
            variant="primary"
            size="md"
            onClick={() => onNavigate('/docs')}
            icon={<BookOpen className="w-4 h-4" />}
          >
            Explore Complete Documentation
          </GlassButton>
        </div>
      </div>

      {/* Official SDKs Matrix */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            OFFICIAL LIBRARIES
          </span>
          <span className="text-xs font-mono text-neutral-400">4 PACKAGES</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sdks.map(sdk => (
            <MinimalCard key={sdk.name} className="space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-3 border-b border-black/[0.04] dark:border-white/[0.05]">
                  <span className="font-mono text-sm font-medium text-black dark:text-white">
                    {sdk.name}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/[0.03] dark:bg-white/[0.05] text-neutral-500">
                    {sdk.lang}
                  </span>
                </div>

                <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
                  {sdk.desc}
                </p>
              </div>

              <div className="p-3 rounded-[16px] bg-[#f8f8f7] dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.05] flex items-center justify-between text-xs font-mono">
                <span className="text-neutral-700 dark:text-neutral-300 truncate max-w-[280px]">{sdk.cmd}</span>
                <button
                  onClick={() => handleCopy(sdk.cmd)}
                  className="p-1 rounded text-neutral-400 hover:text-black dark:hover:text-white cursor-pointer shrink-0"
                >
                  {copiedCmd === sdk.cmd ? <Check className="w-3.5 h-3.5 text-black dark:text-white" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </MinimalCard>
          ))}
        </div>
      </div>
    </div>
  );
};
