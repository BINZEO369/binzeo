import React, { useState, useEffect } from 'react';
import { Search, Menu, ChevronDown, Grid } from 'lucide-react';
import { BinzeoLogo } from '../ui/BinzeoLogo';
import { ThemeToggle } from '../ui/ThemeToggle';
import { MAIN_NAV } from '../../config/navigation';

interface GlobalNavProps {
  currentPath: string;
  onNavigate: (href: string) => void;
  onOpenSearch: () => void;
  onToggleMegaMenu?: () => void;
  isMegaMenuOpen?: boolean;
  onOpenMobileMenu?: () => void;
  onToggleMobileMenu?: () => void;
}

export const GlobalNav: React.FC<GlobalNavProps> = ({
  currentPath,
  onNavigate,
  onOpenSearch,
  onToggleMegaMenu,
  isMegaMenuOpen = false,
  onOpenMobileMenu,
  onToggleMobileMenu
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileMenuClick = () => {
    if (onOpenMobileMenu) {
      onOpenMobileMenu();
    } else if (onToggleMobileMenu) {
      onToggleMobileMenu();
    }
  };

  return (
    <header 
      id="global-nav-header"
      className="fixed top-0 left-0 right-0 z-40 flex justify-center px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none"
    >
      <div 
        className={`pointer-events-auto w-full max-w-5xl flex items-center justify-between transition-all duration-500 ease-out ${
          isScrolled
            ? 'py-2 px-3.5 sm:px-5 liquid-pill-nav rounded-full scale-[0.98]'
            : 'py-2.5 px-4 sm:px-6 liquid-pill-nav rounded-full'
        }`}
      >
        {/* Left: BINZEO Logo */}
        <div className="flex items-center gap-4">
          <BinzeoLogo 
            size="sm" 
            showTagline={false}
            onClick={() => onNavigate('/')} 
          />

          {/* Quick Ecosystem Dropdown Trigger (Desktop) */}
          {onToggleMegaMenu && (
            <button
              id="mega-menu-trigger-btn"
              onClick={onToggleMegaMenu}
              className={`hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider transition-all duration-300 cursor-pointer ${
                isMegaMenuOpen
                  ? 'bg-black text-white dark:bg-white dark:text-black shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white bg-black/[0.03] dark:bg-white/[0.06] hover:bg-black/[0.06] dark:hover:bg-white/[0.1]'
              }`}
            >
              <Grid className="w-3 h-3 text-neutral-500" />
              <span>ECOSYSTEM</span>
              <ChevronDown className={`w-2.5 h-2.5 transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>

        {/* Center: Main Navigation (Desktop) */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {MAIN_NAV.map(item => {
            const isActive = currentPath === item.href || (item.href !== '/' && currentPath.startsWith(item.href));
            return (
              <button
                key={item.href}
                id={`nav-link-${item.label.toLowerCase()}`}
                onClick={() => onNavigate(item.href)}
                className={`px-3 py-1 rounded-full text-[13px] font-medium tracking-tight transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-black/[0.08] dark:bg-white/[0.12] text-black dark:text-white font-semibold'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Actions (Search, Theme, Menu) */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Search Trigger */}
          <button
            id="global-search-btn"
            onClick={onOpenSearch}
            aria-label="Search BINZEO"
            className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] text-neutral-700 dark:text-neutral-300 transition-all text-xs cursor-pointer border border-black/[0.04] dark:border-white/[0.06]"
          >
            <Search className="w-3.5 h-3.5 text-neutral-400" />
            <span className="hidden sm:inline font-sans text-xs">Search</span>
            <span className="hidden sm:inline text-[10px] font-mono px-1 py-0.2 rounded bg-white dark:bg-neutral-800 text-neutral-400 border border-black/[0.04] dark:border-white/[0.06]">
              ⌘K
            </span>
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Mobile Menu Trigger */}
          <button
            id="mobile-menu-trigger-btn"
            onClick={handleMobileMenuClick}
            aria-label="Open Navigation Menu"
            className="lg:hidden p-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] text-neutral-800 dark:text-neutral-200 cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
