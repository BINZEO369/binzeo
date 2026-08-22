import React, { useState } from 'react';
import { HardwareProduct, Hotspot } from '../../types';
import { Sparkles, Info, Cpu, Check, Layers } from 'lucide-react';
import { GlassCard } from '../glass/GlassCard';

interface HardwareHotspotViewerProps {
  hardware: HardwareProduct;
  className?: string;
}

export const HardwareHotspotViewer: React.FC<HardwareHotspotViewerProps> = ({
  hardware,
  className = ''
}) => {
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(
    hardware.hotspots[0] || null
  );

  return (
    <div className={`relative rounded-3xl overflow-hidden bg-neutral-950 border border-white/10 ${className}`}>
      {/* Visual Canvas Container */}
      <div className="relative w-full h-[420px] sm:h-[520px] bg-neutral-900 flex items-center justify-center overflow-hidden group">
        <img
          src={hardware.heroImage}
          alt={hardware.name}
          className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/40" />

        {/* Hotspot Markers */}
        {hardware.hotspots.map((hs, idx) => {
          const isActive = activeHotspot?.id === hs.id;
          return (
            <div
              key={hs.id}
              style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <button
                id={`hotspot-btn-${hs.id}`}
                onClick={() => setActiveHotspot(hs)}
                className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-white text-black scale-125 shadow-lg shadow-white/40 ring-4 ring-white/20'
                    : 'bg-black/80 text-white hover:bg-white/90 hover:text-black border border-white/40 hover:scale-110'
                }`}
              >
                <span className="text-xs font-mono font-bold">{idx + 1}</span>
                {!isActive && (
                  <span className="absolute inset-0 rounded-full bg-white/30 animate-ping" />
                )}
              </button>
            </div>
          );
        })}

        {/* Hotspot Floating Glass Detail Panel */}
        {activeHotspot && (
          <div className="absolute bottom-6 left-6 right-6 sm:left-auto sm:right-6 sm:max-w-sm z-30 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <GlassCard className="!p-5 bg-neutral-950/90 border-white/20 text-white shadow-2xl backdrop-blur-2xl">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-emerald-400" />
                  <span className="text-[11px] font-mono tracking-widest uppercase text-emerald-300 font-semibold">
                    COMPONENT INSPECTION
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-neutral-300">
                  {activeHotspot.spec}
                </span>
              </div>

              <div className="mt-3">
                <h4 className="text-base font-bold text-white">
                  {activeHotspot.title}
                </h4>
                <p className="text-xs text-neutral-300 mt-1 font-sans leading-relaxed">
                  {activeHotspot.description}
                </p>
              </div>
            </GlassCard>
          </div>
        )}
      </div>

      {/* Bottom Hotspots Selector Rail */}
      <div className="p-4 sm:p-6 bg-neutral-950 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
          <Info className="w-3.5 h-3.5" />
          <span>Click any numbered node on the chassis to inspect component engineering.</span>
        </div>

        <div className="flex items-center gap-2">
          {hardware.hotspots.map((hs, idx) => (
            <button
              key={hs.id}
              onClick={() => setActiveHotspot(hs)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                activeHotspot?.id === hs.id
                  ? 'bg-white text-black font-semibold'
                  : 'bg-white/5 hover:bg-white/10 text-neutral-400'
              }`}
            >
              0{idx + 1} {hs.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
