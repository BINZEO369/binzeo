import React, { useState } from 'react';
import { contentRepo } from '../../repositories/contentRepository';
import { Droplet, Sun, Thermometer, Wind, Sprout, CheckCircle2, Play, AlertTriangle } from 'lucide-react';
import { GlassCard } from '../glass/GlassCard';
import { GlassButton } from '../glass/GlassButton';

export const AgricultureTelemetryMatrix: React.FC = () => {
  const agriData = contentRepo.getAgricultureTelemetry();
  const [pulseActive, setPulseActive] = useState(false);
  const [moisture, setMoisture] = useState(agriData.soilMoisturePct);

  const handleManualIrrigationPulse = () => {
    setPulseActive(true);
    setMoisture(prev => Math.min(65, prev + 8.4));
    setTimeout(() => {
      setPulseActive(false);
    }, 2500);
  };

  return (
    <section id="agriculture-matrix" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="space-y-3 mb-10">
        <div className="text-[11px] font-mono tracking-[0.3em] uppercase text-neutral-500">
          FIELD INTELLIGENCE & TELEMETRY
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-neutral-900 dark:text-white uppercase">
          Precision Agricultural Autonomy.
        </h2>
        <p className="text-base text-neutral-600 dark:text-neutral-400 max-w-2xl font-sans">
          Deploying solar-powered AG-800 telemetry nodes across arid terrain to eliminate over-watering while boosting crop transpiration health.
        </p>
      </div>

      {/* Grid of Telemetry Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Metric 1: Soil Moisture */}
        <GlassCard className="border-t-2 border-t-emerald-500">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-neutral-500 uppercase">Subterranean VWC</span>
            <Droplet className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-3 text-3xl font-mono font-bold text-neutral-900 dark:text-white">
            {moisture.toFixed(1)}%
          </div>
          <div className="mt-1 text-xs text-neutral-400 font-mono">
            30cm Root Zone • Dielectric Permittivity
          </div>
          <div className="mt-4 w-full bg-neutral-200 dark:bg-neutral-800 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-emerald-400 h-full transition-all duration-700" 
              style={{ width: `${moisture}%` }} 
            />
          </div>
        </GlassCard>

        {/* Metric 2: Solar Irradiance */}
        <GlassCard className="border-t-2 border-t-amber-500">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-neutral-500 uppercase">Solar Irradiance</span>
            <Sun className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-3 text-3xl font-mono font-bold text-neutral-900 dark:text-white">
            {agriData.solarIrradianceWm2} <span className="text-sm font-normal text-neutral-400">W/m²</span>
          </div>
          <div className="mt-1 text-xs text-neutral-400 font-mono">
            Pyranometer Flux • Transpiration Peak
          </div>
          <div className="mt-4 text-[11px] text-amber-400 font-mono">
            Direct sunlight harvesting active
          </div>
        </GlassCard>

        {/* Metric 3: Ambient Temperature */}
        <GlassCard className="border-t-2 border-t-blue-500">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-neutral-500 uppercase">Microclimate Temp</span>
            <Thermometer className="w-4 h-4 text-blue-400" />
          </div>
          <div className="mt-3 text-3xl font-mono font-bold text-neutral-900 dark:text-white">
            {agriData.temperatureCelsius}°C
          </div>
          <div className="mt-1 text-xs text-neutral-400 font-mono">
            Relative Humidity: {agriData.ambientHumidityPct}%
          </div>
          <div className="mt-4 text-[11px] text-blue-400 font-mono">
            Vapor Pressure Deficit: 1.42 kPa
          </div>
        </GlassCard>

        {/* Metric 4: Soil Nitrogen & EC */}
        <GlassCard className="border-t-2 border-t-purple-500">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-neutral-500 uppercase">Soil Salinity & NPK</span>
            <Sprout className="w-4 h-4 text-purple-400" />
          </div>
          <div className="mt-3 text-3xl font-mono font-bold text-neutral-900 dark:text-white">
            {agriData.soilNitrogenPpm} <span className="text-sm font-normal text-neutral-400">ppm</span>
          </div>
          <div className="mt-1 text-xs text-neutral-400 font-mono">
            Nitrogen Balance • EC: 1.2 mS/cm
          </div>
          <div className="mt-4 text-[11px] text-purple-400 font-mono">
            Nutrient absorption optimal
          </div>
        </GlassCard>
      </div>

      {/* Interactive Field Map & AI Recommendation Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Field Photography & LoRa Node Map */}
        <div className="lg:col-span-7 relative h-[360px] rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 group">
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=80"
            alt="Field Telemetry"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />

          {/* Node Coordinates Marker */}
          <div className="absolute top-6 left-6 p-3 rounded-xl bg-neutral-950/80 backdrop-blur-md border border-white/10 text-white font-mono text-xs space-y-1">
            <div className="text-emerald-400 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              {agriData.fieldId}
            </div>
            <div className="text-[11px] text-neutral-400">{agriData.fieldName}</div>
            <div className="text-[10px] text-neutral-500">Crops: {agriData.cropType}</div>
          </div>

          <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-neutral-950/85 backdrop-blur-xl border border-white/15 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-[10px] font-mono text-neutral-400 uppercase">Irrigation Status</div>
              <div className={`text-sm font-bold font-mono ${pulseActive ? 'text-emerald-400 animate-pulse' : 'text-white'}`}>
                {pulseActive ? 'VALVE PULSE ACTIVE (42.5 L/min)' : 'STANDBY (SCHEDULED 18:30)'}
              </div>
            </div>

            <GlassButton
              variant="primary"
              size="sm"
              onClick={handleManualIrrigationPulse}
              disabled={pulseActive}
              icon={pulseActive ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            >
              {pulseActive ? 'Pulsing Solenoid...' : 'Test Valve Pulse'}
            </GlassButton>
          </div>
        </div>

        {/* AI Transpiration Reasoning Engine Box */}
        <div className="lg:col-span-5 p-8 rounded-3xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 backdrop-blur-xl space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-black/5 dark:border-white/10">
            <span className="text-[11px] font-mono tracking-widest uppercase text-emerald-400 font-semibold">
              AGRI-AI REASONING LAYER
            </span>
          </div>

          <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
            Crop Transpiration Advisory
          </h3>

          <p className="text-sm text-neutral-700 dark:text-neutral-300 font-sans leading-relaxed">
            {agriData.aiRecommendation}
          </p>

          <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-2 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-neutral-500">Transpiration Index:</span>
              <span className="text-emerald-400 font-semibold">OPTIMAL (94%)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Predicted Evaporation Loss:</span>
              <span className="text-amber-400 font-semibold">-3.2 mm/day</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Telemetry Last Updated:</span>
              <span className="text-neutral-400">{agriData.lastUpdated}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
