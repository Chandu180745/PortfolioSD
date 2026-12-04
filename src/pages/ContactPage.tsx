import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Compass,
  Copy,
  FileText,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { SectionHeader } from '@/components/sections/SectionHeader';
import { RevealText } from '@/components/animations/RevealText';
import {
  EnquiryFormSuite,
  type EnquiryLivePreview,
} from '@/components/forms/EnquiryFormSuite';
import { ActionButton } from '@/components/animations/ActionButton';
import { KineticScrollBand } from '@/components/animations/KineticScrollBand';
import { VISITOR_JOURNEYS } from '@/data/approach';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { SITE_CONFIG } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import type { ArchitecturalImageKey, EnquiryTab } from '@/types';

const VALID_TABS: EnquiryTab[] = ['general', 'property-management', 'consultancy', 'vendor'];

const JOURNEY_IMAGES: Record<string, ArchitecturalImageKey> = {
  owners: 'heroVilla',
  'nri-owners': 'hyderabadSkyline',
  buyers: 'residentialApartments',
  sellers: 'interiorLiving',
  tenants: 'commercialTower',
  investors: 'landPlots',
  vendors: 'industrialWarehouse',
};

const NEXT_STEPS = [
  {
    code: '01',
    title: 'Brief Reviewed',
    detail: 'Your submitted details and property context are logged for direct evaluation.',
  },
  {
    code: '02',
    title: 'Scope Alignment',
    detail: 'We confirm locality coverage and clarify management or consultancy scope.',
  },
  {
    code: '03',
    title: 'Structured Follow-Up',
    detail: 'Receive next steps, inspection scheduling, or shortlist discussion via email or call.',
  },
] as const;

