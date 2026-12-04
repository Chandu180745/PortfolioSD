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
    summary: '15 oversight modules, NRI remote coordination, workflows & proposed tiers.',
  },
  '/real-estate-consultancy': {
    imageKey: 'commercialTower',
    tag: 'Secondary Advisory',
    summary: 'Buying, selling, leasing assistance & Hyderabad transaction guidance.',
  },
  '/property-categories': {
    imageKey: 'industrialWarehouse',
    tag: 'Asset Typologies',
    summary: 'Residential, commercial, industrial & land property scope directory.',
  },
  '/locations': {
    imageKey: 'hyderabadSkyline',
    tag: 'Metropolitan Corridors',
    summary: 'Interactive Hyderabad ORR corridor schematic & 20 covered localities.',
  },
  '/contact': {
    imageKey: 'interiorLiving',
    tag: 'Direct Desk',
    summary: 'Profile journey switchboard & progressive multi-path enquiry studio.',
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
          'fixed top-0 right-0 left-0 z-50 transition-all duration-500 ease-out',
          scrolled ? 'px-3 pt-2.5 sm:px-6' : 'px-4 pt-4 sm:px-8 sm:pt-5'
        )}
      >
        <nav
          aria-label="Primary Navigation"
          className={cn(
            'skeuo-nav-bar relative mx-auto flex max-w-[90rem] 2xl:max-w-[100rem] items-center justify-between gap-2 overflow-hidden rounded-[6px] text-[#FFFFFF] transition-all duration-500 sm:gap-3 lg:gap-4',
            scrolled ? 'px-3 py-2 sm:px-5' : 'px-3.5 py-2.5 sm:px-5 sm:py-3'
          )}
        >
          {/* Skeuomorphic Corner Brass Rivet Accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 left-1.5 hidden h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#d9b284] to-[#5e4225] opacity-75 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_1px_1px_rgba(0,0,0,0.8)] sm:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 right-1.5 hidden h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#d9b284] to-[#5e4225] opacity-75 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_1px_1px_rgba(0,0,0,0.8)] sm:block"
          />

          {/* Tactile Physical Brand Crest Plaque */}
          <Link
            to="/"
            className="skeuo-key shrink-0 rounded-[4px] px-2.5 py-1.5 transition-all duration-150"
            aria-label="SD Consulting Home"
          >
            <BrandLogo variant="wordmark" tone="light" size="sm" />
          </Link>

          {/* Recessed Machined Link Well + Illuminated Tactile Keys */}
          <div className="skeuo-well hidden items-center gap-1 rounded-[5px] p-1 xl:flex 2xl:gap-1.5">
            {SITE_CONFIG.headerLinks.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    'group relative rounded-[3px] px-2.5 py-2 text-[10px] tracking-[0.1em] whitespace-nowrap uppercase transition-colors duration-150 2xl:px-3.5 2xl:text-[11px] 2xl:tracking-[0.14em]',
                    active
                      ? 'skeuo-key-active font-bold text-[#FFFFFF]'
                      : 'font-medium text-[#C2D6CD]/85 hover:bg-white/[0.04] hover:text-[#FFFFFF]'
                  )}
                >
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Tactile Action Cluster */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {mainSiteReady ? (
              <motion.a
                whileTap={{ y: 1 }}
                href={SITE_CONFIG.mainWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('main_website_click', {
                    label: 'Manage Your Property',
                    location: 'navbar',
                  })
                }
                className="skeuo-cta hidden items-center gap-1.5 rounded-[4px] px-3 py-2 text-[10px] font-bold tracking-[0.14em] whitespace-nowrap uppercase transition-all md:inline-flex xl:px-3.5 2xl:px-4 2xl:py-2.5 2xl:tracking-[0.16em]"
              >
                <span>Manage Your Property</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            ) : (
              <motion.div whileTap={{ y: 1 }} className="hidden md:block">
                <Link
                  to="/contact?tab=property-management&source=navbar-manage"
                  onClick={() =>
                    trackEvent('main_website_click', {
                      label: 'Manage Your Property',
                      location: 'navbar',
                      fallbackToEnquiry: true,
                    })
                  }
                  className="skeuo-cta inline-flex items-center gap-1.5 rounded-[4px] px-3 py-2 text-[10px] font-bold tracking-[0.14em] whitespace-nowrap uppercase transition-all xl:px-3.5 2xl:px-4 2xl:py-2.5 2xl:tracking-[0.16em]"
                >
                  <span>Manage Your Property</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            )}

            <motion.button
              whileTap={{ y: 1 }}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open full navigation menu"
              aria-expanded={menuOpen}
              className="skeuo-key inline-flex items-center gap-2 rounded-[4px] px-3.5 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase transition-all hover:text-[#F4F0E6] xl:py-2.5"
            >
              <Menu className="h-4 w-4" />
              <span className="hidden sm:inline xl:hidden 2xl:inline">Menu</span>
            </motion.button>
          </div>

          {/* Recessed Physical Scroll Progress Gauge Channel */}
          <div
            aria-hidden="true"
            className="skeuo-gauge-track pointer-events-none absolute right-0 bottom-0 left-0 h-[3px]"
          >
            <div
              ref={progressRef}
              style={{ transform: 'scaleX(0)', transformOrigin: '0% 50%' }}
              className="skeuo-gauge-bar h-full w-full"
            />
          </div>
        </nav>
      </header>

      {/* Fullscreen Animated Dark Evergreen Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.7 }}
            animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
            exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.7 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Full Site Navigation"
            className="fixed inset-0 z-[70] flex flex-col text-[#FFFFFF]"
            style={{
              background:
                'radial-gradient(circle at 84% 16%, rgba(23, 63, 53, 0.56) 0%, transparent 45%), linear-gradient(165deg, #0a1410 0%, #0e2821 55%, #101613 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
                backgroundSize: '84px 84px',
              }}
            />

            {/* Overlay Header */}
            <div className="relative z-10 mx-auto w-full max-w-[90rem] 2xl:max-w-[100rem] px-4 pt-4 sm:px-6 sm:pt-5 lg:px-8">
              <div className="flex items-stretch justify-between border border-[#FFFFFF]/20 bg-[#0E2821]">
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center bg-[#FFFFFF] px-4 py-3 text-[#0E2821]"
                >
                  <BrandLogo variant="wordmark" tone="dark" size="sm" />
                </Link>

                <span className="hidden items-center px-4 font-mono-tech text-[10px] font-medium tracking-[0.22em] text-[#C2D6CD] uppercase md:flex">
                  {SITE_CONFIG.tagline}
                </span>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center gap-2 border-l border-[#FFFFFF]/20 bg-[#101613] px-5 py-3 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#173F35]"
                >
                  <span>Close</span>
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Overlay Body */}
            <div className="relative z-10 mx-auto grid min-h-0 w-full max-w-[90rem] 2xl:max-w-[100rem] flex-1 grid-cols-1 gap-6 overflow-y-auto px-4 py-6 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-8">
              {/* Left 7 Columns */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div className="border border-[#FFFFFF]/15 bg-[#101613]/85 p-3 sm:p-4">
                  <div className="grid grid-cols-1 gap-2">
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
                            delay: 0.04 + 0.03 * idx,
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <Link
                            to={item.to}
                            onMouseEnter={() => setHoveredRoute(item.to)}
                            onFocus={() => setHoveredRoute(item.to)}
                            onClick={() => setMenuOpen(false)}
                            className={cn(
                              'group relative flex items-center justify-between gap-4 overflow-hidden border px-4 py-3 transition-all duration-200 sm:px-5 sm:py-3.5',
                              isFocused
                                ? 'border-[#FFFFFF] text-[#0E2821]'
                                : 'border-[#FFFFFF]/12 bg-[#0E2821]/65 text-[#FFFFFF] hover:border-[#FFFFFF]/35'
                            )}
                          >
                            {isFocused && (
                              <motion.span
                                layoutId="overlay-route-active"
                                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                className="absolute inset-0 bg-[#FFFFFF]"
                              />
                            )}

                            <div className="relative z-10 flex min-w-0 items-center gap-4">
                              <span
                                className={cn(
                                  'shrink-0 font-mono-tech text-xs font-semibold',
                                  isFocused ? 'text-[#173F35]' : 'text-[#C2D6CD]'
                                )}
                              >
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2.5">
                                  <span className="font-display text-2xl leading-none font-medium tracking-tight sm:text-3xl">
                                    {item.label}
                                  </span>
                                  {isCurrentRoute && (
                                    <span
                                      className={cn(
                                        'border px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.16em] uppercase',
                                        isFocused
                                          ? 'border-[#173F35] bg-[#173F35] text-[#FFFFFF]'
                                          : 'border-[#C2D6CD]/40 bg-[#173F35] text-[#FFFFFF]'
                                      )}
                                    >
                                      Active
                                    </span>
                                  )}
                                </div>
                                <p
                                  className={cn(
                                    'mt-1 truncate text-xs',
                                    isFocused ? 'text-[#173F35]' : 'text-[#C2D6CD]'
                                  )}
                                >
                                  {meta.summary}
                                </p>
                              </div>
                            </div>

                            <ArrowUpRight
                              className={cn(
                                'relative z-10 h-4 w-4 shrink-0 transition-transform duration-200',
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
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 lg:hidden">
                  <Link
                    to="/contact?tab=property-management"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 border border-[#FFFFFF] bg-[#FFFFFF] px-5 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#0E2821] uppercase"
                  >
                    <span>Manage Your Property</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Right 5 Columns */}
              <div className="hidden flex-col justify-between gap-5 lg:col-span-5 lg:flex">
                <div className="flex flex-1 flex-col justify-between border border-[#FFFFFF]/20 bg-[#0E2821] p-4">
                  <div className="relative min-h-[250px] flex-1 overflow-hidden bg-[#101613]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={previewKey}
                        src={previewImage.src}
                        alt={previewImage.alt}
                        initial={{ opacity: 0.35, scale: 1.07 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.35 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E2821]/90 via-transparent to-transparent" />
                    <div className="liquid-glass-forest absolute right-4 bottom-4 left-4 p-4 text-[#FFFFFF]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[10px] tracking-[0.22em] text-[#C2D6CD] uppercase">
                          {activeOverlayMeta.tag}
                        </span>
                        <span className="font-mono-tech text-[10px] text-[#EBF2EE] uppercase">
                          SD Consulting
                        </span>
                      </div>
                      <p className="mt-1 font-display text-2xl">{previewImage.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#EBF2EE]">
                        {activeOverlayMeta.summary}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 font-mono-tech text-[11px]">
                    <div className="border border-[#FFFFFF]/20 bg-[#0E2821] p-4">
                      <p className="text-[10px] font-medium tracking-[0.18em] text-[#C2D6CD] uppercase">
                        Base of Operations
                      </p>
                      <p className="mt-1.5 font-medium text-[#FFFFFF]">{SITE_CONFIG.location}</p>
                      <p className="mt-0.5 text-[10px] text-[#C2D6CD]">
                        {SITE_CONFIG.businessStructure} · {SITE_CONFIG.businessStage}
                      </p>
                    </div>
                    <div className="border border-[#173F35] bg-[#173F35] p-4">
                      <p className="text-[10px] font-medium tracking-[0.18em] text-[#EBF2EE] uppercase">
                        Official Enquiries
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-1.5 block break-all font-medium text-[#FFFFFF] underline decoration-[#C2D6CD]/50 underline-offset-4 hover:text-[#EBF2EE]"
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
                      className="flex w-full items-center justify-between border border-[#FFFFFF] bg-[#FFFFFF] px-6 py-4 text-xs font-semibold tracking-[0.2em] text-[#0E2821] uppercase transition-colors hover:bg-[#EBF2EE]"
                    >
                      <span>Manage Your Property</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      to="/contact?tab=property-management"
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full items-center justify-between border border-[#FFFFFF] bg-[#FFFFFF] px-6 py-4 text-xs font-semibold tracking-[0.2em] text-[#0E2821] uppercase transition-colors hover:bg-[#EBF2EE]"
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
