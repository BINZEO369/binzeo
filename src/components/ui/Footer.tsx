import React from 'react';
import { BinzeoLogo } from './BinzeoLogo';
import { FOOTER_LINKS } from '../../config/navigation';
import { SITE_CONFIG } from '../../config/site';
import { Github, Twitter, Linkedin, Youtube, Instagram, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="binzeo-footer" className="relative bg-neutral-950 text-neutral-400 border-t border-white/10 pt-20 pb-12 overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-white/[0.02] blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Section: Brand Statement & Columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 pb-16 border-b border-white/10">
          {/* Brand Col */}
          <div className="col-span-2 space-y-5">
            <BinzeoLogo size="md" showTagline onClick={() => onNavigate('/')} />
            
            <p className="text-sm text-neutral-400 max-w-sm font-sans leading-relaxed">
              A unified global computing ecosystem engineered for software, hardware, edge artificial intelligence, deterministic automation, and sustainable telemetry.
            </p>

            <div className="flex items-center gap-3 pt-2 text-neutral-400">
              <a href={SITE_CONFIG.social.github} target="_blank" rel="noreferrer" aria-label="BINZEO GitHub" className="p-2 rounded-full bg-white/5 hover:bg-white/15 hover:text-white transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href={SITE_CONFIG.social.twitter} target="_blank" rel="noreferrer" aria-label="BINZEO Twitter" className="p-2 rounded-full bg-white/5 hover:bg-white/15 hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href={SITE_CONFIG.social.linkedin} target="_blank" rel="noreferrer" aria-label="BINZEO LinkedIn" className="p-2 rounded-full bg-white/5 hover:bg-white/15 hover:text-white transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={SITE_CONFIG.social.youtube} target="_blank" rel="noreferrer" aria-label="BINZEO YouTube" className="p-2 rounded-full bg-white/5 hover:bg-white/15 hover:text-white transition-all">
                <Youtube className="w-4 h-4" />
              </a>
              <a href={SITE_CONFIG.social.instagram} target="_blank" rel="noreferrer" aria-label="BINZEO Instagram" className="p-2 rounded-full bg-white/5 hover:bg-white/15 hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{SITE_CONFIG.meta.status} • v{SITE_CONFIG.meta.version}</span>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-white font-semibold mb-4">
              PRODUCTS
            </div>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.PRODUCTS.map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => onNavigate(link.href)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-white font-semibold mb-4">
              EXPLORE
            </div>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.EXPLORE.map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => onNavigate(link.href)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-white font-semibold mb-4">
              DEVELOPERS
            </div>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.DEVELOPERS.map(link => (
                <li key={link.label}>
                  {link.href.startsWith('http') ? (
                    <a href={link.href} target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3 text-neutral-500" />
                    </a>
                  ) : (
                    <button
                      onClick={() => onNavigate(link.href)}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-mono tracking-[0.25em] uppercase text-white font-semibold mb-4">
              COMPANY
            </div>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.COMPANY.map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => onNavigate(link.href)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant Monolithic Brand Tagline Scene */}
        <div className="py-16 text-center select-none">
          <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-white/10 uppercase font-display hover:text-white/20 transition-colors duration-700">
            BUILD WITH BINZEO
          </h2>
          <p className="text-xs sm:text-sm font-mono tracking-[0.3em] uppercase text-neutral-500 mt-4">
            Build Software • Build Hardware • Build Intelligence • Build the Future
          </p>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div>
            © {SITE_CONFIG.meta.year} {SITE_CONFIG.name} GLOBAL ECOSYSTEM INC. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => onNavigate('/support')} className="hover:text-white transition-colors cursor-pointer">
              Privacy & Security
            </button>
            <button onClick={() => onNavigate('/docs')} className="hover:text-white transition-colors cursor-pointer">
              API Terms
            </button>
            <button onClick={() => onNavigate('/admin')} className="hover:text-white transition-colors cursor-pointer text-neutral-600">
              Admin Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
