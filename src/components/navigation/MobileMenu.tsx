import React from 'react';
import { X, Search, ArrowRight } from 'lucide-react';
import { BinzeoLogo } from '../ui/BinzeoLogo';
import { ThemeToggle } from '../ui/ThemeToggle';
import { MEGA_MENU_DATA } from '../../config/navigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
  onOpenSearch: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenSearch
}) => {
  if (!isOpen) return null;

  return (
    <div 
      id="mobile-drawer-overlay"
      className="fixed inset-0 z-50 bg-white/98 dark:bg-black/98 text-black dark:text-white flex flex-col animate-in fade-in duration-300 overflow-y-auto"
    >
      <div className="min-h-full flex flex-col p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-black/[0.06] dark:border-white/[0.08] shrink-0">
          <BinzeoLogo 
            size="sm" 
            showTagline 
            onClick={() => {
              onNavigate('/');
              onClose();
            }}
          />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              id="mobile-menu-close-btn"
              onClick={onClose}
              aria-label="Close Mobile Menu"
              className="p-2 rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-neutral-800 dark:text-neutral-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search Bar in Mobile Drawer */}
        <div className="py-6 shrink-0">
          <button
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-neutral-100 dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08] text-neutral-500 hover:text-black dark:hover:text-white transition-all text-sm font-sans"
          >
            <div className="flex items-center gap-3">
              <Search className="w-4 h-4 text-neutral-400" />
              <span>Search BINZEO universe...</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white dark:bg-neutral-800 border border-black/[0.06] dark:border-white/[0.08]">⌘K</span>
          </button>
        </div>

        {/* Navigation Sections */}
        <div className="flex-1 space-y-8 overflow-y-auto pb-8">
          {Object.entries(MEGA_MENU_DATA).map(([catKey, category]) => (
            <div key={catKey} className="space-y-3">
              <div className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase pb-1 border-b border-black/[0.04] dark:border-white/[0.06] font-semibold">
                {category.title}
              </div>

              <div className="grid grid-cols-1 gap-1.5">
                {category.items.map(item => (
                  <button
                    key={item.href}
                    onClick={() => {
                      onNavigate(item.href);
                      onClose();
                    }}
                    className="flex items-center justify-between p-3 rounded-2xl hover:bg-black/[0.03] dark:hover:bg-white/[0.05] text-left transition-all group cursor-pointer"
                  >
                    <div>
                      <div className="font-semibold text-base text-neutral-900 dark:text-neutral-100">
                        {item.label}
                      </div>
                      {item.description && (
                        <div className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1 mt-0.5">
                          {item.description}
                        </div>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer in Mobile Drawer */}
        <div className="pt-6 border-t border-black/[0.06] dark:border-white/[0.08] shrink-0 flex flex-col gap-4">
          <button
            onClick={() => {
              onNavigate('/developers');
              onClose();
            }}
            className="w-full py-3.5 px-5 rounded-full bg-black dark:bg-white text-white dark:text-black font-semibold text-sm text-center shadow-sm active:scale-98 cursor-pointer"
          >
            BUILD WITH BINZEO →
          </button>
          <div className="text-center text-[10px] text-neutral-400 font-mono tracking-wider uppercase">
            BINZEO UNIFIED ECOSYSTEM © 2026
          </div>
        </div>
      </div>
    </div>
  );
};
