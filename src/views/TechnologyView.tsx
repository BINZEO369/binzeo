import React, { useState } from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { GlassButton } from '../components/glass/GlassButton';
import { 
  Brain, 
  Code2, 
  Cpu, 
  Radio, 
  RefreshCw, 
  ShieldCheck, 
  ArrowRight,
  Layers,
  ArrowUpRight,
  Binary,
  Workflow,
  Sparkles
} from 'lucide-react';

interface TechnologyViewProps {
  onNavigate: (href: string) => void;
}

export const TechnologyView: React.FC<TechnologyViewProps> = ({ onNavigate }) => {
  const [activeLayer, setActiveLayer] = useState<string>('all');

  const domains = [
    {
      id: 'ai',
      layerNumber: '01',
      title: 'Artificial Intelligence',
      tagline: 'The intelligence layer running on deterministic edge silicon.',
      icon: <Brain className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />,
      description: 'Quantized INT8 neural networks operating on less than 256KB SRAM, performing real-time environmental reasoning, anomaly forecasting, and spatial occupancy modeling without cloud round-trips.',
      metrics: ['< 20 mW Sub-Watt Inference', '100% On-Device Privacy', 'Sub-3ms Local Evaluation'],
      href: '/ai'
    },
    {
      id: 'software',
      layerNumber: '02',
      title: 'Software & OS Studio',
      tagline: 'Visual node graphs, WebAssembly compiler pipelines, and live telemetry.',
      icon: <Code2 className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />,
      description: 'A unified developer IDE bridging visual logic graph authoring with bare-metal C++ bytecode generation for microcontrollers and high-frequency controllers.',
      metrics: ['Rust & Wasm Compiler', 'Deterministic Event Loops', 'Multi-Platform Desktop & CLI'],
      href: '/software'
    },
    {
      id: 'hardware',
      layerNumber: '03',
      title: 'Hardware & Silicon',
      tagline: 'Dual-core RISC-V compute boards with 3.75kV optical galvanic isolation.',
      icon: <Cpu className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />,
      description: 'Solid-state zero-crossing relays rated for 100,000+ inductive cycles, high-frequency CAN bus transceivers, and laboratory-grade optical and chemical air probes.',
      metrics: ['-40°C to +85°C Industrial', 'DIN-Rail Modular Chassis', '0.0 dB Silent Switching'],
      href: '/hardware'
    },
    {
      id: 'iot',
      layerNumber: '04',
      title: 'IoT & Star-Mesh',
      tagline: 'Ultra-resilient local Thread / Matter and 15km LoRaWAN networks.',
      icon: <Radio className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />,
      description: 'Deterministic star-mesh wireless topologies enabling thousands of sensor nodes to synchronize time-stamped telemetry packets across smart buildings and agricultural fields.',
      metrics: ['15km Line of Sight', '4-Year Battery Lifetimes', 'Thread / Matter 1.3 Certified'],
      href: '/hardware'
    },
    {
      id: 'automation',
      layerNumber: '05',
      title: 'Real-Time Automation',
      tagline: 'Deterministic four-stage signal pipelines executing in under 2ms.',
      icon: <RefreshCw className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />,
      description: 'Unified state machine executing Input Transduction, DSP Noise Filtering, Neural Reasoning, and Solid-State Actuation in continuous 10kHz hardware loops.',
      metrics: ['45,000 evts/sec Capacity', '< 100 μs Failover Window', 'Local P2P State Synchronization'],
      href: '/automation'
    },
    {
      id: 'cybersecurity',
      layerNumber: '06',
      title: 'Hardware Attestation & Security',
      tagline: 'Tamper-resistant cryptographic co-processors on every PCB.',
      icon: <ShieldCheck className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />,
      description: 'Hardware root-of-trust authenticates firmware updates over-the-air and signs all telemetry frames before transmission across mesh networks.',
      metrics: ['ECDSA P-256 Hardware Signing', 'Encrypted Flash Storage', 'Zero Trust Device Identity'],
      href: '/docs'
    }
  ];

  const architecturalPillars = [
    {
      title: 'Deterministic Execution',
      desc: 'Guaranteed latency guarantees with zero runtime garbage collection for mission-critical environmental loops.'
    },
    {
      title: 'Decentralized Intelligence',
      desc: 'Nodes calculate inference locally, preserving continuous uptime and complete data sovereignty during network dropouts.'
    },
    {
      title: 'Universal Hardware Interop',
      desc: 'Native support for standard protocols including Matter, CANopen, Modbus RTU, BACnet, and custom SPI/I2C buses.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-20">
      <Breadcrumbs items={[{ label: 'Technology Universe' }]} onNavigate={onNavigate} />

      {/* Hero Header */}
      <div className="space-y-6 max-w-4xl">
        <SectionHeading
          number="01"
          category="Technology Universe"
          title="The Computing Foundation"
          description="Technology that connects the physical and digital world. An integrated computing stack spanning custom silicon, micro-operating systems, deterministic node graphs, and on-device neural inference."
        />

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <GlassButton
            variant="primary"
            size="md"
            onClick={() => onNavigate('/docs')}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Read Architecture Whitepaper
          </GlassButton>
          <GlassButton
            variant="glass"
            size="md"
            onClick={() => onNavigate('/developers')}
            icon={<ArrowUpRight className="w-4 h-4" />}
          >
            Developer Specifications
          </GlassButton>
        </div>
      </div>

      {/* Architectural Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {architecturalPillars.map((pillar, idx) => (
          <div 
            key={idx} 
            className="p-6 sm:p-8 rounded-[24px] bg-[#f8f8f7] dark:bg-[#121212] border border-black/[0.04] dark:border-white/[0.05] space-y-3"
          >
            <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
              0{idx + 1} / PRINCIPLE
            </span>
            <h3 className="text-lg font-normal text-black dark:text-white tracking-tight">
              {pillar.title}
            </h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              {pillar.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Layer Domains Grid */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-black/[0.05] dark:border-white/[0.06]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
              EXPLORE LAYERS
            </span>
            <h2 className="text-2xl sm:text-3xl font-normal text-black dark:text-white tracking-tight mt-1">
              Architectural Domain Stack
            </h2>
          </div>
          <span className="text-xs font-mono text-neutral-400">
            6 SUBSYSTEMS DEPLOYED
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {domains.map((dom) => (
            <MinimalCard
              key={dom.id}
              onClick={() => onNavigate(dom.href)}
              className="flex flex-col justify-between group cursor-pointer h-full min-h-[380px]"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-black/[0.04] dark:border-white/[0.05]">
                  <div className="w-10 h-10 rounded-full bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.04] dark:border-white/[0.06] flex items-center justify-center">
                    {dom.icon}
                  </div>
                  <span className="text-[11px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500">
                    LAYER {dom.layerNumber}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-2xl font-normal text-black dark:text-white group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors tracking-tight">
                    {dom.title}
                  </h3>
                  <p className="text-xs font-tech text-neutral-500 dark:text-neutral-400">
                    {dom.tagline}
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed line-clamp-3">
                    {dom.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-black/[0.04] dark:border-white/[0.05] mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {dom.metrics.map((m) => (
                    <span 
                      key={m} 
                      className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-black/[0.02] dark:bg-white/[0.04] text-neutral-600 dark:text-neutral-400 border border-black/[0.04] dark:border-white/[0.06]"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-500 transition-colors pt-1">
                  <span>Enter Subsystem</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </MinimalCard>
          ))}
        </div>
      </div>
    </div>
  );
};
