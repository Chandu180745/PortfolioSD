import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Compass, Copy, Mail, MapPin, Menu, X } from 'lucide-react';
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
    summary: 'Governance principles, supervised maintenance approvals & scope disclosures.',
  },
  '/property-management': {
    imageKey: 'residentialApartments',
    tag: 'Primary Practice',
    summary: '15 oversight modules, NRI remote coordination, safeguards & tailored tiers.',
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
    tag: 'Specialised Intake',
    summary: 'General Enquiry, Property Management & Consultancy sector-tuned forms.',
  },
};

const MOBILE_QUICK_ANCHORS = [
  { label: '15 Capabilities', to: '/property-management#capabilities' },
  { label: 'Service Tiers', to: '/property-management#packages' },
  { label: '6-Stage Process', to: '/real-estate-consultancy#consultancy-process' },
  { label: 'Company Dossier', to: '/about#company-dossier' },
] as const;

export const FloatingNavbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredRoute, setHoveredRoute] = useState<string>('/');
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
    setHoveredRoute(location.pathname);
  }, [location.pathname, location.hash]);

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const activeOverlayRoute = OVERLAY_PREVIEWS[hoveredRoute] ? hoveredRoute : location.pathname;
  const activeOverlayMeta = OVERLAY_PREVIEWS[activeOverlayRoute] ?? OVERLAY_PREVIEWS['/'];
  const previewImage = ARCHITECTURAL_IMAGES[activeOverlayMeta.imageKey];
  const mobileCurrentMeta = OVERLAY_PREVIEWS[location.pathname] ?? OVERLAY_PREVIEWS['/'];
  const mobileCurrentImage = ARCHITECTURAL_IMAGES[mobileCurrentMeta.imageKey];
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
                : 'border-[#FFFFFF]/16 bg-[#0E2821]/92 px-3.5 py-2.5 shadow-[0_12px_28px_rgba(3,10,8,0.32)] sm:px-4 sm:py-3 2xl:px-5'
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

            {/* Right Action Cluster */}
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

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open full navigation menu'}
                aria-expanded={menuOpen}
                className="inline-flex shrink-0 items-center gap-2 border border-[#A77B4F]/45 bg-[#173F35] px-3.5 py-2 text-[0.6875rem] font-semibold tracking-[0.12em] whitespace-nowrap text-[#FFFFFF] uppercase transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35] 2xl:px-4 2xl:py-2.5 2xl:text-xs"
              >
                <Menu className="h-4 w-4 shrink-0" />
                <span>Menu</span>
              </motion.button>
            </div>
          </nav>
        </div>
      </header>

      {/* Architectural Full-Screen Overlay (Desktop Split Showcase + Creative Mobile Command Sheet) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.82 }}
            animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
            exit={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.82 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Full Site Navigation"
            className="fixed inset-0 z-[70] flex flex-col text-[#FFFFFF]"
            style={{
              background:
                'radial-gradient(circle at 86% 14%, rgba(167, 123, 79, 0.16) 0%, transparent 42%), radial-gradient(circle at 18% 82%, rgba(23, 63, 53, 0.58) 0%, transparent 48%), linear-gradient(165deg, #081510 0%, #0E261F 55%, #0A1B16 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(244, 240, 230, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 240, 230, 0.035) 1px, transparent 1px)',
                backgroundSize: '72px 72px',
              }}
            />

            {/* Top Header Strip Inside Dropdown */}
            <div className="relative z-10 mx-auto w-full max-w-[96rem] shrink-0 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
              <div className="flex items-center justify-between border border-[#A77B4F]/35 bg-[#0A1C16]/95 px-3.5 py-2.5 backdrop-blur-md sm:px-5">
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

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center gap-2 border border-[#FFFFFF]/25 bg-[#173F35] px-3.5 py-2 font-mono-tech text-[0.6875rem] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35]"
                >
                  <span>Close</span>
                  <X className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            {/* =====================================================
                CREATIVE MOBILE & TABLET DROPDOWN SHEET (< lg)
               ===================================================== */}
            <div className="relative z-10 flex-1 overflow-y-auto overscroll-contain px-3 py-3.5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-5 lg:hidden">
              <div className="mx-auto max-w-2xl space-y-3.5 pb-6">
                {/* Active Architectural Route Spotlight Strip */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden border border-[#A77B4F]/45 bg-[#0C201A]"
                >
                  <div className="relative aspect-[16/5] overflow-hidden sm:aspect-[16/6]">
                    <img
                      src={mobileCurrentImage.src}
                      alt={mobileCurrentImage.alt}
                      className="h-full w-full object-cover opacity-65"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#081510] via-[#081510]/55 to-transparent" />
                    <div className="absolute top-2.5 right-3 left-3 flex items-center justify-between">
                      <span className="border border-[#A77B4F]/60 bg-[#081510]/90 px-2 py-0.5 font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-[#E8CFA9] uppercase">
                        {mobileCurrentMeta.tag}
                      </span>
                      <Compass className="h-3.5 w-3.5 text-[#D9B68C]" />
                    </div>
                    <div className="absolute right-3 bottom-2.5 left-3">
                      <p className="font-display text-lg font-medium text-[#FFFFFF]">
                        {mobileCurrentImage.label}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-[#D8E7E0]">
                        {mobileCurrentMeta.summary}
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Sculpted Tactile Navigation Cards */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SITE_CONFIG.navLinks.map((item, idx) => {
                    const isCurrentRoute = location.pathname === item.to;
                    const meta = OVERLAY_PREVIEWS[item.to] ?? OVERLAY_PREVIEWS['/'];
                    return (
                      <motion.div
                        key={`mob-${item.to}`}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.04 * idx,
                          duration: 0.34,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Link
                          to={item.to}
                          onClick={() => setMenuOpen(false)}
                          className={cn(
                            'group flex min-h-[68px] items-center justify-between gap-3 border p-3.5 transition-all',
                            isCurrentRoute
                              ? 'border-[#D9B68C] bg-[#FFFFFF] text-[#0E2821] shadow-[0_12px_28px_rgba(217,182,140,0.2)]'
                              : 'border-[#FFFFFF]/15 bg-[#0D231C]/90 text-[#FFFFFF] hover:border-[#A77B4F]'
                          )}
                        >
                          <div className="flex min-w-0 items-start gap-3">
                            <span
                              className={cn(
                                'mt-0.5 font-mono-tech text-[11px] font-semibold',
                                isCurrentRoute ? 'text-[#A77B4F]' : 'text-[#D9B68C]'
                              )}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-display text-xl leading-none font-medium">
                                  {item.label}
                                </span>
                                {isCurrentRoute && (
                                  <span className="bg-[#0E2821] px-1.5 py-0.5 font-mono-tech text-[8px] font-semibold tracking-wider text-[#E8CFA9] uppercase">
                                    Active
                                  </span>
                                )}
                              </div>
                              <p
                                className={cn(
                                  'mt-1 truncate font-mono-tech text-[9px] tracking-[0.14em] uppercase',
                                  isCurrentRoute ? 'text-[#265E50]' : 'text-[#C2D6CD]/85'
                                )}
                              >
                                {meta.tag}
                              </p>
                            </div>
                          </div>

                          <ArrowUpRight
                            className={cn(
                              'h-4 w-4 shrink-0',
                              isCurrentRoute ? 'text-[#0E2821]' : 'text-[#D9B68C]'
                            )}
                          />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Quick Jump Section Shortcuts */}
                <div className="border border-[#FFFFFF]/12 bg-[#0A1C16]/90 p-3.5">
                  <p className="font-mono-tech text-[9px] font-semibold tracking-[0.2em] text-[#D9B68C] uppercase">
                    Direct Section Jumps
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {MOBILE_QUICK_ANCHORS.map((shortcut) => (
                      <Link
                        key={shortcut.to}
                        to={shortcut.to}
                        onClick={() => setMenuOpen(false)}
                        className="flex min-h-[38px] items-center justify-between border border-[#FFFFFF]/15 bg-[#173F35]/55 px-3 py-2 font-mono-tech text-[10px] tracking-wider text-[#FFFFFF] uppercase active:scale-[0.98]"
                      >
                        <span className="truncate">{shortcut.label}</span>
                        <ArrowRight className="h-3 w-3 shrink-0 text-[#D9B68C]" />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Direct Coordinates & Primary CTA */}
                <div className="space-y-3 border border-[#A77B4F]/30 bg-[#0D231C]/95 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1.5 text-xs">
                      <p className="flex items-center gap-2 font-medium text-[#FFFFFF]">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D9B68C]" />
                        <span>{SITE_CONFIG.location}</span>
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="flex items-center gap-2 break-all text-[#E8CFA9] underline decoration-[#A77B4F]/50 underline-offset-4"
                      >
                        <Mail className="h-3.5 w-3.5 shrink-0" />
                        <span>{SITE_CONFIG.email}</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 items-center gap-1.5 border border-[#FFFFFF]/20 bg-[#173F35] px-2.5 py-2 font-mono-tech text-[9px] font-semibold tracking-wider text-[#FFFFFF] uppercase active:scale-95"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-[#E8CFA9]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {mainSiteReady ? (
                    <a
                      href={SITE_CONFIG.mainWebsiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#D9B68C] bg-[#D9B68C] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#081612] uppercase transition-colors hover:bg-[#FFFFFF]"
                    >
                      <span>Manage Your Property</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      to="/contact?tab=property-management"
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#D9B68C] bg-[#D9B68C] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#081612] uppercase transition-colors hover:bg-[#FFFFFF]"
                    >
                      <span>Manage Your Property</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* =====================================================
                DESKTOP VIEWPORT-FITTED CURTAIN SHOWCASE (lg+)
               ===================================================== */}
            <div className="relative z-10 mx-auto hidden min-h-0 w-full max-w-[96rem] flex-1 overflow-hidden px-8 py-5 lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-8">
              {/* Left 7 Columns: Clean Hairline Index with Sliding White Plate */}
              <div className="flex min-h-0 flex-col justify-center lg:col-span-7">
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
                          delay: 0.03 * idx,
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Link
                          to={item.to}
                          onMouseEnter={() => setHoveredRoute(item.to)}
                          onFocus={() => setHoveredRoute(item.to)}
                          onClick={() => setMenuOpen(false)}
                          className={cn(
                            'group relative flex items-center justify-between gap-3 overflow-hidden px-5 py-[clamp(0.5rem,1.25vh,1.05rem)] transition-colors duration-200',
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

                          <div className="relative z-10 flex min-w-0 items-baseline gap-5">
                            <span
                              className={cn(
                                'shrink-0 font-mono-tech text-xs font-semibold transition-colors',
                                isFocused ? 'text-[#A77B4F]' : 'text-[#D9B68C]'
                              )}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <span className="font-display text-[clamp(1.35rem,2.7vh,2.2rem)] leading-none font-medium tracking-tight">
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
              </div>

              {/* Right 5 Columns: Flex-Fitted Live Architectural Showcase Plate */}
              <div className="flex min-h-0 flex-col justify-between gap-3.5 lg:col-span-5">
                <div className="flex min-h-0 flex-1 flex-col border border-[#A77B4F]/35 bg-[#0C201A] p-3">
                  <div className="relative h-full min-h-0 w-full flex-1 overflow-hidden bg-[#081511]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeOverlayMeta.imageKey}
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
                    <div className="absolute right-3.5 bottom-3.5 left-3.5 border border-[#FFFFFF]/15 bg-[#0E2821]/90 p-4 backdrop-blur-md">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[0.6875rem] tracking-[0.2em] text-[#D9B68C] uppercase">
                          {activeOverlayMeta.tag}
                        </span>
                        <span className="font-mono-tech text-[0.6875rem] text-[#C2D6CD] uppercase">
                          SD Consulting
                        </span>
                      </div>
                      <p className="mt-1 font-display text-xl text-[#FFFFFF] xl:text-2xl">
                        {previewImage.label}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#EBF2EE]">
                        {activeOverlayMeta.summary}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="border border-[#FFFFFF]/15 bg-[#0C201A] p-3">
                      <p className="font-mono-tech text-[0.625rem] font-medium tracking-[0.16em] text-[#D9B68C] uppercase">
                        Base of Operations
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#FFFFFF]">
                        {SITE_CONFIG.location}
                      </p>
                    </div>
                    <div className="border border-[#173F35] bg-[#173F35] p-3">
                      <p className="font-mono-tech text-[0.625rem] font-medium tracking-[0.16em] text-[#E8CFA9] uppercase">
                        Official Enquiries
                      </p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-1 block break-all text-xs font-medium text-[#FFFFFF] underline decoration-[#A77B4F]/60 underline-offset-4 hover:text-[#E8CFA9]"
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
                      className="flex w-full items-center justify-between border border-[#FFFFFF] bg-[#FFFFFF] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
                    >
                      <span>Manage Your Property</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      to="/contact?tab=property-management"
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full items-center justify-between border border-[#FFFFFF] bg-[#FFFFFF] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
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
