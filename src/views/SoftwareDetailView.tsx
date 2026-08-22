import React, { useState } from 'react';
import { SoftwareProduct } from '../types';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { GlassButton } from '../components/glass/GlassButton';
import { 
  Code2, 
  Terminal, 
  Copy, 
  Check, 
  BookOpen, 
  CheckCircle2, 
  ArrowRight,
  ArrowUpRight
} from 'lucide-react';

interface SoftwareDetailViewProps {
  software: SoftwareProduct;
  onNavigate: (href: string) => void;
}

export const SoftwareDetailView: React.FC<SoftwareDetailViewProps> = ({
  software,
  onNavigate
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(software.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-16">
      <Breadcrumbs
        items={[
          { label: 'Software', href: '/software' },
          { label: software.name }
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-black/[0.03] dark:bg-white/[0.05] text-neutral-600 dark:text-neutral-300 border border-black/[0.04] dark:border-white/[0.06]">
              {software.category}
            </span>
            <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-black">
              {software.status}
            </span>
          </div>

          <h1 className="clamp-section font-normal tracking-tight text-black dark:text-white uppercase leading-none">
            {software.name}
          </h1>

          <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-300 font-sans font-normal leading-relaxed">
            {software.tagline}
          </p>

          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-2xl">
            {software.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {software.techStack.map(stack => (
              <span key={stack} className="text-xs font-mono px-3 py-1 rounded-full bg-black/[0.02] dark:bg-white/[0.04] border border-black/[0.04] dark:border-white/[0.06] text-neutral-700 dark:text-neutral-300">
                {stack}
              </span>
            ))}
          </div>
        </div>

        {/* Quick Launch & Downloads Panel */}
        <div className="lg:col-span-4 p-6 sm:p-8 rounded-[28px] bg-[#f8f8f7] dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-6">
          <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest">
            AVAILABLE PACKAGES ({software.downloads.length})
          </div>

          <div className="space-y-3">
            {software.downloads.map((dl, idx) => (
              <div key={idx} className="p-3.5 rounded-[18px] bg-white dark:bg-neutral-800 border border-black/[0.04] dark:border-white/[0.05] flex items-center justify-between text-xs font-mono">
                <div>
                  <div className="font-medium text-black dark:text-white">{dl.platform}</div>
                  <div className="text-[10px] text-neutral-400 font-mono mt-0.5">{dl.command || `Version ${dl.version}`}</div>
                </div>
                <GlassButton variant="primary" size="sm">
                  Install
                </GlassButton>
              </div>
            ))}
          </div>

          <GlassButton
            variant="glass"
            size="md"
            className="w-full"
            onClick={() => onNavigate('/docs')}
            icon={<BookOpen className="w-4 h-4" />}
          >
            Explore Developer Docs
          </GlassButton>
        </div>
      </div>

      {/* Code Snippet & Interactive Architecture Preview */}
      <div className="p-6 sm:p-8 rounded-[28px] bg-neutral-950 text-white border border-white/10 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-white" />
            <span className="text-xs font-mono text-neutral-400">Deterministic Logic Definition</span>
          </div>

          <button
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Code'}</span>
          </button>
        </div>

        <pre className="p-4 rounded-[16px] bg-black/60 border border-white/5 text-xs sm:text-sm font-mono text-neutral-200 overflow-x-auto leading-relaxed">
          <code>{software.codeSnippet}</code>
        </pre>
      </div>

      {/* Key Architectural Features */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-2 border-b border-black/[0.04] dark:border-white/[0.05]">
          <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 dark:text-neutral-500">
            01 / ARCHITECTURE
          </span>
          <span className="text-xs font-mono text-neutral-400">KEY SUBSYSTEMS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {software.keyFeatures.map((feat, idx) => (
            <div key={idx} className="p-6 sm:p-8 rounded-[24px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 uppercase font-medium">
                <CheckCircle2 className="w-4 h-4 text-black dark:text-white" />
                <span>0{idx + 1}. SUBSYSTEM</span>
              </div>
              <h3 className="text-lg font-normal text-black dark:text-white tracking-tight">
                {feat.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Changelog & Releases */}
      <div className="p-8 sm:p-10 rounded-[28px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-black/[0.04] dark:border-white/[0.05]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
              02 / RELEASES
            </span>
            <h3 className="text-xl font-normal text-black dark:text-white mt-1">
              Release History &amp; Changelog
            </h3>
          </div>
        </div>

        <div className="space-y-4">
          {software.changelog.map(c => (
            <div key={c.version} className="p-4 sm:p-5 rounded-[20px] bg-[#f8f8f7] dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.05] space-y-2 text-xs font-mono">
              <div className="flex items-center justify-between font-normal text-black dark:text-white">
                <span className="font-tech text-sm">{c.version}</span>
                <span className="text-neutral-400 text-[11px]">{c.date}</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-neutral-600 dark:text-neutral-400">
                {c.notes.map((n, i) => (
                  <li key={i}>{n}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
