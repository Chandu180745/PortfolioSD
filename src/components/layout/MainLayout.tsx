import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FloatingNavbar } from '@/components/navigation/FloatingNavbar';
import { SiteFooter } from '@/components/footer/SiteFooter';
import { ArchitecturalPreloader } from '@/components/animations/ArchitecturalPreloader';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { pathname, hash } = useLocation();
  const [showPreloader, setShowPreloader] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem('sd_preloader_seen');
    } catch {
      return false;
    }
  });

  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace('#', '');
    const timeout = setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => clearTimeout(timeout);
  }, [pathname, hash]);

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
    try {
      sessionStorage.setItem('sd_preloader_seen', '1');
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <div className="min-h-screen bg-[#101613] text-[#F4F0E6]">
      {showPreloader && <ArchitecturalPreloader onComplete={handlePreloaderComplete} />}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#A77B4F] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#101613]"
      >
        Skip to content
      </a>
      <FloatingNavbar />
      <main id="main-content">{children}</main>
      <SiteFooter />
    </div>
  );
};
