import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowRight, Building2, MessageSquare, ShieldCheck, X } from 'lucide-react';
import { EnquiryFormSuite } from '@/components/forms/EnquiryFormSuite';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { cn } from '@/lib/utils';
import type { EnquiryTab } from '@/types';

const VALID_TABS: EnquiryTab[] = ['general', 'property-management', 'consultancy'];

const FORM_MODES: {
  id: EnquiryTab;
  index: string;
  label: string;
  subtitle: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'general',
    index: '01',
    label: 'General Enquiry',
    subtitle: 'Open consultation & NRI scheduling',
    accent: '#A77B4F',
    icon: MessageSquare,
  },
  {
    id: 'property-management',
    index: '02',
    label: 'Property Management',
    subtitle: 'Residential · Commercial · Industrial · Land',
    accent: '#265E50',
    icon: ShieldCheck,
  },
  {
    id: 'consultancy',
    index: '03',
    label: 'Real Estate Consultancy',
    subtitle: 'Buying · Selling · Leasing · Shortlisting',
    accent: '#D9B68C',
    icon: Building2,
  },
];

export const ContactPage: React.FC = () => {
  useDocumentMeta({
    title: 'Contact SD Consulting Hyderabad | Property Management & Advisory Intake',
    description:
      'Submit a sector-tuned enquiry for General Consultation, Property Management, or Real Estate Consultancy in Hyderabad—dispatched directly to SD Consulting.',
    canonicalPath: '/contact',
    keywords:
      'Contact SD Consulting Hyderabad, Hire Property Manager Hyderabad, NRI Property Management Enquiry, Hyderabad Real Estate Consultation',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
    schemaType: 'ContactPage',
  });

  const [searchParams] = useSearchParams();
  const rawTab = searchParams.get('tab') as EnquiryTab | null;
  const initialTab: EnquiryTab = rawTab && VALID_TABS.includes(rawTab) ? rawTab : 'general';
  const categoryParam = searchParams.get('category') || '';
  const localityParam = searchParams.get('locality') || '';
  const servicesParam = searchParams.get('services') || '';
  const packageParam = searchParams.get('package') || '';

  const [activeTab, setActiveTab] = useState<EnquiryTab>(initialTab);
  const [mobileModalTab, setMobileModalTab] = useState<EnquiryTab | null>(() =>
    rawTab && VALID_TABS.includes(rawTab) ? rawTab : null
  );

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(25);
  const smoothX = useSpring(pointerX, { stiffness: 100, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 100, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(640px circle at ${smoothX}% ${smoothY}%, rgba(167, 123, 79, 0.14), transparent 65%)`;

  useEffect(() => {
    if (rawTab && VALID_TABS.includes(rawTab)) {
      setActiveTab(rawTab);
      setMobileModalTab(rawTab);
    }
  }, [rawTab]);

  // Lock page scroll smoothly while the mobile enquiry pop-up is open & close on Escape
  useEffect(() => {
    if (!mobileModalTab) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileModalTab(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileModalTab]);

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
    }
  };

  const currentMode = FORM_MODES.find((m) => m.id === activeTab) ?? FORM_MODES[0];
  const activeMobileMode = FORM_MODES.find((m) => m.id === mobileModalTab) ?? null;

  return (
    <div
      onMouseMove={handlePointerMove}
      className="relative min-h-screen overflow-hidden bg-[#081612] text-[#FFFFFF]"
    >
      {/* Interactive Atmospheric Spotlight & Blueprint Drafting Grid */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none fixed inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(244, 240, 230, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 240, 230, 0.04) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      <section
        id="enquiry-form"
        className="relative z-10 mx-auto max-w-6xl px-4 pt-24 pb-14 sm:px-6 sm:pt-34 sm:pb-24 lg:px-8"
      >
        <div className="mb-7 flex flex-wrap items-center justify-between gap-2 border-b border-[#FFFFFF]/12 pb-3 font-mono-tech text-[0.6875rem] tracking-[0.18em] text-[#C2D6CD] uppercase sm:mb-8">
          <div className="flex items-center gap-2">
            <Link to="/" className="transition-colors hover:text-[#FFFFFF]">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#FFFFFF]">Contact</span>
          </div>
          <span>HYDERABAD · DIRECT BRIEF</span>
        </div>

        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-page-hero-fluid font-display font-medium tracking-tight text-[#FFFFFF]"
          >
            SHARE YOUR{' '}
            <span className="relative inline-block text-[#D9B68C]">
              REQUIREMENT.
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="absolute right-0 -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[#A77B4F] via-[#E8CFA9] to-transparent"
              />
            </span>
          </motion.h1>

          <p className="max-w-md text-sm leading-relaxed text-[#D8E7E0]">
            Choose your enquiry track below and slide to dispatch directly to{' '}
            <span className="font-medium text-[#FFFFFF]">sdconsultingadvisory@gmail.com</span>.
          </p>
        </div>

        {/* =====================================================
            STRICT MOBILE VIEW (< md): Options-Only Selector Screen
            Tapping any option opens the scrollable pop-up modal
           ===================================================== */}
        <div className="space-y-3.5 md:hidden">
          {FORM_MODES.map((mode, idx) => {
            const Icon = mode.icon;
            return (
              <motion.button
                key={mode.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06, duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                whileTap={{ scale: 0.985 }}
                onClick={() => {
                  setActiveTab(mode.id);
                  setMobileModalTab(mode.id);
                }}
                className="group relative flex w-full flex-col justify-between overflow-hidden border border-[#A77B4F]/40 bg-[#0D231C]/95 p-5 text-left transition-colors active:border-[#D9B68C]"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: mode.accent }}
                  className="absolute top-0 bottom-0 left-0 w-1"
                />

                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-2xl font-semibold text-[#D9B68C]">
                    {mode.index}
                  </span>
                  <div className="flex items-center gap-2 border border-[#FFFFFF]/15 bg-[#123128] px-2.5 py-1">
                    <Icon className="h-3.5 w-3.5 text-[#E8CFA9]" />
                    <span className="font-mono-tech text-[9px] tracking-[0.16em] text-[#FFFFFF] uppercase">
                      Open Form
                    </span>
                    <ArrowRight className="h-3 w-3 text-[#D9B68C] transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>

                <div className="mt-4">
                  <h2 className="font-display text-2xl font-medium text-[#FFFFFF]">{mode.label}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#C2D6CD]">{mode.subtitle}</p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* =====================================================
            DESKTOP & TABLET VIEW (>= md): Embedded Monolith (Unchanged)
           ===================================================== */}
        <div className="relative hidden border border-[#A77B4F]/45 bg-[#FFFFFF] shadow-[0_32px_90px_rgba(3,10,8,0.65)] md:block">
          {/* Blueprint Corner Registration Ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 -left-1.5 z-20 h-4 w-4 border-t-2 border-l-2 border-[#D9B68C]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 -right-1.5 z-20 h-4 w-4 border-t-2 border-r-2 border-[#D9B68C]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 -left-1.5 z-20 h-4 w-4 border-b-2 border-l-2 border-[#D9B68C]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-1.5 -bottom-1.5 z-20 h-4 w-4 border-r-2 border-b-2 border-[#D9B68C]"
          />

          {/* Unique 3-Form Sculptural Segment Switcher */}
          <div
            role="tablist"
            aria-label="Enquiry Form Tracks"
            className="grid grid-cols-1 divide-y divide-[#FFFFFF]/12 bg-[#0D231C] md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {FORM_MODES.map((mode) => {
              const Icon = mode.icon;
              const selected = activeTab === mode.id;
              return (
                <button
                  key={mode.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveTab(mode.id)}
                  className={cn(
                    'group relative flex items-center justify-between gap-4 overflow-hidden px-6 py-5 text-left transition-colors duration-200',
                    selected ? 'text-[#0E2821]' : 'text-[#FFFFFF] hover:bg-[#123128]'
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="contact-form-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#FFFFFF]"
                    />
                  )}
                  {selected && (
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: currentMode.accent }}
                      className="absolute right-0 bottom-0 left-0 z-10 h-[3px]"
                    />
                  )}

                  <div className="relative z-10 flex items-center gap-3.5">
                    <span
                      className={cn(
                        'font-display text-2xl font-semibold transition-colors',
                        selected ? 'text-[#A77B4F]' : 'text-[#D9B68C]/85'
                      )}
                    >
                      {mode.index}
                    </span>
                    <div>
                      <p className="font-display text-xl font-medium sm:text-2xl">{mode.label}</p>
                      <p
                        className={cn(
                          'mt-0.5 text-xs',
                          selected ? 'text-[#173F35]' : 'text-[#C2D6CD]/80'
                        )}
                      >
                        {mode.subtitle}
                      </p>
                    </div>
                  </div>

                  <Icon
                    className={cn(
                      'relative z-10 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110',
                      selected ? 'text-[#173F35]' : 'text-[#D9B68C]'
                    )}
                  />
                </button>
              );
            })}
          </div>

          <EnquiryFormSuite
            activeTab={activeTab}
            initialCategory={categoryParam}
            initialLocality={localityParam}
            initialServices={servicesParam}
            initialPackage={packageParam}
          />
        </div>
      </section>

      {/* =====================================================
          MOBILE SCROLLABLE ENQUIRY FORM POP-UP SHEET (< md)
         ===================================================== */}
      <AnimatePresence>
        {mobileModalTab && activeMobileMode && (
          <motion.div
            key="mobile-enquiry-popup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeMobileMode.label} Form`}
            className="fixed inset-0 z-[80] flex items-end justify-center bg-[#040D0A]/82 p-2 pt-10 backdrop-blur-sm sm:items-center sm:p-4 md:hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setMobileModalTab(null);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden border border-[#A77B4F]/55 bg-[#FFFFFF] shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
            >
              {/* Sticky Pop-Up Header with Close Button */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#A77B4F]/35 bg-[#0D231C] px-4 py-3.5 text-[#FFFFFF]">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="font-display text-xl font-semibold text-[#D9B68C]">
                    {activeMobileMode.index}
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate font-display text-xl font-medium text-[#FFFFFF]">
                      {activeMobileMode.label}
                    </h2>
                    <p className="truncate text-[11px] text-[#C2D6CD]">
                      {activeMobileMode.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileModalTab(null)}
                  aria-label="Close enquiry form"
                  className="inline-flex shrink-0 items-center gap-1.5 border border-[#FFFFFF]/25 bg-[#173F35] px-3 py-2 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors active:scale-95"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Scrollable Form Container */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                <EnquiryFormSuite
                  activeTab={mobileModalTab}
                  initialCategory={categoryParam}
                  initialLocality={localityParam}
                  initialServices={servicesParam}
                  initialPackage={packageParam}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