export const ContactPage: React.FC = () => {
  useDocumentMeta({
    title: 'Contact SD Consulting | Property Management & Real Estate Enquiries Hyderabad',
    description:
      'Connect with SD Consulting in Hyderabad for property management proposals, NRI property oversight, real estate consultancy, or vendor introductions.',
    canonicalPath: '/contact',
  });

  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get('tab') as EnquiryTab | null;
  const categoryParam = searchParams.get('category') || '';
  const localityParam = searchParams.get('locality') || '';
  const servicesParam = searchParams.get('services') || '';
  const packageParam = searchParams.get('package') || '';

  const [selectedTab, setSelectedTab] = useState<EnquiryTab>(
    tabParam && VALID_TABS.includes(tabParam) ? tabParam : 'general'
  );
  const [activeJourneyId, setActiveJourneyId] = useState<string>(VISITOR_JOURNEYS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [livePreview, setLivePreview] = useState<EnquiryLivePreview>({
    enquiryMode: selectedTab,
    name: '',
    email: '',
    enquiryType: '',
    locality: localityParam,
    category: categoryParam,
    readinessScore: 0,
  });

  useEffect(() => {
    if (tabParam && VALID_TABS.includes(tabParam)) {
      setSelectedTab(tabParam);
      const matching = VISITOR_JOURNEYS.find((j) => j.enquiryPreset === tabParam);
      if (matching) setActiveJourneyId(matching.id);
    }
  }, [tabParam]);

  const handlePreviewChange = useCallback((preview: EnquiryLivePreview) => {
    setLivePreview(preview);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const activeJourney =
    VISITOR_JOURNEYS.find((j) => j.id === activeJourneyId) ?? VISITOR_JOURNEYS[0];
  const journeyImage =
    ARCHITECTURAL_IMAGES[JOURNEY_IMAGES[activeJourney.id] ?? 'heroVilla'];

  return (
    <div className="bg-[#FFFFFF] text-[#0E2821]">
      {/* BESPOKE OPENING 06: Minimal Frost-Mint Concierge Header + Live Instant Path Bar */}
      <section className="border-b border-[#173F35]/15 bg-gradient-to-br from-[#EBF2EE] via-[#FFFFFF] to-[#F4F8F6] pt-28 pb-14 sm:pt-36 sm:pb-18">
        <div className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/20 pb-3 font-mono-tech text-[10px] tracking-[0.18em] text-[#265E50] uppercase">
            <div className="flex items-center gap-2">
              <Link to="/" className="hover:text-[#0E2821]">
                Home
              </Link>
              <span>/</span>
              <span className="font-semibold text-[#0E2821]">Contact &amp; Enquiries</span>
            </div>
            <span>{SITE_CONFIG.location.toUpperCase()}</span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left Direct Typographic Briefing */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <RevealText
                  as="h1"
                  className="text-page-hero-fluid font-display font-medium tracking-tight text-[#0E2821]"
                >
                  START A CONVERSATION ABOUT YOUR PROPERTY.
                </RevealText>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#173F35] sm:text-lg">
                  Whether you own a property in Hyderabad, oversee an asset from abroad, plan to
                  buy, sell, or lease, or provide maintenance services, choose a preset path or
                  compose an enquiry brief directly.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <ActionButton
                  label="Compose Your Enquiry"
                  to="#enquiry-form"
                  variant="forest"
                  trackingLocation="hero-contact"
                />
                <ActionButton
                  label="Select Visitor Journey"
                  to="#journey-switchboard"
                  variant="outline-sage"
                  trackingLocation="hero-contact"
                />
              </div>
            </div>

            {/* Right Instant Emerald Concierge Console */}
            <div className="flex flex-col justify-between border border-[#0E2821] bg-[#173F35] p-6 text-[#FFFFFF] sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/20 pb-3">
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#C2D6CD] uppercase">
                    Direct Enquiry Channel
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#EBF2EE]">
                    {SITE_CONFIG.businessStructure}
                  </span>
                </div>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-4 block break-all font-display text-2xl font-medium text-[#FFFFFF] underline decoration-[#C2D6CD]/50 underline-offset-4 hover:text-[#EBF2EE] sm:text-3xl"
                >
                  {SITE_CONFIG.email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-3 inline-flex items-center gap-1.5 border border-[#FFFFFF]/25 bg-[#0E2821] px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#0E2821]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Copied Official Email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy Official Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 border-t border-[#FFFFFF]/20 pt-5">
                <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                  Instant Enquiry Preset
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {VALID_TABS.map((t) => {
                    const isActive = selectedTab === t;
                    return (
                      <a
                        key={t}
                        href="#enquiry-form"
                        onClick={() => setSelectedTab(t)}
                        className={cn(
                          'border px-3 py-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-colors',
                          isActive
                            ? 'border-[#FFFFFF] bg-[#FFFFFF] font-semibold text-[#0E2821]'
                            : 'border-[#FFFFFF]/25 bg-[#0E2821]/60 text-[#FFFFFF] hover:border-[#FFFFFF]'
                        )}
                      >
                        {t.replace('-', ' ')}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Split Architectural Journey Switchboard */}
      <section
        id="journey-switchboard"
        className="border-b border-[#173F35]/15 bg-[#F4F8F6] py-16 sm:py-22"
      >
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="01"
            title="SELECT YOUR VISITOR JOURNEY."
            description="Choose your profile on the switchboard to preview tailored pathways and pre-configure the enquiry studio below."
            theme="botanical"
            align="split"
          />

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Interactive 7-Profile Switchboard */}
            <div className="lg:col-span-5">
              <div className="divide-y divide-[#173F35]/15 border border-[#173F35]/20 bg-[#FFFFFF]">
                {VISITOR_JOURNEYS.map((journey, idx) => {
                  const active = journey.id === activeJourney.id;
                  return (
                    <motion.button
                      key={journey.id}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      onClick={() => {
                        setActiveJourneyId(journey.id);
                        setSelectedTab(journey.enquiryPreset);
                        trackEvent('journey_select', {
                          label: journey.audience,
                          preset: journey.enquiryPreset,
                        });
                      }}
                      className={cn(
                        'group relative flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors',
                        active ? 'text-[#FFFFFF]' : 'text-[#0E2821] hover:bg-[#EBF2EE]'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="contact-journey-rail"
                          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                          className="absolute inset-0 bg-gradient-to-r from-[#0E2821] to-[#173F35]"
                        />
                      )}
                      <div className="relative z-10 flex items-baseline gap-3.5">
                        <span
                          className={cn(
                            'font-mono-tech text-[11px] font-semibold',
                            active ? 'text-[#C2D6CD]' : 'text-[#265E50]'
                          )}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <p className="font-display text-2xl font-medium">{journey.audience}</p>
                          <p
                            className={cn(
                              'mt-0.5 text-xs',
                              active ? 'text-[#EBF2EE]' : 'text-[#265E50]'
                            )}
                          >
                            &ldquo;{journey.prompt}&rdquo;
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className={cn(
                          'relative z-10 h-4 w-4 shrink-0 transition-transform',
                          active
                            ? 'translate-x-0 text-[#FFFFFF]'
                            : '-translate-x-1 text-[#173F35] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                        )}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Right Animated Journey Dossier */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeJourney.id}
                  initial={{ opacity: 0, y: 14, clipPath: 'inset(0 0 8% 0)' }}
                  animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col justify-between overflow-hidden border border-[#173F35]/20 bg-[#FFFFFF]"
                >
                  <div className="relative aspect-[16/7] overflow-hidden bg-[#0E2821]">
                    <motion.img
                      initial={{ scale: 1.08 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      src={journeyImage.src}
                      alt={journeyImage.alt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E2821]/88 via-[#173F35]/25 to-transparent" />
                    <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between gap-4">
                      <div>
                        <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C2D6CD] uppercase">
                          {activeJourney.audience}
                        </span>
                        <h3 className="mt-1 font-display text-3xl text-[#FFFFFF] sm:text-4xl">
                          &ldquo;{activeJourney.prompt}&rdquo;
                        </h3>
                      </div>
                      <Compass className="hidden h-6 w-6 text-[#C2D6CD] sm:block" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div className="space-y-6">
                      <p className="text-base leading-relaxed text-[#173F35]">
                        {activeJourney.description}
                      </p>

                      <div className="border-t border-[#173F35]/15 pt-5">
                        <p className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#265E50] uppercase">
                          Recommended Resources
                        </p>
                        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {activeJourney.destinations.map((dest, idx) => (
                            <Link
                              key={dest.label}
                              to={dest.to}
                              className={cn(
                                'flex items-center justify-between border px-4 py-3 text-xs font-medium transition-colors',
                                idx % 2 === 0
                                  ? 'border-[#173F35]/20 bg-[#EBF2EE] text-[#0E2821] hover:border-[#173F35]'
                                  : 'border-[#173F35]/20 bg-[#F4F8F6] text-[#0E2821] hover:border-[#173F35]'
                              )}
                            >
                              <span>{dest.label}</span>
                              <ArrowRight className="h-3.5 w-3.5 text-[#173F35]" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#173F35]/15 pt-5">
                      <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#265E50] uppercase">
                        Preset Form: {activeJourney.enquiryPreset.replace('-', ' ')}
                      </span>
                      <a
                        href="#enquiry-form"
                        onClick={() => setSelectedTab(activeJourney.enquiryPreset)}
                        className="inline-flex items-center gap-2 border border-[#173F35] bg-[#173F35] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase transition-all hover:bg-[#0E2821] active:scale-[0.98]"
                      >
                        <span>Compose {activeJourney.audience} Brief</span>
                        <ArrowDown className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </KineticScrollBand>
      </section>

      {/* 2. Advisory Enquiry Studio + Live Green Telemetry Sidebar */}
      <section id="enquiry-form" className="bg-[#FFFFFF] py-16 sm:py-22">
        <KineticScrollBand className="mx-auto max-w-[90rem] 2xl:max-w-[100rem] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            index="02"
            title="COMPOSE YOUR ENQUIRY BRIEF."
            description="Only your name, email, topic, and a short note are required. Expand optional parameters whenever you wish to share more property context."
            theme="botanical"
            align="split"
          />

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Progressive Form Suite */}
            <div className="lg:col-span-7 xl:col-span-8">
              <EnquiryFormSuite
                initialTab={selectedTab}
                initialCategory={categoryParam}
                initialLocality={localityParam}
                initialServices={servicesParam}
                initialPackage={packageParam}
                onPreviewChange={handlePreviewChange}
              />
            </div>

            {/* White & Green Live Telemetry Sidebar */}
            <aside className="space-y-5 lg:col-span-5 xl:col-span-4">
              <div className="border border-[#0E2821] bg-[#0E2821] p-6 text-[#FFFFFF]">
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/20 pb-3.5">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-[#C2D6CD] uppercase">
                    <FileText className="h-3.5 w-3.5" />
                    <span>Live Brief Summary</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <svg className="h-8 w-8 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="rgba(255,255,255,0.18)"
                        strokeWidth="3"
                      />
                      <motion.circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        strokeDasharray="88"
                        initial={false}
                        animate={{
                          strokeDashoffset: 88 - (livePreview.readinessScore / 4) * 88,
                        }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </svg>
                    <span className="bg-[#FFFFFF]/15 px-2 py-0.5 font-mono-tech text-[10px] text-[#FFFFFF]">
                      {livePreview.readinessScore}/4 READY
                    </span>
                  </div>
                </div>

                <dl className="mt-4 space-y-3 text-xs">
                  <div className="flex justify-between gap-4 border-b border-[#FFFFFF]/15 pb-2">
                    <dt className="text-[#C2D6CD]">Enquiry Path</dt>
                    <dd className="text-right font-mono-tech uppercase text-[#FFFFFF]">
                      {livePreview.enquiryMode.replace('-', ' ')}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#FFFFFF]/15 pb-2">
                    <dt className="text-[#C2D6CD]">Contact</dt>
                    <dd className="truncate text-right text-[#FFFFFF]">
                      {livePreview.name || 'Not entered yet'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#FFFFFF]/15 pb-2">
                    <dt className="text-[#C2D6CD]">Locality</dt>
                    <dd className="truncate text-right text-[#FFFFFF]">
                      {livePreview.locality || 'Hyderabad (Optional)'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#C2D6CD]">Asset / Service</dt>
                    <dd className="truncate text-right text-[#FFFFFF]">
                      {livePreview.category || 'General / Optional'}
                    </dd>
                  </div>
                </dl>

                {/* Direct Contact Actions */}
                <div className="mt-5 space-y-3 border-t border-[#FFFFFF]/20 pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C2D6CD]" />
                    <div className="min-w-0 flex-1">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="block break-all text-xs font-medium text-[#FFFFFF] underline decoration-[#C2D6CD]/60 underline-offset-4 hover:text-[#EBF2EE]"
                      >
                        {SITE_CONFIG.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="mt-1.5 inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#C2D6CD] uppercase transition-colors hover:text-[#FFFFFF]"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3 w-3 text-[#FFFFFF]" />
                            <span className="text-[#FFFFFF]">Email Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy Official Email</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C2D6CD]" />
                    <div className="text-xs">
                      <p className="font-medium text-[#FFFFFF]">{SITE_CONFIG.location}</p>
                      <p className="text-[#C2D6CD]">
                        {SITE_CONFIG.businessStructure} · {SITE_CONFIG.businessStage}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* After You Enquire */}
              <div className="border border-[#173F35]/20 bg-[#EBF2EE] p-6">
                <p className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
                  After You Enquire
                </p>
                <div className="mt-4 space-y-4">
                  {NEXT_STEPS.map((item) => (
                    <div key={item.code} className="flex items-start gap-3">
                      <span className="font-mono-tech text-xs font-semibold text-[#173F35]">
                        {item.code}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-[#0E2821]">{item.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#173F35]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Platform Pathway */}
              <div className="border border-[#173F35]/25 bg-[#F4F8F6] p-6">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#173F35] uppercase">
                  <ShieldCheck className="h-4 w-4 text-[#173F35]" />
                  <span>Main Business Platform</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#265E50]">
                  Proceed to the main SD Consulting business website or initiate onboarding directly.
                </p>
                <div className="mt-4">
                  <ActionButton
                    label="Manage Your Property"
                    externalMainSite
                    variant="forest"
                    className="w-full"
                    trackingLocation="contact-sidebar"
                  />
                </div>
              </div>
            </aside>
          </div>
        </KineticScrollBand>
      </section>
    </div>
  );
};
