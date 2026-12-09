import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { EnquiryFormSuite } from '@/components/forms/EnquiryFormSuite';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { cn } from '@/lib/utils';
import type { EnquiryTab } from '@/types';

const VALID_TABS: EnquiryTab[] = [
  'general',
  'property-management',
  'consultancy',
  'asset-enhancement',
];

const FORM_OPTIONS: {
  id: EnquiryTab;
  label: string;
  subtitle: string;
}[] = [
  {
    id: 'general',
    label: 'General Enquiry',
    subtitle: 'Open consultation & NRI scheduling',
  },
  {
    id: 'property-management',
    label: 'Property Management',
    subtitle: 'Ongoing stewardship, tenanting & oversight',
  },
  {
    id: 'consultancy',
    label: 'Real Estate Consultancy',
    subtitle: 'Buying, selling & leasing advisory',
  },
  {
    id: 'asset-enhancement',
    label: 'Asset Enhancement',
    subtitle: 'Property improvement, valuation & cash-flow growth',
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
  const purposeParam = searchParams.get('purpose') || '';

  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );
  const [activeTab, setActiveTab] = useState<EnquiryTab>(initialTab);
  const [mobileModalTab, setMobileModalTab] = useState<EnquiryTab | null>(() => {
    if (typeof window !== 'undefined' && !window.matchMedia('(max-width: 767px)').matches) {
      return null;
    }
    return rawTab && VALID_TABS.includes(rawTab) ? rawTab : null;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const handleMq = () => setIsMobileViewport(mq.matches);
    handleMq();
    mq.addEventListener('change', handleMq);
    return () => mq.removeEventListener('change', handleMq);
  }, []);

  useEffect(() => {
    if (rawTab && VALID_TABS.includes(rawTab)) {
      setActiveTab(rawTab);
      if (isMobileViewport) {
        setMobileModalTab(rawTab);
      }
    }
  }, [rawTab, isMobileViewport]);

  useEffect(() => {
    if (!mobileModalTab || !isMobileViewport) {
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
  }, [mobileModalTab, isMobileViewport]);

  const activeMobileOption = FORM_OPTIONS.find((item) => item.id === mobileModalTab) ?? null;

  return (
    <div className="min-h-screen bg-[#0B1713] text-[#FFFFFF]">
      <section
        id="enquiry-form"
        className="mx-auto max-w-4xl px-4 pt-24 pb-16 sm:px-6 sm:pt-32 sm:pb-24 lg:px-8"
      >
        <div className="mb-8 sm:mb-10">
          <h1 className="font-display text-4xl font-medium tracking-tight text-[#FFFFFF] sm:text-5xl">
            SHARE YOUR REQUIREMENT.
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#C2D6CD]">
            Select an enquiry form below. All briefs are sent directly to{' '}
            <span className="text-[#FFFFFF]">SD Consulting Firm</span>.
          </p>
        </div>

        {/* STRICT MOBILE VIEW (< md): Minimal Animated Option Cards -> Floating Pop-Up */}
        <div className="space-y-3.5 md:hidden">
          {FORM_OPTIONS.map((option, idx) => (
            <motion.button
              key={option.id}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileTap={{ scale: 0.985 }}
              onClick={() => {
                setActiveTab(option.id);
                setMobileModalTab(option.id);
              }}
              className="group flex w-full items-center justify-between gap-4 border border-[#265E50] bg-[#0F231C] p-5 text-left transition-colors active:border-[#FFFFFF]"
            >
              <div>
                <h2 className="font-display text-2xl font-medium text-[#FFFFFF]">{option.label}</h2>
                <p className="mt-1 text-xs text-[#C2D6CD]">{option.subtitle}</p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#FFFFFF] transition-transform group-hover:translate-x-0.5" />
            </motion.button>
          ))}
        </div>

        {/* DESKTOP & TABLET VIEW (>= md): Minimal Tabbed Form Surface */}
        <div className="hidden border border-[#265E50] bg-[#FFFFFF] shadow-[0_24px_70px_rgba(0,0,0,0.45)] md:block">
          <div
            role="tablist"
            aria-label="Enquiry Form Options"
            className="grid grid-cols-2 border-b border-[#173F35]/15 bg-[#0F231C] lg:grid-cols-4"
          >
            {FORM_OPTIONS.map((option) => {
              const selected = activeTab === option.id;
              return (
                <button
                  key={option.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveTab(option.id)}
                  className={cn(
                    'border-r border-[#173F35] px-5 py-4 text-left transition-colors last:border-r-0',
                    selected
                      ? 'bg-[#FFFFFF] text-[#0E2821]'
                      : 'text-[#FFFFFF]/80 hover:bg-[#143128] hover:text-[#FFFFFF]'
                  )}
                >
                  <p className="font-display text-xl font-medium">{option.label}</p>
                  <p
                    className={cn(
                      'mt-0.5 text-xs',
                      selected ? 'text-[#173F35]' : 'text-[#C2D6CD]/80'
                    )}
                  >
                    {option.subtitle}
                  </p>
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
            initialPurpose={purposeParam}
          />
        </div>
      </section>

      {/* MOBILE FLOATING POP-UP MODAL (< md) with Visible Top/Bottom Margins */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {mobileModalTab && activeMobileOption && (
              <motion.div
                key="mobile-enquiry-popup"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                role="dialog"
                aria-modal="true"
                aria-label={`${activeMobileOption.label} Form`}
                className="fixed inset-0 z-[100] flex items-end justify-center bg-[#030A07]/85 px-3 pt-12 pb-3 backdrop-blur-md sm:items-center sm:px-4 sm:py-12 md:hidden"
                onClick={(e) => {
                  if (e.target === e.currentTarget) {
                    setMobileModalTab(null);
                  }
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 40, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 32, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                  className="flex max-h-[calc(100dvh-4rem)] w-full max-w-lg flex-col overflow-hidden border border-[#265E50] bg-[#FFFFFF] shadow-[0_32px_90px_rgba(0,0,0,0.88)]"
                >
                  <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#265E50] bg-[#0F231C] px-4 py-3 text-[#FFFFFF]">
                    <h2 className="truncate font-display text-xl font-medium text-[#FFFFFF]">
                      {activeMobileOption.label}
                    </h2>

                    <button
                      type="button"
                      onClick={() => setMobileModalTab(null)}
                      aria-label="Close enquiry form"
                      className="inline-flex shrink-0 items-center gap-1.5 border border-[#FFFFFF] bg-[#FFFFFF] px-3 py-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#0E2821] uppercase"
                    >
                      <span>Close</span>
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div
                    style={{ WebkitOverflowScrolling: 'touch' }}
                    className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain"
                  >
                    <EnquiryFormSuite
                      activeTab={mobileModalTab}
                      initialCategory={categoryParam}
                      initialLocality={localityParam}
                      initialServices={servicesParam}
                      initialPackage={packageParam}
                      initialPurpose={purposeParam}
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
