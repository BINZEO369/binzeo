import React, { useState } from 'react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MinimalCard } from '../components/ui/MinimalCard';
import { GlassButton } from '../components/glass/GlassButton';
import { GlassTabs } from '../components/glass/GlassTabs';
import { contentRepo } from '../repositories/contentRepository';
import { Plus } from 'lucide-react';

interface AdminViewProps {
  onNavigate: (href: string) => void;
}

export const AdminView: React.FC<AdminViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('Overview');
  const hardware = contentRepo.getHardwareProducts();
  const software = contentRepo.getSoftwareProducts();
  const articles = contentRepo.getArticles();
  const projects = contentRepo.getProjects();

  const tabs = [
    { id: 'Overview', label: 'Telemetry & Ops' },
    { id: 'Hardware', label: `Hardware (${hardware.length})` },
    { id: 'Software', label: `Software (${software.length})` },
    { id: 'Stories', label: `Articles (${articles.length})` },
    { id: 'Projects', label: `Projects (${projects.length})` }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 space-y-12">
      <Breadcrumbs items={[{ label: 'Admin Command Center' }]} onNavigate={onNavigate} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <SectionHeading
          number="18"
          category="Command Center"
          title="CMS & Telemetry Admin"
          description="Workspace management, real-time node cluster statuses, and catalog entity controls."
        />

        <GlassButton
          variant="primary"
          size="sm"
          icon={<Plus className="w-4 h-4" />}
        >
          New Entity Entry
        </GlassButton>
      </div>

      <div className="flex justify-start">
        <GlassTabs
          tabs={tabs}
          activeTab={activeTab}
          onChange={setActiveTab}
        />
      </div>

      {activeTab === 'Overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <MinimalCard className="space-y-1">
              <div className="text-xs font-mono text-neutral-400 uppercase">Hardware Devices</div>
              <div className="text-3xl font-tech text-black dark:text-white mt-1">{hardware.length} Active</div>
            </MinimalCard>
            <MinimalCard className="space-y-1">
              <div className="text-xs font-mono text-neutral-400 uppercase">Software Packages</div>
              <div className="text-3xl font-tech text-black dark:text-white mt-1">{software.length} Packages</div>
            </MinimalCard>
            <MinimalCard className="space-y-1">
              <div className="text-xs font-mono text-neutral-400 uppercase">Published Articles</div>
              <div className="text-3xl font-tech text-black dark:text-white mt-1">{articles.length} Journals</div>
            </MinimalCard>
            <MinimalCard className="space-y-1">
              <div className="text-xs font-mono text-neutral-400 uppercase">Nodes Online</div>
              <div className="text-3xl font-tech text-black dark:text-white mt-1">1,248 Nodes</div>
            </MinimalCard>
          </div>

          <div className="p-6 sm:p-8 rounded-[28px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] space-y-4 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
            <h3 className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              System Telemetry Status
            </h3>
            <div className="space-y-2 text-xs font-mono text-neutral-600 dark:text-neutral-400">
              <div className="flex justify-between py-2 border-b border-black/[0.04] dark:border-white/[0.05]">
                <span>Thread / Matter Border Router Gateway</span>
                <span className="text-black dark:text-white font-medium">ONLINE (100% HEALTH)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-black/[0.04] dark:border-white/[0.05]">
                <span>AG-800 LoRa Ingress Stream</span>
                <span className="text-black dark:text-white font-medium">ONLINE (42.8 kbps)</span>
              </div>
              <div className="flex justify-between py-2 border-b border-black/[0.04] dark:border-white/[0.05]">
                <span>TinyML Model Over-The-Air Compiler Worker</span>
                <span className="text-black dark:text-white font-medium">READY (Wasm target)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Hardware' && (
        <div className="space-y-3">
          {hardware.map(item => (
            <div key={item.id} className="p-4 sm:p-5 rounded-[20px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] flex items-center justify-between shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
              <div>
                <div className="font-normal text-sm text-black dark:text-white">{item.name}</div>
                <div className="text-xs text-neutral-400 font-mono mt-0.5">{item.category} • {item.priceEstimate}</div>
              </div>
              <div className="flex items-center gap-2">
                <GlassButton variant="glass" size="sm" onClick={() => onNavigate(`/hardware/${item.slug}`)}>
                  View
                </GlassButton>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Software' && (
        <div className="space-y-3">
          {software.map(item => (
            <div key={item.id} className="p-4 sm:p-5 rounded-[20px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] flex items-center justify-between shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
              <div>
                <div className="font-normal text-sm text-black dark:text-white">{item.name}</div>
                <div className="text-xs text-neutral-400 font-mono mt-0.5">{item.category} • {item.status}</div>
              </div>
              <div className="flex items-center gap-2">
                <GlassButton variant="glass" size="sm" onClick={() => onNavigate(`/software/${item.slug}`)}>
                  View
                </GlassButton>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Stories' && (
        <div className="space-y-3">
          {articles.map(item => (
            <div key={item.id} className="p-4 sm:p-5 rounded-[20px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] flex items-center justify-between shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
              <div>
                <div className="font-normal text-sm text-black dark:text-white">{item.title}</div>
                <div className="text-xs text-neutral-400 font-mono mt-0.5">{item.publishedAt} • By {item.author.name}</div>
              </div>
              <div className="flex items-center gap-2">
                <GlassButton variant="glass" size="sm" onClick={() => onNavigate(`/stories/${item.slug}`)}>
                  View
                </GlassButton>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Projects' && (
        <div className="space-y-3">
          {projects.map(item => (
            <div key={item.id} className="p-4 sm:p-5 rounded-[20px] bg-white dark:bg-[#121212] border border-black/[0.05] dark:border-white/[0.06] flex items-center justify-between shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
              <div>
                <div className="font-normal text-sm text-black dark:text-white">{item.title}</div>
                <div className="text-xs text-neutral-400 font-mono mt-0.5">{item.codename} • {item.completionDate}</div>
              </div>
              <div className="flex items-center gap-2">
                <GlassButton variant="glass" size="sm" onClick={() => onNavigate(`/projects/${item.slug}`)}>
                  View
                </GlassButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
