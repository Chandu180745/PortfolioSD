import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail, Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { SITE_CONFIG, isMainWebsiteConfigured } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';

export const FloatingNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const location = useLocation();

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled((prev) => {
        const next = y > 36;
        return prev === next ? prev : next;
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const mainSiteReady = isMainWebsiteConfigured();

  return (
    <>
      <header
        className={cn(
          'fixed top-0 right-0 left-0 z-50 transition-all duration-300 ease-out',
          scrolled ? 'px-3 pt-2 sm:px-5 lg:px-6' : 'px-3 pt-3 sm:px-6 sm:pt-4 lg:px-6 2xl:px-8'
        )}
      >
        <div className="mx-auto w-full max-w-[96rem]">
          <nav
            aria-label="Primary Navigation"
            className={cn(
              'relative flex w-full items-center justify-between gap-2 border text-[#FFFFFF] backdrop-blur-md transition-all duration-300 sm:gap-3',
              scrolled
                ? 'border-[#FFFFFF]/22 bg-[#0D1A15]/95 px-3 py-2 shadow-[0_14px_30px_rgba(3,10,8,0.45)] sm:px-4 2xl:px-5'
                : 'border-[#FFFFFF]/18 bg-[#0E2821]/92 px-3.5 py-2.5 shadow-[0_12px_28px_rgba(3,10,8,0.32)] sm:px-4 sm:py-3 2xl:px-5'
            )}
          >
            {/* Brand Logo */}
            <Link
              to="/"
              className="shrink-0 py-0.5 transition-opacity duration-150 hover:opacity-90"
              aria-label="SD Consulting Home"
            >
              <BrandLogo variant="wordmark" tone="light" size="sm" />
            </Link>

            {/* Desktop Inline Navigation Links */}
            <div className="hidden min-w-0 items-center justify-center gap-0.5 xl:flex 2xl:gap-1.5">
              {SITE_CONFIG.headerLinks.map((item) => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={cn(
                      'px-2 py-2 text-[0.6875rem] tracking-[0.04em] whitespace-nowrap uppercase transition-colors duration-150 2xl:px-3.5 2xl:text-xs 2xl:tracking-[0.1em]',
                      active
                        ? 'bg-[#173F35] font-semibold text-[#FFFFFF]'
                        : 'font-medium text-[#C2D6CD] hover:bg-[#FFFFFF]/10 hover:text-[#FFFFFF]'
                    )}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Right Action Cluster (Zero Bronze Outlines) */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
              {mainSiteReady ? (
                <a
                  href={SITE_CONFIG.mainWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('main_website_click', {
                      label: 'Manage Your Property',
                      location: 'navbar',
                    })
                  }
                  className="hidden items-center gap-1.5 border border-[#FFFFFF]/30 bg-[#A77B4F] px-3 py-2 text-[0.6875rem] font-semibold tracking-[0.08em] whitespace-nowrap text-[#101613] uppercase transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0E2821] md:inline-flex 2xl:px-4 2xl:py-2.5 2xl:text-xs 2xl:tracking-[0.12em]"
                >
                  <span>Manage Your Property</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              ) : (
                <Link
                  to="/contact?tab=property-management&source=navbar-manage"
                  onClick={() =>
                    trackEvent('main_website_click', {
                      label: 'Manage Your Property',
                      location: 'navbar',
                      fallbackToEnquiry: true,
                    })
                  }
                  className="hidden items-center gap-1.5 border border-[#FFFFFF]/30 bg-[#A77B4F] px-3 py-2 text-[0.6875rem] font-semibold tracking-[0.08em] whitespace-nowrap text-[#101613] uppercase transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0E2821] md:inline-flex 2xl:px-4 2xl:py-2.5 2xl:text-xs 2xl:tracking-[0.12em]"
                >
                  <span>Manage Your Property</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
              )}

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                className="inline-flex shrink-0 items-center gap-2 border border-[#FFFFFF]/30 bg-[#173F35] px-3.5 py-2 text-[0.6875rem] font-semibold tracking-[0.12em] whitespace-nowrap text-[#FFFFFF] uppercase transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35] 2xl:px-4 2xl:py-2.5 2xl:text-xs"
              >
                <Menu className="h-4 w-4 shrink-0" />
                <span>Menu</span>
              </motion.button>
            </div>
          </nav>
        </div>
      </header>

      {/* =========================================================
          MINIMALISTIC POP-UP NAVIGATION DIALOG (Both Versions — Zero Scroll)
         ========================================================= */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Site Navigation Pop-Up"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setMenuOpen(false);
              }
            }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#040D0A]/80 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: 'spring', stiffness: 340, damping: 30 }}
              className="w-full max-w-md overflow-hidden border border-[#FFFFFF]/25 bg-[#091813] text-[#FFFFFF] shadow-[0_28px_80px_rgba(0,0,0,0.8)] sm:max-w-lg"
            >
              {/* Pop-Up Top Bar */}
              <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 bg-[#0D231C] px-4 py-3 sm:px-5">
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="transition-opacity hover:opacity-90"
                >
                  <BrandLogo variant="wordmark" tone="light" size="sm" />
                </Link>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center gap-1.5 border border-[#FFFFFF]/25 bg-[#173F35] px-3 py-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0E2821]"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Compact Route List (Fits Effortlessly Without Scrolling) */}
              <nav aria-label="Menu Destinations" className="divide-y divide-[#FFFFFF]/10">
                {SITE_CONFIG.navLinks.map((item) => {
                  const isCurrentRoute = location.pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        'group flex items-center justify-between gap-3 px-4 py-3 transition-colors sm:px-5 sm:py-3.5',
                        isCurrentRoute
                          ? 'bg-[#FFFFFF] text-[#0E2821]'
                          : 'bg-[#091813] text-[#FFFFFF] hover:bg-[#122D25]'
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-display text-lg font-medium sm:text-xl">
                          {item.label}
                        </span>
                        {isCurrentRoute && (
                          <span className="bg-[#173F35] px-2 py-0.5 font-mono-tech text-[9px] font-semibold tracking-wider text-[#FFFFFF] uppercase">
                            Active
                          </span>
                        )}
                      </div>
                      <ArrowRight
                        className={cn(
                          'h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5',
                          isCurrentRoute ? 'text-[#0E2821]' : 'text-[#FFFFFF]/70'
                        )}
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* Compact Footer Bar inside Pop-Up */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#FFFFFF]/12 bg-[#0D231C] px-4 py-3 text-xs sm:px-5">
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-1.5 text-[11px] text-[#EBF2EE] hover:text-[#FFFFFF]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#FFFFFF]" />
                    <span className="truncate">{SITE_CONFIG.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy Email"
                    className="inline-flex items-center gap-1 border border-[#FFFFFF]/25 px-2 py-0.5 font-mono-tech text-[9px] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#0E2821]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-2.5 w-2.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-2.5 w-2.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-1 border border-[#FFFFFF] bg-[#FFFFFF] px-3 py-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
