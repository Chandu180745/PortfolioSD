import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { SITE_CONFIG, isMainWebsiteConfigured } from '@/config/site';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import type { ArchitecturalImageKey } from '@/types';

const OVERLAY_PREVIEWS: Record<
  string,
  { imageKey: ArchitecturalImageKey; tag: string; summary: string }
> = {
  '/': {
    imageKey: 'heroVilla',
    tag: 'Overview & Divisions',
    summary: 'Primary property management & secondary real estate consultancy overview.',
  },
  '/about': {
    imageKey: 'landPlots',
    tag: 'Promise & Methodology',
    summary: 'Governance principles, maintenance approvals, lifecycle & sample reports.',
  },
  '/property-management': {
    imageKey: 'residentialApartments',
    tag: 'Primary Practice',
    summary: '15 oversight modules, NRI remote coordination, coverage stages & proposed tiers.',
  },
  '/real-estate-consultancy': {
    imageKey: 'commercialTower',
    tag: 'Secondary Advisory',
    summary: 'Buying, selling, leasing assistance & Hyderabad transaction guidance.',
  },
  '/locations': {
    imageKey: 'hyderabadSkyline',
    tag: 'Metropolitan Corridors',
    summary: 'Interactive Hyderabad ORR corridor schematic & 20 covered localities.',
  },
  '/contact': {
    imageKey: 'interiorLiving',
    tag: 'Direct Desk',
    summary: 'Compose your structured enquiry brief for management or consultancy.',
  },
};

