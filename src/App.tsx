import React, { useState, useEffect } from 'react';
import { GlobalNav } from './components/navigation/GlobalNav';
import { Footer } from './components/navigation/Footer';
import { MobileMenu } from './components/navigation/MobileMenu';
import { MegaMenu } from './components/navigation/MegaMenu';
import { CommandPalette } from './components/ui/CommandPalette';
import { BackToTop } from './components/ui/BackToTop';

// Views
import { HomeView } from './views/HomeView';
import { TechnologyView } from './views/TechnologyView';
import { ProductsView } from './views/ProductsView';
import { ProductCompareView } from './views/ProductCompareView';
import { HardwareView } from './views/HardwareView';
import { HardwareDetailView } from './views/HardwareDetailView';
import { SoftwareView } from './views/SoftwareView';
import { SoftwareDetailView } from './views/SoftwareDetailView';
import { AutomationView } from './views/AutomationView';
import { SmartHomeView } from './views/SmartHomeView';
import { AgricultureView } from './views/AgricultureView';
import { AiUniverseView } from './views/AiUniverseView';
import { LabsView } from './views/LabsView';
import { ProjectsView } from './views/ProjectsView';
import { ProjectDetailView } from './views/ProjectDetailView';
import { StoriesView } from './views/StoriesView';
import { StoryDetailView } from './views/StoryDetailView';
import { DevelopersView } from './views/DevelopersView';
import { DocsView } from './views/DocsView';
import { CommunityView } from './views/CommunityView';
import { MemberDetailView } from './views/MemberDetailView';
import { SupportView } from './views/SupportView';
import { CompanyView } from './views/CompanyView';
import { PressView } from './views/PressView';
import { CareersView } from './views/CareersView';
import { SearchView } from './views/SearchView';
import { AdminView } from './views/AdminView';

import { contentRepo } from './repositories/contentRepository';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.hash ? window.location.hash.replace('#', '') : '/';
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Keyboard shortcut for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Sync hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const path = window.location.hash ? window.location.hash.replace('#', '') : '/';
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Global navigation handler
  const handleNavigate = (href: string) => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
    setIsCommandPaletteOpen(false);
    window.location.hash = href;
    setCurrentPath(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route Resolver
  const renderCurrentView = () => {
    // Exact paths
    if (currentPath === '/' || currentPath === '') {
      return <HomeView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/technology') {
      return <TechnologyView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/products') {
      return <ProductsView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/products/compare') {
      return <ProductCompareView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/hardware') {
      return <HardwareView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/software') {
      return <SoftwareView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/automation') {
      return <AutomationView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/smart-home') {
      return <SmartHomeView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/agriculture') {
      return <AgricultureView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/ai') {
      return <AiUniverseView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/labs') {
      return <LabsView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/projects') {
      return <ProjectsView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/stories') {
      return <StoriesView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/developers') {
      return <DevelopersView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/docs') {
      return <DocsView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/community' || currentPath === '/members') {
      return <CommunityView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/support') {
      return <SupportView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/company') {
      return <CompanyView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/press') {
      return <PressView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/careers') {
      return <CareersView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/search') {
      return <SearchView onNavigate={handleNavigate} />;
    }
    if (currentPath === '/admin') {
      return <AdminView onNavigate={handleNavigate} />;
    }

    // Dynamic Hardware Detail: /hardware/[slug]
    if (currentPath.startsWith('/hardware/')) {
      const slug = currentPath.replace('/hardware/', '');
      const hw = contentRepo.getHardwareBySlug(slug);
      if (hw) {
        return <HardwareDetailView hardware={hw} onNavigate={handleNavigate} />;
      }
    }

    // Dynamic Software Detail: /software/[slug]
    if (currentPath.startsWith('/software/')) {
      const slug = currentPath.replace('/software/', '');
      const sw = contentRepo.getSoftwareBySlug(slug);
      if (sw) {
        return <SoftwareDetailView software={sw} onNavigate={handleNavigate} />;
      }
    }

    // Dynamic Project Detail: /projects/[slug]
    if (currentPath.startsWith('/projects/')) {
      const slug = currentPath.replace('/projects/', '');
      const proj = contentRepo.getProjectBySlug(slug);
      if (proj) {
        return <ProjectDetailView project={proj} onNavigate={handleNavigate} />;
      }
    }

    // Dynamic Story Detail: /stories/[slug]
    if (currentPath.startsWith('/stories/')) {
      const slug = currentPath.replace('/stories/', '');
      const art = contentRepo.getArticleBySlug(slug);
      if (art) {
        return <StoryDetailView article={art} onNavigate={handleNavigate} />;
      }
    }

    // Dynamic Member Detail: /member/[username]
    if (currentPath.startsWith('/member/')) {
      const username = currentPath.replace('/member/', '');
      const member = contentRepo.getMemberByUsername(username);
      if (member) {
        return <MemberDetailView member={member} onNavigate={handleNavigate} />;
      }
    }

    // Fallback: HomeView
    return <HomeView onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-[#111111] dark:text-white selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-black font-sans antialiased transition-colors duration-500">
      {/* Global Navigation Header */}
      <GlobalNav
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsCommandPaletteOpen(true)}
        onToggleMegaMenu={() => setIsMegaMenuOpen(prev => !prev)}
        isMegaMenuOpen={isMegaMenuOpen}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* Spatial Desktop Mega Menu */}
      <MegaMenu
        isOpen={isMegaMenuOpen}
        onClose={() => setIsMegaMenuOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Mobile Drawer Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsCommandPaletteOpen(true)}
      />

      {/* Global Command Palette (Cmd + K / Ctrl + K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Main Dynamic View Content */}
      <main className="w-full">
        {renderCurrentView()}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Back To Top Floating Action */}
      <BackToTop />
    </div>
  );
}
