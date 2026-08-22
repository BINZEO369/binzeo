import React, { useState } from 'react';
import { Brain, Code2, Cloud, Radio, Cpu, RefreshCw, ArrowRight } from 'lucide-react';
import { GlassCard } from '../glass/GlassCard';
import { GlassButton } from '../glass/GlassButton';

interface TechnologyMapProps {
  onNavigate: (href: string) => void;
}

export const TechnologyMap: React.FC<TechnologyMapProps> = ({ onNavigate }) => {
  const [selectedNode, setSelectedNode] = useState<string>('hardware');

  const nodes = [
    {
      id: 'hardware',
      title: 'Hardware & Silicon',
      category: 'Controllers, Sensors & Relays',
      icon: <Cpu className="w-5 h-5 text-emerald-400" />,
      href: '/hardware',
      description: 'Bare-metal RISC-V compute boards, galvanically isolated solid-state switches, and multi-spectral optical air probes.',
      connections: ['iot', 'automation', 'software']
    },
    {
      id: 'software',
      title: 'Software & Studio',
      category: 'BINZEO OS Studio IDE',
      icon: <Code2 className="w-5 h-5 text-blue-400" />,
      href: '/software',
      description: 'Visual node graph logic builder, WebAssembly compile pipelines, and deterministic hardware debugging toolchains.',
      connections: ['hardware', 'cloud', 'ai']
    },
    {
      id: 'ai',
      title: 'Edge Artificial Intelligence',
      category: 'TinyML Neural Micro-Inference',
      icon: <Brain className="w-5 h-5 text-purple-400" />,
      href: '/ai',
      description: 'Quantized neural networks operating in sub-256KB RAM on microcontroller silicon for real-time spatial and acoustic reasoning.',
      connections: ['software', 'automation']
    },
    {
      id: 'automation',
      title: 'Deterministic Automation',
      category: 'Sub-2ms State Machine',
      icon: <RefreshCw className="w-5 h-5 text-cyan-400" />,
      href: '/automation',
      description: 'Unified 4-stage signal architecture executing input sampling, filtering, logic, and output actuation entirely offline.',
      connections: ['hardware', 'ai', 'iot']
    },
    {
      id: 'iot',
      title: 'Mesh & Long-Range IoT',
      category: 'CAN Bus, Matter & LoRaWAN',
      icon: <Radio className="w-5 h-5 text-amber-400" />,
      href: '/hardware',
      description: 'Deterministic star-mesh topologies bridging local Thread 802.15.4 sensors to 15km LoRa agricultural field nodes.',
      connections: ['hardware', 'cloud', 'automation']
    },
    {
      id: 'cloud',
      title: 'Cloud & Telemetry',
      category: 'Streaming Ingress & Fleet Ops',
      icon: <Cloud className="w-5 h-5 text-rose-400" />,
      href: '/developers',
      description: 'Enterprise telemetry streams, over-the-air cryptographic firmware signing, and federated microgrid analytics.',
      connections: ['software', 'iot']
    }
  ];

  const activeNodeData = nodes.find(n => n.id === selectedNode) || nodes[0];

  return (
    <section id="technology-map-section" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="space-y-3 mb-12">
        <div className="text-[11px] font-mono tracking-[0.3em] uppercase text-neutral-500">
          INTERCONNECTED ARCHITECTURE
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-display text-neutral-900 dark:text-white uppercase">
          The Unified Technology Graph.
        </h2>
        <p className="text-base text-neutral-600 dark:text-neutral-400 max-w-2xl font-sans">
          BINZEO is not a collection of isolated products. Every sensor connects to deterministic silicon, every controller runs edge AI, and every project shares one unified runtime.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Interactive Node Matrix Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {nodes.map(node => {
            const isSelected = selectedNode === node.id;
            return (
              <div
                key={node.id}
                id={`tech-node-${node.id}`}
                onClick={() => setSelectedNode(node.id)}
                className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between h-40 ${
                  isSelected
                    ? 'bg-neutral-900 text-white dark:bg-white/15 dark:border-white/30 border-neutral-900 shadow-xl scale-[1.02]'
                    : 'bg-black/5 dark:bg-white/5 text-neutral-600 dark:text-neutral-400 border-black/5 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-white/10 border border-white/10">
                    {node.icon}
                  </div>
                  {isSelected && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-400 text-black font-bold">
                      ACTIVE
                    </span>
                  )}
                </div>

                <div>
                  <h4 className={`text-base font-bold ${isSelected ? 'text-white' : 'text-neutral-900 dark:text-white'}`}>
                    {node.title}
                  </h4>
                  <p className="text-xs text-neutral-400 font-mono mt-0.5">
                    {node.category}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Node Deep Dive Glass Card */}
        <div className="lg:col-span-5">
          <GlassCard className="p-8 space-y-6 bg-neutral-950/90 text-white border-white/15 backdrop-blur-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white/10 border border-white/15">
                  {activeNodeData.icon}
                </div>
                <div>
                  <div className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase">
                    NODE SPECIFICATION
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {activeNodeData.title}
                  </h3>
                </div>
              </div>
            </div>

            <p className="text-sm text-neutral-300 font-sans leading-relaxed">
              {activeNodeData.description}
            </p>

            <div className="space-y-2">
              <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                Direct Bus Connections:
              </div>
              <div className="flex flex-wrap gap-2">
                {activeNodeData.connections.map(conn => (
                  <span 
                    key={conn}
                    className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300 capitalize"
                  >
                    ↔ {conn}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <GlassButton
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => onNavigate(activeNodeData.href)}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Explore {activeNodeData.title}
              </GlassButton>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};
