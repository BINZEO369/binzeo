import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Terminal } from 'lucide-react';
import { GlassButton } from '../glass/GlassButton';

interface CinematicHeroProps {
  onExploreClick: () => void;
  onDiscoverTechClick: () => void;
}

export const CinematicHero: React.FC<CinematicHeroProps> = ({
  onExploreClick,
  onDiscoverTechClick
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <section 
      id="hero-scene"
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-between pt-32 pb-14 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white dark:bg-[#0a0a0a] text-[#111111] dark:text-white transition-colors duration-500"
    >
      {/* Cinematic Subtle Tech Backdrop with calm slow scale */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 tech-grid-light opacity-60" />
        
        {/* High-res cinematic photography visual */}
        <div 
          className={`absolute inset-0 bg-cover bg-center animate-cinematic-subtle transition-opacity duration-1000 ease-out ${
            mounted ? 'opacity-[0.06] dark:opacity-[0.20]' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2400&q=85')`
          }}
        />

        {/* Ambient Radial Soft Light Layer */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-neutral-100/60 dark:bg-neutral-900/30 rounded-full blur-[140px] pointer-events-none" />
      </div>

      {/* Top Floating Ecosystem Label */}
      <div className={`relative z-10 max-w-7xl mx-auto w-full transition-all duration-700 delay-100 ${
        mounted ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
      }`}>
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/[0.02] dark:bg-white/[0.04] border border-black/[0.05] dark:border-white/[0.08] backdrop-blur-xl text-xs font-mono tracking-widest text-neutral-500 dark:text-neutral-400">
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 dark:bg-neutral-100 animate-pulse" />
          <span>BINZEO</span>
          <span className="text-neutral-300 dark:text-neutral-600">•</span>
          <span>UNIFIED SYSTEM V3.4</span>
        </div>
      </div>

      {/* Center Cinematic Editorial Typography */}
      <div className={`relative z-10 max-w-7xl mx-auto w-full my-auto transition-all duration-1000 delay-200 ${
        mounted ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}>
        <div className="space-y-8 max-w-4xl">
          <h1 className="clamp-hero font-normal tracking-tight text-black dark:text-white uppercase leading-[0.92]">
            BUILD WITH <br />
            <span className="text-neutral-400 dark:text-neutral-500 font-normal">
              BINZEO
            </span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-neutral-600 dark:text-neutral-300 font-sans font-normal max-w-2xl leading-relaxed tracking-tight">
            Technology, software, hardware and intelligent systems built for what comes next.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-3">
            <GlassButton
              variant="primary"
              size="lg"
              onClick={onExploreClick}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Explore BINZEO
            </GlassButton>

            <GlassButton
              variant="glass"
              size="lg"
              onClick={onDiscoverTechClick}
              icon={<Terminal className="w-4 h-4" />}
            >
              Developer Platform
            </GlassButton>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry & Scroll Cue */}
      <div className={`relative z-10 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pt-8 border-t border-black/[0.05] dark:border-white/[0.06] transition-all duration-700 delay-300 ${
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-12 text-xs font-tech">
          <div>
            <div className="text-neutral-400 uppercase tracking-wider text-[10px]">Deterministic Edge</div>
            <div className="text-black dark:text-white font-normal mt-0.5">&lt; 2.4 ms Bus Latency</div>
          </div>
          <div>
            <div className="text-neutral-400 uppercase tracking-wider text-[10px]">Silicon Architecture</div>
            <div className="text-black dark:text-white font-normal mt-0.5">Dual-Core RISC-V</div>
          </div>
          <div>
            <div className="text-neutral-400 uppercase tracking-wider text-[10px]">Operating Spectrum</div>
            <div className="text-black dark:text-white font-normal mt-0.5">Offline-First P2P</div>
          </div>
          <div>
            <div className="text-neutral-400 uppercase tracking-wider text-[10px]">Deployments</div>
            <div className="text-black dark:text-white font-normal mt-0.5">Global Microgrids</div>
          </div>
        </div>

        <button 
          onClick={onExploreClick}
          className="flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer group"
        >
          <span className="tracking-widest uppercase text-[10px]">SCROLL TO EXPLORE</span>
          <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </section>
  );
};
