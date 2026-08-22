import React from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { GlassButton } from '../components/glass/GlassButton';
import { Brain, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface AiUniverseViewProps {
  onNavigate: (href: string) => void;
}

export const AiUniverseView: React.FC<AiUniverseViewProps> = ({ onNavigate }) => {
  const aiModels = [
    {
      title: 'Transpiration & Soil Forecasting',
      category: 'Agri-AI Evapotranspiration Model',
      specs: 'INT8 Quantized • 48KB RAM',
      desc: 'Predicts plant evapotranspiration curves and subterranean moisture shifts 6 hours before atmospheric peak solar heat.'
    },
    {
      title: 'Acoustic Motor Bearing Anomaly Detection',
      category: 'Industrial TinyML',
      specs: '10kHz FFT • 64KB RAM',
      desc: 'Continuously monitors industrial pump and fan vibration harmonic spectrums to isolate bearing fatigue weeks before mechanical failure.'
    },
    {
      title: 'Circadian Presence & Lighting Fusion',
      category: 'Spatial Reasoning',
      specs: '24GHz Radar • 32KB RAM',
      desc: 'Correlates millimetric radar reflections and ambient lux levels to adjust lighting spectrum dynamically without intrusive cameras.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs items={[{ label: 'AI Intelligence' }]} onNavigate={onNavigate} />

      {/* Header */}
      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="05"
          category="Artificial Intelligence"
          title="Edge Neural Inference"
          description="Artificial intelligence decoupled from giant cloud servers. Operating on bare silicon microcontrollers at under 20 milliwatts of power."
        />
      </div>

      {/* Showcase Minimal Card */}
      <div className="p-8 sm:p-12 md:p-14 rounded-[32px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/[0.03] dark:bg-white/[0.05] text-neutral-600 dark:text-neutral-300 text-xs font-mono border border-black/[0.04] dark:border-white/[0.06]">
            <Brain className="w-3.5 h-3.5 text-black dark:text-white" />
            <span>BINZEO TinyML Runtime v3.0</span>
          </div>

          <h2 className="clamp-section font-normal tracking-tight text-black dark:text-white uppercase leading-none">
            Sub-Watt Neural Inference
          </h2>

          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
            By compiling pruned, 8-bit integer quantized ONNX neural graphs directly into bare-metal C++ header files, BINZEO controllers execute spatial classification in under 3 milliseconds with zero internet dependencies.
          </p>

          <div className="grid grid-cols-3 gap-4 text-xs font-mono pt-4 border-t border-black/[0.04] dark:border-white/[0.05]">
            <div>
              <div className="text-neutral-400 text-[10px] uppercase">Power Draw</div>
              <div className="text-black dark:text-white font-tech text-base mt-0.5">&lt; 18 mW</div>
            </div>
            <div>
              <div className="text-neutral-400 text-[10px] uppercase">Inference Delay</div>
              <div className="text-black dark:text-white font-tech text-base mt-0.5">1.4 ms</div>
            </div>
            <div>
              <div className="text-neutral-400 text-[10px] uppercase">Privacy Model</div>
              <div className="text-black dark:text-white font-tech text-base mt-0.5">100% Offline</div>
            </div>
          </div>

          <div className="pt-2">
            <GlassButton
              variant="primary"
              size="md"
              onClick={() => onNavigate('/software/binzeo-intelligence-engine')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Intelligence Engine Specs
            </GlassButton>
          </div>
        </div>

        <div className="lg:col-span-5 relative aspect-[4/3] rounded-[24px] overflow-hidden bg-neutral-100 dark:bg-neutral-800 border border-black/[0.04] dark:border-white/[0.06]">
          <img
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80"
            alt="Edge AI Microcontroller"
            className="w-full h-full object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Edge Models Catalog */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            01 / DEPLOYED MODELS
          </span>
          <span className="text-xs font-mono text-neutral-400">ONNX QUANTIZED</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {aiModels.map(m => (
            <MinimalCard key={m.title} className="space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-black/[0.04] dark:border-white/[0.05]">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                    {m.category}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/[0.03] dark:bg-white/[0.05] text-neutral-600 dark:text-neutral-300">
                    {m.specs}
                  </span>
                </div>

                <h3 className="text-xl font-normal text-black dark:text-white tracking-tight">
                  {m.title}
                </h3>

                <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
                  {m.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-black/[0.04] dark:border-white/[0.05] text-xs font-mono text-neutral-500 flex items-center justify-between">
                <span>Deterministic Model</span>
                <CheckCircle2 className="w-4 h-4 text-black dark:text-white" />
              </div>
            </MinimalCard>
          ))}
        </div>
      </div>
    </div>
  );
};
