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
  label: string;
  subtitle: string;
  tags: readonly string[];
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'general',
    label: 'General Enquiry',
    subtitle: 'Open consultation & NRI time-zone scheduling',
    tags: ['Introductory Brief', 'NRI Sync'],
    icon: MessageSquare,
  },
  {
    id: 'property-management',
    label: 'Property Management',
    subtitle: 'Ongoing stewardship, tenanting & remote oversight',
    tags: ['Residential', 'Commercial', 'Industrial', 'Land'],
    icon: ShieldCheck,
  },
  {
    id: 'consultancy',
    label: 'Real Estate Consultancy',
    subtitle: 'Curated buying, selling & leasing advisory',
    tags: ['Buying', 'Selling', 'Leasing', 'Shortlisting'],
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
  const spotlightBg = useMotionTemplate`radial-gradient(640px circle at ${smoothX}% ${smoothY}%, rgba(23, 63, 53, 0.35), transparent 65%)`;

  useEffect(() => {
    if (rawTab && VALID_TABS.includes(rawTab)) {
      setActiveTab(rawTab);
      setMobileModalTab(rawTab);
    }
  }, [rawTab]);

  // Lock page scroll while mobile pop-up dialog is active & support Escape key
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
      {/* Interactive Emerald Spotlight & Architectural Blueprint Drafting Grid */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none fixed inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-28"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      <section
        id="enquiry-form"
        className="relative z-10 mx-auto max-w-[90rem] px-4 pt-24 pb-16 sm:px-6 sm:pt-34 sm:pb-24 lg:px-8"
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

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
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
                className="absolute right-0 -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[#FFFFFF]/80 via-[#FFFFFF]/40 to-transparent"
              />
            </span>
          </motion.h1>

          <p className="max-w-md text-sm leading-relaxed text-[#D8E7E0]">
            Select an enquiry form below and slide to dispatch directly to{' '}
            <span className="font-medium text-[#FFFFFF]">sdconsultingadvisory@gmail.com</span>.
          </p>
        </div>

        {/* =====================================================
            STRICT MOBILE VIEW (< md): Creative Portal Cards Only
            Tap any option -> opens elevated pop-up with margins
           ===================================================== */}
        <div className="space-y-4 md:hidden">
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
                className="group relative flex w-full flex-col justify-between overflow-hidden border border-[#FFFFFF]/25 bg-[#0D231C]/95 p-5 text-left shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-colors active:border-[#FFFFFF]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 left-0 w-1 bg-[#173F35] transition-colors group-active:bg-[#FFFFFF]"
                />

                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#FFFFFF]/20 bg-[#173F35] text-[#FFFFFF]">
                    <Icon className="h-4 w-4" />
                  </div>

                  <span className="inline-flex items-center gap-1.5 border border-[#FFFFFF]/30 bg-[#FFFFFF] px-3 py-1 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#0E2821] uppercase">
                    <span>Open Form</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>

                <div className="mt-4">
                  <h2 className="font-display text-2xl font-medium text-[#FFFFFF]">{mode.label}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#C2D6CD]">{mode.subtitle}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#FFFFFF]/12 pt-3">
                  {mode.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#FFFFFF]/18 bg-[#081612]/80 px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.12em] text-[#EBF2EE] uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* =====================================================
            DESKTOP & TABLET VIEW (>= md): Creative Side-by-Side Switchboard
           ===================================================== */}
        <div className="relative hidden border border-[#FFFFFF]/25 bg-[#FFFFFF] shadow-[0_32px_90px_rgba(3,10,8,0.65)] md:grid md:grid-cols-12 md:items-stretch">
          {/* Corner White Architectural Registration Marks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 -left-1.5 z-20 h-4 w-4 border-t-2 border-l-2 border-[#FFFFFF]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 -right-1.5 z-20 h-4 w-4 border-t-2 border-r-2 border-[#FFFFFF]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1.5 -left-1.5 z-20 h-4 w-4 border-b-2 border-l-2 border-[#FFFFFF]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-1.5 -bottom-1.5 z-20 h-4 w-4 border-r-2 border-b-2 border-[#FFFFFF]"
          />

          {/* Left 4 Cols: Interactive Form Track Switchboard */}
          <div
            role="tablist"
            aria-label="Enquiry Form Tracks"
            className="flex flex-col justify-between bg-[#0B1E18] md:col-span-4 md:border-r md:border-[#173F35]/20"
          >
            <div className="divide-y divide-[#FFFFFF]/12 border-b border-[#FFFFFF]/12">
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
                      'group relative flex w-full flex-col justify-between overflow-hidden p-6 text-left transition-colors duration-200',
                      selected ? 'text-[#0E2821]' : 'text-[#FFFFFF] hover:bg-[#123128]'
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="contact-form-rail-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 bg-[#FFFFFF]"
                      />
                    )}
                    {selected && (
                      <span
                        aria-hidden="true"
                        className="absolute top-0 bottom-0 left-0 z-10 w-1.5 bg-[#173F35]"
                      />
                    )}

                    <div className="relative z-10 flex w-full items-center justify-between gap-3">
                      <Icon
                        className={cn(
                          'h-5 w-5 transition-transform duration-200 group-hover:scale-110',
                          selected ? 'text-[#173F35]' : 'text-[#EBF2EE]'
                        )}
                      />
                      <ArrowRight
                        className={cn(
                          'h-4 w-4 transition-transform',
                          selected
                            ? 'translate-x-0.5 text-[#0E2821]'
                            : 'text-[#FFFFFF]/40 group-hover:translate-x-0.5'
                        )}
                      />
                    </div>

                    <div className="relative z-10 mt-4">
                      <p className="font-display text-2xl font-medium">{mode.label}</p>
                      <p
                        className={cn(
                          'mt-1 text-xs leading-relaxed',
                          selected ? 'text-[#173F35]' : 'text-[#C2D6CD]'
                        )}
                      >
                        {mode.subtitle}
                      </p>
                    </div>

                    <div className="relative z-10 mt-4 flex flex-wrap gap-1.5">
                      {mode.tags.map((tag) => (
                        <span
                          key={tag}
                          className={cn(
                            'border px-2 py-0.5 font-mono-tech text-[9px] uppercase',
                            selected
                              ? 'border-[#173F35]/25 bg-[#F4F8F6] text-[#173F35]'
                              : 'border-[#FFFFFF]/20 bg-[#081612]/60 text-[#EBF2EE]'
                          )}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Mode Footer Cue (Locked Flush Bottom — White Outline Only) */}
            <div className="p-6">
              <div className="border border-[#FFFFFF]/20 bg-[#081612]/70 p-4">
                <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C2D6CD] uppercase">
                  Active Form Selected
                </p>
                <p className="mt-1 font-display text-xl text-[#FFFFFF]">{currentMode.label}</p>
                <p className="mt-1.5 text-xs text-[#C2D6CD]">
                  Direct dispatch to{' '}
                  <span className="font-medium text-[#FFFFFF]">sdconsultingadvisory@gmail.com</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right 8 Cols: Pure Adaptive Dynamic Form Suite */}
          <div className="bg-[#FFFFFF] md:col-span-8">
            <EnquiryFormSuite
              activeTab={activeTab}
              initialCategory={categoryParam}
              initialLocality={localityParam}
              initialServices={servicesParam}
              initialPackage={packageParam}
            />
          </div>
        </div>
      </section>

      {/* =====================================================
          MOBILE FLOATING POP-UP MODAL (< md)
          Explicit py-12 top & bottom margins clearly signal pop-up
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
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#030A07]/85 px-3.5 py-12 backdrop-blur-md md:hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setMobileModalTab(null);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="flex max-h-[calc(100dvh-6rem)] w-full max-w-lg flex-col overflow-hidden border border-[#FFFFFF]/35 bg-[#FFFFFF] shadow-[0_32px_90px_rgba(0,0,0,0.88)]"
            >
              {/* Floating Pop-Up Header with High-Contrast White Close Button */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#FFFFFF]/20 bg-[#0D231C] px-4 py-3.5 text-[#FFFFFF]">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#FFFFFF]/25 bg-[#173F35]">
                    <activeMobileMode.icon className="h-4 w-4 text-[#FFFFFF]" />
                  </div>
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
                  className="inline-flex shrink-0 items-center gap-1.5 border border-[#FFFFFF] bg-[#FFFFFF] px-3 py-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#0E2821] uppercase transition-colors active:scale-95"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Internally Scrollable Form Container */}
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
