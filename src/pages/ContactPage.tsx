import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Building2, MessageSquare, ShieldCheck } from 'lucide-react';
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

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(25);
  const smoothX = useSpring(pointerX, { stiffness: 100, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 100, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(640px circle at ${smoothX}% ${smoothY}%, rgba(167, 123, 79, 0.14), transparent 65%)`;

  useEffect(() => {
    if (rawTab && VALID_TABS.includes(rawTab)) {
      setActiveTab(rawTab);
    }
  }, [rawTab]);

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
    }
  };

  const currentMode = FORM_MODES.find((m) => m.id === activeTab) ?? FORM_MODES[0];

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

      {/* Focused Single-Purpose Enquiry Atelier (Forms Only) */}
      <section
        id="enquiry-form"
        className="relative z-10 mx-auto max-w-6xl px-3.5 pt-24 pb-12 sm:px-6 sm:pt-34 sm:pb-24 lg:px-8"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#FFFFFF]/12 pb-3 font-mono-tech text-[0.6875rem] tracking-[0.18em] text-[#C2D6CD] uppercase">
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
                className="absolute right-0 -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[#A77B4F] via-[#E8CFA9] to-transparent"
              />
            </span>
          </motion.h1>

          <p className="max-w-md text-sm leading-relaxed text-[#D8E7E0]">
            Choose your enquiry track below and slide to dispatch directly to{' '}
            <span className="font-medium text-[#FFFFFF]">sdconsultingadvisory@gmail.com</span>.
          </p>
        </div>

        {/* Architectural Framed Dynamic Form Monolith */}
        <div className="relative border border-[#A77B4F]/45 bg-[#FFFFFF] shadow-[0_32px_90px_rgba(3,10,8,0.65)]">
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

          {/* Pure Adaptive Dynamic Form Suite */}
          <EnquiryFormSuite
            activeTab={activeTab}
            initialCategory={categoryParam}
            initialLocality={localityParam}
            initialServices={servicesParam}
            initialPackage={packageParam}
          />
        </div>
      </section>
    </div>
  );
};
