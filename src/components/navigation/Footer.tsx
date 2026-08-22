import React from 'react';
import { BinzeoLogo } from '../ui/BinzeoLogo';
import { NewsletterForm } from '../ui/NewsletterForm';

interface FooterProps {
  onNavigate: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const footerColumns = [
    {
      title: 'Ecosystem',
      links: [
        { label: 'Technology Layer', href: '/technology' },
        { label: 'Products Universe', href: '/products' },
        { label: 'Hardware Silicon', href: '/hardware' },
        { label: 'Software & Studio', href: '/software' },
        { label: 'Automation Engine', href: '/automation' }
      ]
    },
    {
      title: 'Domains',
      links: [
        { label: 'Smart Home Living', href: '/smart-home' },
        { label: 'Agriculture Telemetry', href: '/agriculture' },
        { label: 'Edge AI Systems', href: '/ai' },
        { label: 'BINZEO Labs Research', href: '/labs' },
        { label: 'Case Study Projects', href: '/projects' }
      ]
    },
    {
      title: 'Developers',
      links: [
        { label: 'Developer Platform', href: '/developers' },
        { label: 'Documentation Guides', href: '/docs' },
        { label: 'C++ RTOS Kernel', href: '/docs' },
        { label: 'TinyML ONNX Runtime', href: '/ai' },
        { label: 'Specification Matrix', href: '/products/compare' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About BINZEO', href: '/company' },
        { label: 'Stories & Journals', href: '/stories' },
        { label: 'Builder Community', href: '/community' },
        { label: 'Careers & Roles', href: '/careers' },
        { label: 'Press Room', href: '/press' }
      ]
    },
    {
      title: 'Support',
      links: [
        { label: 'Diagnostic Center', href: '/support' },
        { label: 'System Telemetry', href: '/admin' },
        { label: 'Hardware Attestation', href: '/docs' },
        { label: 'FAQ Database', href: '/support' }
      ]
    }
  ];

  return (
    <footer className="w-full border-t border-black/[0.06] dark:border-white/[0.08] bg-[#f7f7f5] dark:bg-[#080808] text-neutral-600 dark:text-neutral-400 font-sans transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
        {/* Top Section: Logo & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-12 border-b border-black/[0.06] dark:border-white/[0.08]">
          <div className="lg:col-span-5 space-y-4">
            <div className="cursor-pointer" onClick={() => onNavigate('/')}>
              <BinzeoLogo size="lg" />
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 font-sans max-w-sm leading-relaxed">
              An integrated global technology universe uniting bare-metal silicon hardware, deterministic automation, and edge artificial intelligence.
            </p>
            <div className="flex items-center gap-2 pt-2 text-xs font-mono text-neutral-500 dark:text-neutral-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Telemetry Gateway Operating at 100% Determinism</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
              <NewsletterForm variant="compact" />
            </div>
          </div>
        </div>

        {/* 5-Column Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {footerColumns.map(col => (
            <div key={col.title} className="space-y-4">
              <h4 className="text-[11px] font-mono tracking-wider uppercase text-black dark:text-white font-semibold">
                {col.title}
              </h4>
              <ul className="space-y-2.5 text-xs font-mono">
                {col.links.map(link => (
                  <li key={link.label}>
                    <button
                      onClick={() => onNavigate(link.href)}
                      className="text-neutral-500 hover:text-black dark:hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Certifications Bar */}
        <div className="pt-8 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-400">
          <div>
            © {new Date().getFullYear()} BINZEO Technologies Inc. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <button onClick={() => onNavigate('/admin')} className="hover:text-black dark:hover:text-white transition-colors cursor-pointer">
              Admin Console
            </button>
            <button onClick={() => onNavigate('/support')} className="hover:text-black dark:hover:text-white transition-colors cursor-pointer">
              Security Attestation
            </button>
            <button onClick={() => onNavigate('/docs')} className="hover:text-black dark:hover:text-white transition-colors cursor-pointer">
              Privacy &amp; Local Data
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
