import React, { useEffect, useLayoutEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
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
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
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

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
    try {
      sessionStorage.setItem('sd_preloader_seen', '1');
    } catch {
      // Ignore storage failures
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#101613] text-[#F4F0E6]">
      {showPreloader && <ArchitecturalPreloader onComplete={handlePreloaderComplete} />}

      {/* GPU-Composited Architectural Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-[90] h-[2px] bg-gradient-to-r from-[#173F35] via-[#A77B4F] to-[#E8CFA9]"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#A77B4F] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#101613]"
      >
        Skip to content
      </a>
      <FloatingNavbar />
      <main id="main-content">{children}</main>
      <SiteFooter />

      {/* Floating Scroll-to-Top Architectural Lift Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.9 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="fixed right-5 bottom-5 z-[60] flex h-11 w-11 items-center justify-center border border-[#A77B4F]/60 bg-[#0D231C]/95 text-[#E8CFA9] shadow-[0_14px_30px_rgba(3,10,8,0.5)] backdrop-blur-md transition-colors hover:border-[#FFFFFF] hover:bg-[#173F35] hover:text-[#FFFFFF] active:scale-95"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
