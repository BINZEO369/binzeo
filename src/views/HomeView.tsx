import React from 'react';
import { CinematicHero } from '../components/cinematic/CinematicHero';
import { InteractiveAutomationFlow } from '../components/cinematic/InteractiveAutomationFlow';
import { HardwareHotspotViewer } from '../components/cinematic/HardwareHotspotViewer';
import { SmartHomeSceneController } from '../components/cinematic/SmartHomeSceneController';
import { AgricultureTelemetryMatrix } from '../components/cinematic/AgricultureTelemetryMatrix';
import { TechnologyMap } from '../components/cinematic/TechnologyMap';
import { GlassCard } from '../components/glass/GlassCard';
import { GlassButton } from '../components/glass/GlassButton';
import { GlassBadge } from '../components/glass/GlassBadge';
import { NewsletterForm } from '../components/ui/NewsletterForm';
import { contentRepo } from '../repositories/contentRepository';
import { 
  Cpu, 
  Code2, 
  Brain, 
  RefreshCw, 
  Radio, 
  Zap, 
  FlaskConical, 
  BookOpen, 
  ArrowRight, 
  Terminal,
  Sparkles
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (href: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const hardwareItems = contentRepo.getHardwareProducts();
  const softwareItems = contentRepo.getSoftwareProducts();
  const projects = contentRepo.getProjects();
  const articles = contentRepo.getArticles();
  const labs = contentRepo.getLabsExperiments();
  const members = contentRepo.getMembers();

  const primaryHardware = hardwareItems[0];
  const primarySoftware = softwareItems[0];

  const whatWeBuildCards = [
    { title: 'Software', category: 'OS Studio & IDE', icon: <Code2 className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />, href: '/software', desc: 'Visual node-graph IDE and deterministic C++ / Wasm compiler.' },
    { title: 'Hardware', category: 'Controllers & Silicon', icon: <Cpu className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />, href: '/hardware', desc: 'Dual-core RISC-V compute boards with 3.75kV optical isolation.' },
    { title: 'AI Systems', category: 'TinyML Micro-Inference', icon: <Brain className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />, href: '/ai', desc: 'Sub-20mW neural models running entirely offline on silicon.' },
    { title: 'Automation', category: 'Real-Time State Machine', icon: <RefreshCw className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />, href: '/automation', desc: 'Sub-2 millisecond signal pipelines from sensor to relay actuator.' },
    { title: 'IoT & Mesh', category: 'Matter & LoRaWAN', icon: <Radio className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />, href: '/hardware', desc: 'Resilient local star-mesh reaching up to 15km field ranges.' },
    { title: 'Digital Products', category: 'Connected Ecosystem', icon: <Zap className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />, href: '/products', desc: 'Sculpted liquid glass interfaces and tactile control ribbons.' }
  ];

  return (
    <div id="home-view" className="w-full space-y-28 sm:space-y-40">
      {/* SECTION 01: CINEMATIC HERO */}
      <CinematicHero
        onExploreClick={() => {
          const el = document.getElementById('introduction-section');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        onDiscoverTechClick={() => onNavigate('/developers')}
      />

      {/* SECTION 02: BINZEO INTRODUCTION / MANIFESTO */}
      <section id="introduction-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-16 rounded-[36px] bg-[#f7f7f5] dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08] shadow-[0_10px_40px_rgba(0,0,0,0.02)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-semibold">
                ECOSYSTEM MANIFESTO
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-black dark:text-white uppercase leading-none">
                Physical Computing Reimagined.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-neutral-600 dark:text-neutral-300 font-sans leading-relaxed">
              <p>
                BINZEO is an integrated global technology universe designed to bridge the chasm between physical hardware, real-time automation, and edge artificial intelligence.
              </p>
              <p className="text-sm sm:text-base text-neutral-500 font-normal">
                We believe the next era of technology does not demand captive attention on backlit glass rectangles. It silently anticipates human comfort, conserves vital water resources, and powers autonomous microgrids with unshakeable physical reliability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: WHAT WE BUILD - ASYMMETRIC EDITORIAL GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-semibold">
              FOUNDATIONAL ARCHITECTURE
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-black dark:text-white uppercase">
              What We Build.
            </h2>
          </div>
          <p className="text-sm text-neutral-500 font-sans max-w-sm">
            Six interconnected pillars powering modern smart living, telemetry, and edge compute.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whatWeBuildCards.map(card => (
            <GlassCard
              key={card.title}
              onClick={() => onNavigate(card.href)}
              className="group flex flex-col justify-between h-72 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
                  <div className="p-3 rounded-2xl bg-black/[0.04] dark:bg-white/[0.08] text-neutral-800 dark:text-neutral-200">
                    {card.icon}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 group-hover:text-black dark:group-hover:text-white transition-colors">
                    {card.category}
                  </span>
                </div>

                <div className="mt-5 space-y-2">
                  <h3 className="text-xl font-bold text-black dark:text-white group-hover:translate-x-0.5 transition-transform">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-sans leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-semibold text-black dark:text-white group-hover:translate-x-1 transition-transform font-mono pt-4 border-t border-black/[0.04] dark:border-white/[0.06]">
                <span>Explore {card.title}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* SECTION 04: FEATURED TECHNOLOGY */}
      <TechnologyMap onNavigate={onNavigate} />

      {/* SECTION 05: SOFTWARE UNIVERSE - STRATEGIC CINEMATIC INTERLUDE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-8 sm:p-16 rounded-[36px] bg-black text-white border border-white/[0.1] overflow-hidden relative shadow-2xl">
          <div className="lg:col-span-6 space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] text-xs font-mono text-neutral-300 border border-white/[0.12]">
              <Code2 className="w-3.5 h-3.5" />
              <span>{primarySoftware.status}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase leading-tight">
              {primarySoftware.name}
            </h2>

            <p className="text-neutral-400 text-sm sm:text-base font-sans leading-relaxed">
              {primarySoftware.description}
            </p>

            <div className="space-y-2 text-xs font-mono">
              <div className="text-neutral-400 uppercase tracking-widest">Runtime Architecture:</div>
              <div className="flex flex-wrap gap-2">
                {primarySoftware.techStack.map(stack => (
                  <span key={stack} className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-neutral-300">
                    {stack}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <GlassButton
                variant="primary"
                size="md"
                onClick={() => onNavigate(`/software/${primarySoftware.slug}`)}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Launch Studio Details
              </GlassButton>
              <GlassButton
                variant="dark"
                size="md"
                onClick={() => onNavigate('/docs')}
                icon={<Terminal className="w-4 h-4" />}
              >
                Read CLI Quickstart
              </GlassButton>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-white/[0.12] bg-neutral-950 p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] text-xs font-mono text-neutral-400">
              <span>automation_rule.ts</span>
              <span>WebAssembly Target</span>
            </div>
            <pre className="mt-4 text-xs font-mono text-emerald-400 overflow-x-auto leading-relaxed p-2">
              <code>{primarySoftware.codeSnippet}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* SECTION 06: HARDWARE & HOTSPOT VIEWER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-semibold">
              PRECISION SILICON &amp; CHASSIS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-black dark:text-white uppercase">
              Engineered for Connection.
            </h2>
          </div>
          <GlassButton
            variant="glass"
            size="sm"
            onClick={() => onNavigate('/hardware')}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            All Hardware ({hardwareItems.length})
          </GlassButton>
        </div>

        {primaryHardware && (
          <HardwareHotspotViewer hardware={primaryHardware} />
        )}
      </section>

      {/* SECTION 07 & 08: AI & AUTOMATION FLOW */}
      <InteractiveAutomationFlow />

      {/* SECTION 09: SMART HOME */}
      <SmartHomeSceneController />

      {/* SECTION 10: AGRICULTURE */}
      <AgricultureTelemetryMatrix />

      {/* SECTION 11: BINZEO LABS - STRATEGIC DARK INTERLUDE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-16 rounded-[36px] bg-black text-white border border-white/[0.1] shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono tracking-widest uppercase text-neutral-400 mb-2">
                <FlaskConical className="w-3.5 h-3.5" />
                <span>EXPERIMENTAL RESEARCH</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight uppercase">
                BINZEO Labs.
              </h2>
            </div>
            <GlassButton
              variant="dark"
              size="sm"
              onClick={() => onNavigate('/labs')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Explore Research Papers
            </GlassButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {labs.map(lab => (
              <div
                key={lab.id}
                onClick={() => onNavigate('/labs')}
                className="p-6 rounded-3xl bg-white/[0.04] border border-white/[0.08] hover:border-white/20 transition-all duration-300 space-y-4 cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-neutral-400">{lab.code}</span>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/[0.08] text-neutral-300">
                    {lab.status}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold group-hover:text-white transition-colors">
                    {lab.title}
                  </h3>
                  <p className="text-xs text-neutral-400 font-sans line-clamp-3 leading-relaxed">
                    {lab.summary}
                  </p>
                </div>

                <div className="pt-2 text-[11px] font-mono text-neutral-400 border-t border-white/[0.06]">
                  Lead: {lab.leadResearcher}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: PROJECTS (CASE STUDIES) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-semibold">
              DEPLOYED CASE STUDIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-black dark:text-white uppercase">
              Proven Deployments.
            </h2>
          </div>
          <GlassButton
            variant="glass"
            size="sm"
            onClick={() => onNavigate('/projects')}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            All Projects ({projects.length})
          </GlassButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map(proj => (
            <GlassCard
              key={proj.id}
              onClick={() => onNavigate(`/projects/${proj.slug}`)}
              className="group overflow-hidden p-0 h-[460px] flex flex-col justify-end relative cursor-pointer"
            >
              <img
                src={proj.heroImage}
                alt={proj.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

              <div className="relative z-10 p-8 space-y-3 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-white/20 backdrop-blur-md">
                    {proj.codename}
                  </span>
                  <span className="text-xs font-mono text-neutral-300">{proj.completionDate}</span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl sm:text-3xl font-extrabold uppercase font-display group-hover:translate-x-0.5 transition-transform">
                    {proj.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 line-clamp-2">
                    {proj.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/20 text-xs font-mono">
                  {proj.metrics.slice(0, 2).map((m, idx) => (
                    <div key={idx}>
                      <div className="text-neutral-400 text-[10px] uppercase">{m.label}</div>
                      <div className="text-white font-bold text-sm">{m.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* SECTION 13: STORIES / EDITORIAL MAGAZINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-semibold">
              DISPATCH &amp; ENGINEERING JOURNALS
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-black dark:text-white uppercase">
              Stories.
            </h2>
          </div>
          <GlassButton
            variant="glass"
            size="sm"
            onClick={() => onNavigate('/stories')}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Explore Magazine ({articles.length})
          </GlassButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((art, idx) => (
            <GlassCard
              key={art.id}
              onClick={() => onNavigate(`/stories/${art.slug}`)}
              className={`group flex flex-col justify-between cursor-pointer ${idx === 0 ? 'md:col-span-2' : ''}`}
            >
              <div className="space-y-4">
                <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden">
                  <img
                    src={art.coverImage}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/80 text-[10px] font-mono text-white backdrop-blur-md">
                    {art.category}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-mono text-neutral-400 mb-1">{art.publishedAt} • {art.readingTime}</div>
                  <h3 className="text-lg sm:text-xl font-bold text-black dark:text-white group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                    {art.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1 font-sans line-clamp-2">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between text-xs text-neutral-400 font-mono">
                <span>By {art.author.name}</span>
                <span className="font-semibold text-black dark:text-white flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Read Journal →
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* SECTION 14: DEVELOPERS & SDKs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-16 rounded-[36px] bg-[#f7f7f5] dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-semibold">
              DEVELOPER ECOSYSTEM &amp; SDKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-black dark:text-white uppercase">
              Build with BINZEO.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-sans leading-relaxed">
              Open source drivers, TypeScript SDKs, C++ deterministic microkernels, and the BINZEO CLI toolchain. Start hacking on physical silicon in under 5 minutes.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <GlassButton
              variant="primary"
              size="lg"
              onClick={() => onNavigate('/developers')}
              icon={<Terminal className="w-4 h-4" />}
            >
              Developer Platform
            </GlassButton>
            <GlassButton
              variant="glass"
              size="lg"
              onClick={() => onNavigate('/docs')}
              icon={<BookOpen className="w-4 h-4" />}
            >
              Documentation
            </GlassButton>
          </div>
        </div>
      </section>

      {/* SECTION 15: COMMUNITY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-semibold">
              GLOBAL BUILDER NETWORK
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-black dark:text-white uppercase">
              Community.
            </h2>
          </div>
          <GlassButton
            variant="glass"
            size="sm"
            onClick={() => onNavigate('/members')}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            All Members ({members.length})
          </GlassButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {members.map(member => (
            <GlassCard
              key={member.id}
              onClick={() => onNavigate(`/member/${member.username}`)}
              className="cursor-pointer group flex items-start gap-4"
            >
              <img
                src={member.avatar}
                alt={member.name}
                className="w-12 h-12 rounded-full object-cover border border-black/[0.08] dark:border-white/[0.1] shrink-0"
              />
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm sm:text-base text-black dark:text-white truncate">
                    {member.name}
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-black/[0.04] dark:bg-white/[0.08] text-neutral-500">
                    {member.role}
                  </span>
                </div>
                <p className="text-xs text-neutral-500 font-sans line-clamp-2">
                  {member.bio}
                </p>
                <div className="text-[10px] text-neutral-400 font-mono pt-1">
                  {member.projectsCount} projects • {member.contributions} contributions
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* SECTION 16: NEWSLETTER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-16 rounded-[36px] bg-[#f7f7f5] dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08]">
          <NewsletterForm variant="full" />
        </div>
      </section>

      {/* SECTION 17: FINAL CINEMATIC STATEMENT */}
      <section className="py-24 text-center select-none max-w-4xl mx-auto px-4 space-y-6">
        <span className="text-xs font-mono tracking-widest uppercase text-neutral-400 font-semibold">
          THE PHILOSOPHY
        </span>
        <h2 className="clamp-section font-black tracking-tight text-black dark:text-white uppercase">
          BUILD WITH BINZEO.
        </h2>
        <p className="text-base sm:text-lg text-neutral-500 dark:text-neutral-400 font-sans max-w-lg mx-auto">
          Software. Hardware. Intelligence. Automation. Connected experiences. Build what comes next.
        </p>

        <div className="pt-4 flex justify-center">
          <GlassButton
            variant="primary"
            size="lg"
            onClick={() => onNavigate('/products')}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Explore the Ecosystem
          </GlassButton>
        </div>
      </section>
    </div>
  );
};
