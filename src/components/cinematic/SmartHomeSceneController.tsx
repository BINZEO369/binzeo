import React, { useState } from 'react';
import { SmartHomeRoom } from '../../types';
import { contentRepo } from '../../repositories/contentRepository';
import { Lightbulb, Wind, Shield, Zap, Sparkles, Sliders } from 'lucide-react';
import { GlassCard } from '../glass/GlassCard';

export const SmartHomeSceneController: React.FC = () => {
  const rooms = contentRepo.getSmartHomeRooms();
  const [selectedRoomId, setSelectedRoomId] = useState(rooms[0].id);
  const [deviceStates, setDeviceStates] = useState<Record<string, boolean>>({
    'dev-1': true,
    'dev-2': true,
    'dev-3': true,
    'dev-4': false,
    'dev-5': true,
    'dev-6': true,
    'dev-7': true,
    'dev-8': true,
    'dev-9': false,
    'dev-10': true
  });

  const activeRoom = rooms.find(r => r.id === selectedRoomId) || rooms[0];

  const toggleDevice = (devId: string) => {
    setDeviceStates(prev => ({
      ...prev,
      [devId]: !prev[devId]
    }));
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'Lighting': return <Lightbulb className="w-4 h-4 text-amber-400" />;
      case 'Fan':
      case 'Climate': return <Wind className="w-4 h-4 text-cyan-400" />;
      case 'Security': return <Shield className="w-4 h-4 text-emerald-400" />;
      default: return <Zap className="w-4 h-4 text-purple-400" />;
    }
  };

  return (
    <section id="smart-home-matrix" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <div className="text-[11px] font-mono tracking-[0.3em] uppercase text-neutral-500 mb-2">
            INTELLIGENT SPATIAL LIVING
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-neutral-900 dark:text-white uppercase">
            Living Without Wall Switches.
          </h2>
        </div>

        {/* Room selector tabs */}
        <div className="flex items-center gap-2 p-1.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 backdrop-blur-lg">
          {rooms.map(room => (
            <button
              key={room.id}
              onClick={() => setSelectedRoomId(room.id)}
              className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
                selectedRoomId === room.id
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-black font-bold shadow-md'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
              }`}
            >
              {room.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Cinematic Room Visual */}
        <div className="lg:col-span-7 relative h-[380px] sm:h-[480px] rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 group">
          <img
            src={activeRoom.image}
            alt={activeRoom.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />

          {/* Active scene glass badge */}
          <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-neutral-950/80 backdrop-blur-xl border border-white/15 text-white flex items-center justify-between">
            <div>
              <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                ACTIVE CIRCADIAN SCENE
              </div>
              <div className="text-sm sm:text-base font-bold mt-0.5">
                {activeRoom.ambientScene}
              </div>
            </div>

            <div className="text-right font-mono text-xs text-neutral-400 hidden sm:block">
              <div>Continuous Power</div>
              <div className="text-white font-bold">{activeRoom.energyConsumptionWatts} W</div>
            </div>
          </div>
        </div>

        {/* Live Device Matrix & Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="text-xs font-mono text-neutral-500 uppercase tracking-widest pb-1 border-b border-black/5 dark:border-white/10 flex justify-between">
            <span>Spatial Actuators ({activeRoom.devices.length})</span>
            <span>Real-time local state</span>
          </div>

          <div className="space-y-3">
            {activeRoom.devices.map(device => {
              const isOn = deviceStates[device.id] ?? device.state;
              return (
                <div
                  key={device.id}
                  onClick={() => toggleDevice(device.id)}
                  className={`p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                    isOn
                      ? 'bg-neutral-900/90 text-white dark:bg-white/10 dark:border-white/20 border-neutral-900 shadow-md'
                      : 'bg-black/5 dark:bg-white/5 text-neutral-500 dark:text-neutral-400 border-black/5 dark:border-white/5 hover:border-black/20 dark:hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`p-2.5 rounded-xl border ${isOn ? 'bg-white/10 border-white/20' : 'bg-black/5 dark:bg-white/5 border-transparent'}`}>
                      {getDeviceIcon(device.type)}
                    </div>
                    <div>
                      <div className={`text-sm font-semibold ${isOn ? 'text-white' : 'text-neutral-700 dark:text-neutral-300'}`}>
                        {device.name}
                      </div>
                      <div className="text-xs text-neutral-400 font-mono mt-0.5">
                        {device.type} • {device.value} {device.unit || ''}
                      </div>
                    </div>
                  </div>

                  <button
                    className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all ${
                      isOn
                        ? 'bg-emerald-400 text-black'
                        : 'bg-neutral-300 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                    }`}
                  >
                    {isOn ? 'ENGAGED' : 'IDLE'}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-xs text-neutral-500 font-mono">
            All devices communicate over encrypted local Thread / Matter mesh. No cloud hub required.
          </div>
        </div>
      </div>
    </section>
  );
};