export const FloatingNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredRoute, setHoveredRoute] = useState<string>('/');
  const progressRef = useRef<HTMLDivElement>(null);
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
      if (progressRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setHoveredRoute(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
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

  const activeOverlayRoute = OVERLAY_PREVIEWS[hoveredRoute] ? hoveredRoute : location.pathname;
  const activeOverlayMeta = OVERLAY_PREVIEWS[activeOverlayRoute] ?? OVERLAY_PREVIEWS['/'];
  const previewKey = activeOverlayMeta.imageKey;
  const previewImage = ARCHITECTURAL_IMAGES[previewKey];
  const mainSiteReady = isMainWebsiteConfigured();

  return (
    <>
      <header
        className={cn(
          'fixed top-0 right-0 left-0 z-50 transition-all duration-300 ease-out',
          scrolled
            ? 'px-3 pt-2 sm:px-5 lg:px-6'
            : 'px-3 pt-3 sm:px-6 sm:pt-4 lg:px-6 2xl:px-8'
        )}
      >
        <div className="mx-auto w-full max-w-[96rem]">
          <nav
            aria-label="Primary Navigation"
            className={cn(
              'relative flex w-full items-center justify-between gap-2 border text-[#FFFFFF] backdrop-blur-md transition-all duration-300 sm:gap-3',
              scrolled
                ? 'border-[#FFFFFF]/20 bg-[#101613]/95 px-3 py-2 sm:px-4 2xl:px-5'
                : 'border-[#FFFFFF]/15 bg-[#0E2821]/95 px-3.5 py-2.5 sm:px-4 sm:py-3 2xl:px-5'
            )}
          >
            {/* Flat Architectural Brand Mark */}
            <Link
              to="/"
              className="shrink-0 py-0.5 transition-opacity duration-150 hover:opacity-90"
              aria-label="SD Consulting Home"
            >
              <BrandLogo variant="wordmark" tone="light" size="sm" />
            </Link>

            {/* Flat Inline Navigation Links */}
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

            {/* Right Flat Action Cluster */}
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
                  className="hidden items-center gap-1.5 border border-[#A77B4F] bg-[#A77B4F] px-3 py-2 text-[0.6875rem] font-semibold tracking-[0.08em] whitespace-nowrap text-[#101613] uppercase transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0E2821] md:inline-flex 2xl:px-4 2xl:py-2.5 2xl:text-xs 2xl:tracking-[0.12em]"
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
                  className="hidden items-center gap-1.5 border border-[#A77B4F] bg-[#A77B4F] px-3 py-2 text-[0.6875rem] font-semibold tracking-[0.08em] whitespace-nowrap text-[#101613] uppercase transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0E2821] md:inline-flex 2xl:px-4 2xl:py-2.5 2xl:text-xs 2xl:tracking-[0.12em]"
                >
                  <span>Manage Your Property</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
              )}

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open full navigation menu'}
                aria-expanded={menuOpen}
                className="inline-flex shrink-0 items-center gap-1.5 border border-[#173F35] bg-[#173F35] px-3 py-2 text-[0.6875rem] font-semibold tracking-[0.1em] whitespace-nowrap text-[#FFFFFF] uppercase transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35] 2xl:px-4 2xl:py-2.5 2xl:text-xs"
              >
                <Menu className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline xl:hidden 2xl:inline">Menu</span>
              </button>
            </div>

            {/* Flat Scroll Progress Bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] overflow-hidden bg-[#FFFFFF]/10"
            >
              <div
                ref={progressRef}
                style={{ transform: 'scaleX(0)', transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#A77B4F]"
              />
            </div>
          </nav>
        </div>
      </header>

      {/* Redesigned Architectural Curtain Dropdown Menu with Sliding White Hover Plate */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.75 }}
            animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
            exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.75 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Full Site Navigation"
            className="fixed inset-0 z-[70] flex flex-col text-[#FFFFFF]"
            style={{
              background:
                'radial-gradient(circle at 86% 14%, rgba(167, 123, 79, 0.14) 0%, transparent 42%), radial-gradient(circle at 18% 82%, rgba(23, 63, 53, 0.55) 0%, transparent 48%), linear-gradient(165deg, #091813 0%, #0E261F 55%, #0A1B16 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(244, 240, 230, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 240, 230, 0.035) 1px, transparent 1px)',
                backgroundSize: '84px 84px',
              }}
            />

            {/* Sleek Flat Top Header Bar */}
            <div className="relative z-10 mx-auto w-full max-w-[96rem] px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8">
              <div className="flex items-center justify-between border border-[#FFFFFF]/18 bg-[#0B1E18]/90 px-4 py-3 backdrop-blur-md sm:px-6">
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center transition-opacity hover:opacity-90"
                >
                  <BrandLogo variant="wordmark" tone="light" size="sm" />
                </Link>

                <span className="hidden items-center gap-2.5 font-mono-tech text-[0.6875rem] font-medium tracking-[0.22em] text-[#D9B68C] uppercase md:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A77B4F]" />
                  <span>{SITE_CONFIG.tagline}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center gap-2 border border-[#173F35] bg-[#173F35] px-4 py-2 font-mono-tech text-[0.6875rem] font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35]"
                >
                  <span>Close</span>
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Editorial Index + Live Architectural Preview */}
            <div className="relative z-10 mx-auto grid min-h-0 w-full max-w-[96rem] flex-1 grid-cols-1 gap-8 overflow-y-auto px-4 py-6 sm:px-6 lg:grid-cols-12 lg:items-stretch lg:gap-10 lg:px-8 lg:py-8">
              {/* Left 7 Columns: Clean Hairline Index with Sliding White Plate */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div className="divide-y divide-[#FFFFFF]/12 border-y border-[#FFFFFF]/18">
                  {SITE_CONFIG.navLinks.map((item, idx) => {
                    const isCurrentRoute = location.pathname === item.to;
                    const isFocused = activeOverlayRoute === item.to;
                    const meta = OVERLAY_PREVIEWS[item.to] ?? OVERLAY_PREVIEWS['/'];

                    return (
                      <motion.div
                        key={item.to}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.035 * idx,
                          duration: 0.38,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Link
                          to={item.to}
                          onMouseEnter={() => setHoveredRoute(item.to)}
                          onFocus={() => setHoveredRoute(item.to)}
                          onClick={() => setMenuOpen(false)}
                          className={cn(
                            'group relative flex items-center justify-between gap-4 overflow-hidden px-4 py-4 transition-colors duration-200 sm:px-6 sm:py-5',
                            isFocused ? 'text-[#0E2821]' : 'text-[#FFFFFF]'
                          )}
                        >
                          {isFocused && (
                            <motion.span
                              layoutId="overlay-route-active"
                              transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                              className="absolute inset-0 bg-[#FFFFFF]"
                            />
                          )}

                          <div className="relative z-10 flex min-w-0 items-baseline gap-4 sm:gap-6">
                            <span
                              className={cn(
                                'shrink-0 font-mono-tech text-xs font-semibold transition-colors',
                                isFocused ? 'text-[#A77B4F]' : 'text-[#D9B68C]'
                              )}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-3">
                                <span className="font-display text-2xl leading-none font-medium tracking-tight sm:text-3xl lg:text-4xl">
                                  {item.label}
                                </span>
                                {isCurrentRoute && (
                                  <span
                                    className={cn(
                                      'px-2 py-0.5 font-mono-tech text-[0.625rem] font-semibold tracking-[0.16em] uppercase transition-colors',
                                      isFocused
                                        ? 'bg-[#173F35] text-[#FFFFFF]'
                                        : 'border border-[#A77B4F]/50 bg-[#173F35]/80 text-[#E8CFA9]'
                                    )}
                                  >
                                    Active
                                  </span>
                                )}
                              </div>
                              <p
                                className={cn(
                                  'mt-1.5 truncate text-xs sm:text-sm',
                                  isFocused ? 'text-[#173F35]' : 'text-[#C2D6CD]'
                                )}
                              >
                                {meta.summary}
                              </p>
                            </div>
                          </div>

                          <ArrowUpRight
                            className={cn(
                              'relative z-10 h-5 w-5 shrink-0 transition-transform duration-200',
                              isFocused
                                ? 'translate-x-0.5 -translate-y-0.5 text-[#0E2821]'
                                : 'text-[#C2D6CD]/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                            )}
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="mt-6 lg:hidden">
                  <Link
                    to="/contact?tab=property-management"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 border border-[#FFFFFF] bg-[#FFFFFF] px-5 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
                  >
                    <span>Manage Your Property</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Right 5 Columns: Live Architectural Showcase Plate */}
              <div className="hidden flex-col justify-between gap-5 lg:col-span-5 lg:flex">
                <div className="flex flex-1 flex-col justify-between border border-[#A77B4F]/35 bg-[#0C201A] p-4">
                  <div className="relative min-h-[280px] flex-1 overflow-hidden bg-[#081511]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={previewKey}
                        src={previewImage.src}
                        alt={previewImage.alt}
                        initial={{ opacity: 0.3, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.3 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081511]/95 via-[#081511]/25 to-transparent" />
                    <div className="absolute right-4 bottom-4 left-4 border border-[#FFFFFF]/15 bg-[#0E2821]/90 p-5 backdrop-blur-md">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[0.6875rem] tracking-[0.2em] text-[#D9B68C] uppercase">
                          {activeOverlayMeta.tag}
                        </span>
                        <span className="font-mono-tech text-[0.6875rem] text-[#C2D6CD] uppercase">
                          SD Consulting
                        </span>
                      </div>
                      <p className="mt-1.5 font-display text-2xl text-[#FFFFFF]">
                        {previewImage.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#EBF2EE]">
                        {activeOverlayMeta.summary}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-[#FFFFFF]/15 bg-[#0C201A] p-4">
                      <p className="font-mono-tech text-[0.6875rem] font-medium tracking-[0.16em] text-[#D9B68C] uppercase">
                        Base of Operations
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-[#FFFFFF] sm:text-sm">
                        {SITE_CONFIG.location}
                      </p>
                    </div>
                    <div className="border border-[#173F35] bg-[#173F35] p-4">
                      <p className="font-mono-tech text-[0.6875rem] font-medium tracking-[0.16em] text-[#E8CFA9] uppercase">
                        Official Enquiries
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-1.5 block break-all text-xs font-medium text-[#FFFFFF] underline decoration-[#A77B4F]/60 underline-offset-4 hover:text-[#E8CFA9] sm:text-sm"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  {mainSiteReady ? (
                    <a
                      href={SITE_CONFIG.mainWebsiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full items-center justify-between border border-[#FFFFFF] bg-[#FFFFFF] px-6 py-4 text-xs font-semibold tracking-[0.2em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
                    >
                      <span>Manage Your Property</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      to="/contact?tab=property-management"
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full items-center justify-between border border-[#FFFFFF] bg-[#FFFFFF] px-6 py-4 text-xs font-semibold tracking-[0.2em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
                    >
                      <span>Manage Your Property</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
