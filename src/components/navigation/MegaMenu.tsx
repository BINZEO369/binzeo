import React from 'react';
import { ArrowUpRight, Sparkles, Cpu, Layers, BookOpen, Users, Compass, Code2 } from 'lucide-react';
import { MEGA_MENU_DATA } from '../../config/navigation';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  isOpen,
  onClose,
  onNavigate
}) => {
  if (!isOpen) return null;

  const getCategoryIcon = (key: string) => {
    switch (key) {
      case 'EXPLORE': return <Compass className="w-3.5 h-3.5 text-neutral-400" />;
      case 'BUILD': return <Cpu className="w-3.5 h-3.5 text-neutral-400" />;
      case 'LEARN': return <BookOpen className="w-3.5 h-3.5 text-neutral-400" />;
      case 'COMMUNITY': return <Users className="w-3.5 h-3.5 text-neutral-400" />;
      default: return <Layers className="w-3.5 h-3.5 text-neutral-400" />;
    }
  };

  return (
    <div 
      id="mega-menu-overlay"
      className="fixed inset-0 z-50 bg-black/30 dark:bg-black/70 backdrop-blur-md animate-in fade-in duration-300 flex justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div 
        id="mega-menu-content"
        onClick={e => e.stopPropagation()}
        className="w-full max-w-6xl mt-16 sm:mt-20 p-8 sm:p-12 rounded-[32px] bg-white/95 dark:bg-neutral-900/95 text-black dark:text-white border border-black/[0.08] dark:border-white/[0.1] shadow-2xl backdrop-blur-3xl overflow-y-auto max-h-[85vh] transition-all"
      >
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-black/[0.06] dark:border-white/[0.08]">
          <div className="space-y-1">
            <span className="text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-semibold">
              ECOSYSTEM SPATIAL DIRECTORY
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight font-sans">
              Explore the BINZEO Universe
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-xs font-mono px-3 py-1 rounded-full bg-black/[0.05] dark:bg-white/[0.1] text-neutral-500 hover:text-black dark:hover:text-white cursor-pointer"
          >
            ESC
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {Object.entries(MEGA_MENU_DATA).map(([catKey, category]) => (
            <div key={catKey} className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-black/[0.06] dark:border-white/[0.08]">
                {getCategoryIcon(catKey)}
                <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-neutral-500 font-semibold">
                  {category.title}
                </span>
              </div>

              <div className="space-y-1">
                {category.items.map(item => (
                  <div
                    key={item.href}
                    id={`mega-item-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => {
                      onNavigate(item.href);
                      onClose();
                    }}
                    className="group p-2.5 -mx-2.5 rounded-2xl hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-all duration-200 cursor-pointer flex flex-col justify-center"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-black dark:group-hover:text-white group-hover:translate-x-0.5 transition-all">
                        {item.label}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform opacity-0 group-hover:opacity-100" />
                    </div>
                    {item.description && (
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1 mt-0.5 font-sans">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner inside Mega Menu */}
        <div className="mt-12 pt-6 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-mono">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>UNIFIED SYSTEM ARCHITECTURE • V3.4 LIQUID RELEASE</span>
          </div>
          <button
            onClick={() => {
              onNavigate('/developers');
              onClose();
            }}
            className="text-black dark:text-white font-medium hover:underline flex items-center gap-1.5 cursor-pointer"
          >
            Developer Platform & Specification Matrix →
          </button>
        </div>
      </div>
    </div>
  );
};
