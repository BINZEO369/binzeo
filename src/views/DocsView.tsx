import React, { useState } from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { 
  BookOpen, 
  Terminal, 
  Search, 
  Copy, 
  Check, 
  ChevronRight, 
  ThumbsUp, 
  ThumbsDown 
} from 'lucide-react';

interface DocsViewProps {
  onNavigate: (href: string) => void;
}

export const DocsView: React.FC<DocsViewProps> = ({ onNavigate }) => {
  const [activeSectionId, setActiveSectionId] = useState('quickstart');
  const [selectedVersion, setSelectedVersion] = useState('v3.4.0 (Latest)');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState<boolean | null>(null);

  const navTree = [
    {
      group: 'Getting Started',
      items: [
        { id: 'quickstart', title: '5-Minute Quickstart' },
        { id: 'architecture', title: 'Deterministic Runtime Architecture' },
        { id: 'hardware-setup', title: 'Connecting DIN-Rail Silicon' }
      ]
    },
    {
      group: 'Software & SDKs',
      items: [
        { id: 'binzeo-core', title: '@binzeo/core Node.js SDK' },
        { id: 'rtos-c', title: 'Bare-Metal C++20 Microkernel' },
        { id: 'tinyml-onnx', title: 'TinyML ONNX INT8 Quantization' }
      ]
    },
    {
      group: 'Protocols & Mesh',
      items: [
        { id: 'thread-matter', title: 'Thread & Matter 1.3 Topology' },
        { id: 'lora-telemetry', title: '15km LoRa Agricultural Gateway' }
      ]
    }
  ];

  const docArticles: Record<string, { title: string; subtitle: string; content: string; code?: string }> = {
    quickstart: {
      title: '5-Minute Quickstart',
      subtitle: 'Bootstrap your first deterministic hardware automation rule.',
      content: `The BINZEO toolchain allows developers to write deterministic automation logic using TypeScript or C++, compile it into a zero-allocation WebAssembly binary, and flash it over-the-air to any BINZEO controller.\n\n### Step 1: Install the BINZEO CLI\nRun the official npx scaffolding utility to initialize a new project workspace.`,
      code: `$ npx create-binzeo-project smart-room\n$ cd smart-room\n$ npm run dev -- --target=esp32s3`
    },
    architecture: {
      title: 'Deterministic Runtime Architecture',
      subtitle: 'How BINZEO executes sub-2ms state machines with zero memory allocations.',
      content: `Unlike traditional asynchronous event loops that suffer from garbage collection pauses and nondeterministic network latency, the BINZEO core engine utilizes a strict 4-stage pipeline:\n\n1. Analog & Digital Sampling (10kHz): Hardware interrupts buffer raw signals into ring buffers.\n2. Digital Signal Processing (DSP): Finite Impulse Response (FIR) low-pass filters eliminate electrical contact bounce.\n3. Neural Micro-Inference: INT8 quantized weights evaluate spatial and acoustic conditions on silicon.\n4. Zero-Crossing Solid State Actuation: Relays fire synchronously at AC zero-volts crossings to prevent electrical arcing.`,
      code: `// Deterministic State Machine in C++20\n#include <binzeo/rtos.hpp>\n\nvoid evaluate_cycle(const SensorBus& bus, RelayActuator& ssr) {\n  if (bus.radar.occupancy_confidence > 0.85f && bus.lux.ambient < 120.0f) {\n    ssr.engage_circadian_curve(bus.solar.zenith_angle);\n  }\n}`
    },
    'hardware-setup': {
      title: 'Connecting DIN-Rail Silicon',
      subtitle: 'Wiring 3.75kV optically isolated solid state relays to high-voltage mains.',
      content: `Always disconnect main distribution breakers before installing BINZEO Core Controller CX-1 boards onto standard 35mm EN 50022 DIN rails. Connect the 24V DC auxiliary power supply to terminals P1 (+) and P2 (-).`,
      code: `Terminal 1: AC Line Input (100-240V ~50/60Hz)\nTerminal 2: Neutral\nTerminal 3-10: Isolated Solid State Switched Outputs (16A Continuous)`
    },
    'binzeo-core': {
      title: '@binzeo/core Node.js SDK',
      subtitle: 'Building automation pipelines with modern TypeScript.',
      content: `Install @binzeo/core in any Node.js 18+ or Bun runtime to communicate with local BINZEO controllers over encrypted Thread or WebSocket channels.`,
      code: `import { BinzeoMesh, RuleBuilder } from '@binzeo/core';\n\nconst mesh = new BinzeoMesh({ localPasskey: process.env.BINZEO_KEY });\nawait mesh.connect();\n\nmesh.onTelemetry('node-living-room', (telemetry) => {\n  console.log('Sub-2ms Telemetry frame:', telemetry);\n});`
    }
  };

  const currentDoc = docArticles[activeSectionId] || docArticles.quickstart;

  const handleCopy = () => {
    if (currentDoc.code) {
      navigator.clipboard.writeText(currentDoc.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-12">
      <Breadcrumbs items={[{ label: 'Documentation' }]} onNavigate={onNavigate} />

      {/* Top Controls Bar: Version, Search */}
      <div className="p-4 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-3">
          <BookOpen className="w-4 h-4 text-black dark:text-white" />
          <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono">
            BINZEO DOCS
          </span>
          <select
            value={selectedVersion}
            onChange={(e) => setSelectedVersion(e.target.value)}
            className="px-2.5 py-1 rounded-full bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.04] dark:border-white/[0.06] text-xs font-mono text-neutral-800 dark:text-neutral-200 outline-none cursor-pointer"
          >
            <option value="v3.4.0 (Latest)">v3.4.0 (Latest)</option>
            <option value="v3.2.0 (LTS)">v3.2.0 (LTS)</option>
            <option value="v2.8.0 (Legacy)">v2.8.0 (Legacy)</option>
          </select>
        </div>

        <div className="relative flex-1 max-w-xs">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search API reference..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-full bg-black/[0.02] dark:bg-white/[0.04] border border-black/[0.04] dark:border-white/[0.06] text-xs font-mono text-black dark:text-white placeholder:text-neutral-400 outline-none focus:border-black/20 dark:focus:border-white/20"
          />
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar Navigation Tree */}
        <aside className="lg:col-span-4 space-y-6">
          {navTree.map(section => (
            <div key={section.group} className="space-y-2">
              <div className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase px-3">
                {section.group}
              </div>
              <div className="space-y-1">
                {section.items.map(item => {
                  const isActive = activeSectionId === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSectionId(item.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-[16px] text-xs font-mono transition-all flex items-center justify-between cursor-pointer ${
                        isActive
                          ? 'bg-black text-white dark:bg-white dark:text-black font-medium'
                          : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:bg-black/[0.03] dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      <span>{item.title}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </aside>

        {/* Right Main Documentation Reader Panel */}
        <main className="lg:col-span-8 space-y-8">
          <div className="p-8 sm:p-12 rounded-[32px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <div className="space-y-2 pb-6 border-b border-black/[0.04] dark:border-white/[0.05]">
              <div className="text-[10px] font-mono uppercase text-neutral-400 tracking-widest">
                OFFICIAL REFERENCE
              </div>
              <h1 className="clamp-section font-normal tracking-tight text-black dark:text-white uppercase leading-none">
                {currentDoc.title}
              </h1>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans">
                {currentDoc.subtitle}
              </p>
            </div>

            {/* Text Body */}
            <div className="space-y-4 text-sm sm:text-base font-sans text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {currentDoc.content.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Code Block if available */}
            {currentDoc.code && (
              <div className="p-4 sm:p-6 rounded-[20px] bg-neutral-950 text-white border border-white/10 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-neutral-400 pb-2 border-b border-white/10">
                  <span>Terminal / Source</span>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="text-xs font-mono text-neutral-200 overflow-x-auto leading-relaxed">
                  <code>{currentDoc.code}</code>
                </pre>
              </div>
            )}

            {/* Feedback Widget */}
            <div className="pt-6 border-t border-black/[0.04] dark:border-white/[0.05] flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>Was this documentation page helpful?</span>
              {feedbackSent !== null ? (
                <span className="text-black dark:text-white font-medium">Thank you for your feedback</span>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setFeedbackSent(true)}
                    className="p-2 rounded-full bg-black/[0.03] dark:bg-white/[0.05] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-neutral-600 dark:text-neutral-300 cursor-pointer transition-colors"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setFeedbackSent(false)}
                    className="p-2 rounded-full bg-black/[0.03] dark:bg-white/[0.05] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-neutral-600 dark:text-neutral-300 cursor-pointer transition-colors"
                  >
                    <ThumbsDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
