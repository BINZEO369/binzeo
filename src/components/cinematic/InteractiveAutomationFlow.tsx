import React, { useState } from 'react';
import { Play, Check, Zap, Activity, Cpu, Brain, Sliders, RefreshCw } from 'lucide-react';
import { GlassCard } from '../glass/GlassCard';
import { GlassButton } from '../glass/GlassButton';

export const InteractiveAutomationFlow: React.FC = () => {
  const [temp, setTemp] = useState(27.5);
  const [co2, setCo2] = useState(780);
  const [occupancy, setOccupancy] = useState(true);

  // Computed state logic
  const isHighCo2 = co2 > 750;
  const isHot = temp > 25.0;
  const coolingActive = occupancy && isHot;
  const ventilationActive = isHighCo2 || coolingActive;
  const relayState = coolingActive ? 'CLOSED (ENGAGED)' : 'OPEN (STANDBY)';

  return (
    <section id="automation-pipeline" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="space-y-3 mb-12">
        <div className="flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-neutral-500">
          <Activity className="w-3.5 h-3.5 text-neutral-400" />
          <span>FOUR-STAGE REAL-TIME PIPELINE</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-neutral-900 dark:text-white uppercase">
          From Sensor to System.
        </h2>
        <p className="text-base text-neutral-600 dark:text-neutral-400 max-w-2xl font-sans">
          Experience the deterministic signal path: raw analog transduction, hardware filtering, edge AI reasoning, and high-current solid-state actuation in under 2 milliseconds.
        </p>
      </div>

      {/* Interactive Live Control Bar */}
      <div className="p-6 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-xl mb-10 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-700 dark:text-neutral-300">
          <Sliders className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold uppercase tracking-wider">Live Simulation Controls:</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-mono">
          <div className="flex items-center gap-3">
            <span className="text-neutral-500">Room Temp:</span>
            <input
              type="range"
              min="18"
              max="35"
              step="0.5"
              value={temp}
              onChange={e => setTemp(parseFloat(e.target.value))}
              className="w-24 accent-neutral-900 dark:accent-white cursor-pointer"
            />
            <span className="font-bold text-neutral-900 dark:text-white">{temp}°C</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-neutral-500">CO2 Level:</span>
            <input
              type="range"
              min="400"
              max="1400"
              step="20"
              value={co2}
              onChange={e => setCo2(parseInt(e.target.value))}
              className="w-24 accent-neutral-900 dark:accent-white cursor-pointer"
            />
            <span className="font-bold text-neutral-900 dark:text-white">{co2} ppm</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setOccupancy(!occupancy)}
              className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                occupancy 
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-semibold' 
                  : 'bg-white/5 text-neutral-500 border border-white/10'
              }`}
            >
              Occupancy: {occupancy ? 'DETECTED (2)' : 'EMPTY'}
            </button>
          </div>
        </div>
      </div>

      {/* 4 Connected Nodes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
        {/* Node 1: INPUT */}
        <GlassCard className="relative flex flex-col justify-between h-full border-l-2 border-l-emerald-500">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/10">
              <span className="text-[10px] font-mono tracking-[0.25em] text-emerald-400 uppercase font-bold">
                01. INPUT STAGE
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>

            <div className="mt-4 space-y-1">
              <div className="text-lg font-bold text-neutral-900 dark:text-white">E-4 Sensor Array</div>
              <p className="text-xs text-neutral-500 font-mono">Analog Transduction & I2C Bus</p>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-neutral-500">Temp Signal:</span>
                <span className="text-neutral-900 dark:text-white font-semibold">{temp}°C</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">NDIR CO2:</span>
                <span className={`font-semibold ${isHighCo2 ? 'text-amber-400' : 'text-emerald-400'}`}>{co2} ppm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Sampling:</span>
                <span className="text-neutral-400">10,000 Hz</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-[11px] text-neutral-500 font-mono">
            Laser optical scattering + NDIR spectrometer cell.
          </div>
        </GlassCard>

        {/* Node 2: PROCESS */}
        <GlassCard className="relative flex flex-col justify-between h-full border-l-2 border-l-blue-500">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/10">
              <span className="text-[10px] font-mono tracking-[0.25em] text-blue-400 uppercase font-bold">
                02. PROCESS STAGE
              </span>
              <Cpu className="w-3.5 h-3.5 text-blue-400" />
            </div>

            <div className="mt-4 space-y-1">
              <div className="text-lg font-bold text-neutral-900 dark:text-white">Controller Pro X1</div>
              <p className="text-xs text-neutral-500 font-mono">Dual RISC-V DSP & Kalman Filter</p>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-neutral-500">DSP Jitter:</span>
                <span className="text-emerald-400 font-semibold">&lt; 0.15 ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">CAN Bus Load:</span>
                <span className="text-blue-400 font-semibold">14.2%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Checksum:</span>
                <span className="text-neutral-400">CRC-32 VALID</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-[11px] text-neutral-500 font-mono">
            Deterministic real-time microkernel execution.
          </div>
        </GlassCard>

        {/* Node 3: INTELLIGENCE */}
        <GlassCard className="relative flex flex-col justify-between h-full border-l-2 border-l-purple-500">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/10">
              <span className="text-[10px] font-mono tracking-[0.25em] text-purple-400 uppercase font-bold">
                03. INTELLIGENCE
              </span>
              <Brain className="w-3.5 h-3.5 text-purple-400" />
            </div>

            <div className="mt-4 space-y-1">
              <div className="text-lg font-bold text-neutral-900 dark:text-white">Edge AI Runtime</div>
              <p className="text-xs text-neutral-500 font-mono">TinyML Spatial Reasoning</p>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-neutral-500">Decision:</span>
                <span className={`font-bold ${coolingActive ? 'text-purple-300' : 'text-neutral-400'}`}>
                  {coolingActive ? 'ENGAGE COOLING' : ventilationActive ? 'VENTILATE' : 'IDLE COMFORT'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Target Air:</span>
                <span className="text-purple-300 font-semibold">21.5°C @ 45% RH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Inference:</span>
                <span className="text-neutral-400">18 mW Sub-Watt</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-[11px] text-neutral-500 font-mono">
            Zero cloud round-trip. Local neural evaluation.
          </div>
        </GlassCard>

        {/* Node 4: OUTPUT */}
        <GlassCard className={`relative flex flex-col justify-between h-full border-l-2 transition-all ${
          coolingActive ? 'border-l-cyan-400 bg-cyan-950/20' : 'border-l-neutral-600'
        }`}>
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/10">
              <span className="text-[10px] font-mono tracking-[0.25em] text-cyan-400 uppercase font-bold">
                04. OUTPUT ACTUATION
              </span>
              <Zap className={`w-3.5 h-3.5 ${coolingActive ? 'text-cyan-400 animate-bounce' : 'text-neutral-500'}`} />
            </div>

            <div className="mt-4 space-y-1">
              <div className="text-lg font-bold text-neutral-900 dark:text-white">Solid-State Relays</div>
              <p className="text-xs text-neutral-500 font-mono">Zero-Cross 16A SSR & PWM</p>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-neutral-500">Relay 1 (VRF):</span>
                <span className={`font-bold ${coolingActive ? 'text-emerald-400' : 'text-neutral-500'}`}>
                  {coolingActive ? 'ENGAGED 100%' : 'STANDBY'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Relay 2 (HRV Fan):</span>
                <span className={`font-bold ${ventilationActive ? 'text-emerald-400' : 'text-neutral-500'}`}>
                  {ventilationActive ? '65% MODULATED' : 'OFF'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">End-to-End Latency:</span>
                <span className="text-cyan-400 font-bold">1.8 ms</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-[11px] text-neutral-500 font-mono">
            Zero contact arc noise. Galvanically isolated.
          </div>
        </GlassCard>
      </div>
    </section>
  );
};
