import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import {
  Check,
  Compass,
  Copy,
  FileText,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  EnquiryFormSuite,
  type EnquiryLivePreview,
} from '@/components/forms/EnquiryFormSuite';
import { ActionButton } from '@/components/animations/ActionButton';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { SITE_CONFIG } from '@/config/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { cn } from '@/lib/utils';
import type { ArchitecturalImageKey, EnquiryTab } from '@/types';

const VALID_TABS: EnquiryTab[] = ['general', 'property-management', 'consultancy', 'vendor'];

const MODE_SPOTLIGHT: Record<
  EnquiryTab,
  {
    code: string;
    label: string;
    tagline: string;
    imageKey: ArchitecturalImageKey;
    focusNote: string;
  }
> = {
  general: {
    code: 'PATH // 01',
    label: 'General Advisory',
    tagline: 'Open Consultation & Scope Mapping',
    imageKey: 'heroVilla',
    focusNote:
      'Share your broad objectives in Hyderabad and we will route your brief to the right stewardship or advisory desk.',
  },
  'property-management': {
    code: 'PATH // 02',
    label: 'Property Management',
    tagline: 'Stewardship, Leasing & NRI Oversight',
    imageKey: 'residentialApartments',
    focusNote:
      'Built for local landlords and overseas NRI owners seeking documented inspections, tenant coordination, and monthly reporting.',
  },
  consultancy: {
    code: 'PATH // 03',
    label: 'Real Estate Consultancy',
    tagline: 'Acquisition, Disposition & Leasing',
    imageKey: 'commercialTower',
    focusNote:
      'Structured shortlisting, site visits, and balanced asset comparison across Hyderabad’s key growth corridors.',
  },
  vendor: {
    code: 'PATH // 04',
    label: 'Vendor Network',
    tagline: 'Maintenance & Specialist Trades',
    imageKey: 'industrialWarehouse',
    focusNote:
      'Register your technical, civil, electrical, or property upkeep capabilities for supervised site assignments.',
  },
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
    title: 'Compose Your Enquiry Brief | SD Consulting Hyderabad',
    description:
      'Compose a structured property management or real estate consultancy enquiry brief with SD Consulting in Hyderabad.',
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
  const [activeStage, setActiveStage] = useState<number>(0);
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

  // GPU-composited ambient spotlight following pointer smoothly
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(25);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(650px circle at ${smoothX}% ${smoothY}%, rgba(167, 123, 79, 0.16), transparent 65%)`;

  useEffect(() => {
    if (tabParam && VALID_TABS.includes(tabParam)) {
      setSelectedTab(tabParam);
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

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
      pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
    }
  };

  const activeMode = MODE_SPOTLIGHT[livePreview.enquiryMode] ?? MODE_SPOTLIGHT.general;
  const activePhoto = ARCHITECTURAL_IMAGES[activeMode.imageKey];

  return (
    <div
      onMouseMove={handlePointerMove}
      className="relative min-h-screen overflow-hidden bg-[#081612] text-[#FFFFFF]"
    >
      {/* Dynamic Interactive Spotlight & Architectural Blueprint Grid */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none fixed inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(244, 240, 230, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 240, 230, 0.04) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      {/* Slow Floating Ambient Botanical Glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.52, 0.35],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 right-[8%] z-0 h-[32rem] w-[32rem] rounded-full bg-[#173F35]/50 blur-[120px]"
      />

      {/* Self-Drawing Architectural Elevation SVG Overlay */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-20 z-0 h-[28rem] w-full opacity-25"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 0 320 L 280 320 L 340 240 L 820 240 L 880 140 L 1440 140"
          stroke="#A77B4F"
          strokeWidth="1"
          strokeDasharray="1700"
          initial={{ strokeDashoffset: 1700, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 0 380 L 520 380 L 590 290 L 1160 290 L 1220 200 L 1440 200"
          stroke="#C2D6CD"
          strokeWidth="0.75"
          strokeDasharray="1700"
          initial={{ strokeDashoffset: 1700, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 0.7 }}
          transition={{ duration: 2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Main Studio Container */}
      <section
        id="enquiry-form"
        className="relative z-10 mx-auto max-w-[96rem] px-4 pt-28 pb-20 sm:px-6 sm:pt-34 sm:pb-24 lg:px-8"
      >
        {/* Choreographed Editorial Header */}
        <div className="mb-10 border-b border-[#FFFFFF]/15 pb-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-page-hero-fluid font-display font-medium tracking-tight text-[#FFFFFF]"
              >
                COMPOSE YOUR{' '}
                <span className="relative inline-block text-[#D9B68C]">
                  ENQUIRY BRIEF.
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: 'left center' }}
                    className="absolute right-0 -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[#A77B4F] via-[#E8CFA9] to-transparent"
                  />
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm leading-relaxed text-[#D8E7E0] sm:text-base lg:col-span-4"
            >
              Only your name, email, topic, and a short note are required. Expand optional
              parameters whenever you wish to share more property context.
            </motion.p>
          </div>
        </div>

        {/* Interactive Dual-Canvas Workbench */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT 5 COLUMNS: Morphing Architectural Dossier & Live Telemetry */}
          <motion.aside
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:sticky lg:top-24 lg:col-span-5"
          >
            {/* Morphing Mode Plate + Live Telemetry Dossier */}
            <div className="relative overflow-hidden border border-[#A77B4F]/40 bg-[#0C211B]/95 backdrop-blur-md">
              {/* Dynamic Architectural Photo Header synced to active Enquiry Path */}
              <div className="relative aspect-[16/8] overflow-hidden bg-[#071410]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.src}
                    initial={{ clipPath: 'inset(0 0 100% 0)', scale: 1.08, opacity: 0.4 }}
                    animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1, opacity: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      className="h-full w-full object-cover opacity-80"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C211B] via-[#0C211B]/45 to-transparent" />

                <div className="absolute top-3.5 right-4 left-4 flex items-center justify-between">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeMode.code}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.25 }}
                      className="border border-[#A77B4F]/50 bg-[#081612]/85 px-2.5 py-1 font-mono-tech text-[0.6875rem] tracking-[0.16em] text-[#E8CFA9] uppercase backdrop-blur-sm"
                    >
                      {activeMode.code}
                    </motion.span>
                  </AnimatePresence>
                  <Compass className="h-4 w-4 text-[#D9B68C]" />
                </div>

                <div className="absolute right-5 bottom-4 left-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMode.label}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="font-mono-tech text-[0.6875rem] tracking-[0.18em] text-[#C2D6CD] uppercase">
                        {activeMode.tagline}
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-medium text-[#FFFFFF] sm:text-3xl">
                        {activeMode.label}
                      </h2>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Dossier Body */}
              <div className="p-6 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeMode.focusNote}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="border-l-2 border-[#A77B4F] pl-3.5 text-xs leading-relaxed text-[#D8E7E0] sm:text-sm"
                  >
                    {activeMode.focusNote}
                  </motion.p>
                </AnimatePresence>

                {/* Live Readiness Dial & Specification Sheet */}
                <div className="mt-6 border border-[#FFFFFF]/12 bg-[#081612]/80 p-5">
                  <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 pb-3.5">
                    <div className="flex items-center gap-2 font-mono-tech text-[0.6875rem] tracking-[0.18em] text-[#D9B68C] uppercase">
                      <FileText className="h-4 w-4" />
                      <span>Live Brief Dossier</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <svg className="h-9 w-9 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                        <circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="rgba(255,255,255,0.14)"
                          strokeWidth="3"
                        />
                        <motion.circle
                          cx="18"
                          cy="18"
                          r="14"
                          fill="none"
                          stroke="#A77B4F"
                          strokeWidth="3"
                          strokeDasharray="88"
                          initial={false}
                          animate={{
                            strokeDashoffset: 88 - (livePreview.readinessScore / 4) * 88,
                          }}
                          transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                        />
                      </svg>
                      <span className="bg-[#173F35] px-2.5 py-1 font-mono-tech text-[0.6875rem] font-semibold text-[#FFFFFF]">
                        {livePreview.readinessScore}/4 READY
                      </span>
                    </div>
                  </div>

                  {/* Animated 4-pip milestone bar */}
                  <div className="mt-3.5 grid grid-cols-4 gap-1.5">
                    {[0, 1, 2, 3].map((pip) => {
                      const filled = pip < livePreview.readinessScore;
                      return (
                        <motion.div
                          key={pip}
                          animate={{
                            backgroundColor: filled ? '#A77B4F' : 'rgba(255,255,255,0.12)',
                            scaleY: filled ? 1 : 0.75,
                          }}
                          transition={{ duration: 0.3 }}
                          className="h-1.5 w-full"
                        />
                      );
                    })}
                  </div>

                  <dl className="mt-4 space-y-2.5 text-xs sm:text-sm">
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#FFFFFF]/10 pb-2">
                      <dt className="text-[#C2D6CD]">Selected Path</dt>
                      <dd className="font-mono-tech text-xs font-semibold text-[#E8CFA9] uppercase">
                        {livePreview.enquiryMode.replace('-', ' ')}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#FFFFFF]/10 pb-2">
                      <dt className="text-[#C2D6CD]">Sender</dt>
                      <dd className="truncate text-right font-medium text-[#FFFFFF]">
                        {livePreview.name || 'Awaiting name...'}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#FFFFFF]/10 pb-2">
                      <dt className="text-[#C2D6CD]">Locality</dt>
                      <dd className="truncate text-right text-[#FFFFFF]">
                        {livePreview.locality || 'Hyderabad (Optional)'}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-[#C2D6CD]">Asset Scope</dt>
                      <dd className="truncate text-right text-[#FFFFFF]">
                        {livePreview.category || 'General / Optional'}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Direct Contact Actions */}
                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#FFFFFF]/12 pt-5 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B68C]" />
                    <div className="min-w-0">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="block break-all text-xs font-medium text-[#FFFFFF] underline decoration-[#A77B4F]/60 underline-offset-4 hover:text-[#E8CFA9]"
                      >
                        {SITE_CONFIG.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="mt-2 inline-flex items-center gap-1.5 border border-[#173F35] bg-[#173F35] px-2.5 py-1 font-mono-tech text-[0.6875rem] font-semibold tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#173F35]"
                      >
                        <AnimatePresence mode="wait">
                          {copiedEmail ? (
                            <motion.span
                              key="copied"
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Check className="h-3 w-3" />
                              <span>Copied</span>
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Copy className="h-3 w-3" />
                              <span>Copy Email</span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B68C]" />
                    <div className="text-xs">
                      <p className="font-medium text-[#FFFFFF]">{SITE_CONFIG.location}</p>
                      <p className="mt-0.5 text-[#C2D6CD]">{SITE_CONFIG.businessStructure}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive 3-Stage Follow-Up Strip + Platform Button */}
            <div className="border border-[#FFFFFF]/15 bg-[#0C211B]/90 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <p className="font-mono-tech text-[0.6875rem] font-semibold tracking-[0.2em] text-[#D9B68C] uppercase">
                  Dispatch Workflow
                </p>
                <ShieldCheck className="h-4 w-4 text-[#A77B4F]" />
              </div>

              <div className="mt-4 space-y-2">
                {NEXT_STEPS.map((item, idx) => {
                  const active = activeStage === idx;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onMouseEnter={() => setActiveStage(idx)}
                      onClick={() => setActiveStage(idx)}
                      className={cn(
                        'relative block w-full overflow-hidden border p-3.5 text-left transition-colors duration-200',
                        active
                          ? 'border-[#A77B4F]/65 text-[#FFFFFF]'
                          : 'border-[#FFFFFF]/10 bg-[#081612]/60 text-[#C2D6CD] hover:border-[#FFFFFF]/25'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="contact-dispatch-stage"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 bg-[#173F35]"
                        />
                      )}
                      <div className="relative z-10 flex items-start gap-3">
                        <span
                          className={cn(
                            'font-mono-tech text-xs font-semibold',
                            active ? 'text-[#E8CFA9]' : 'text-[#A77B4F]'
                          )}
                        >
                          {item.code}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-[#FFFFFF]">{item.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#D8E7E0]">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-[#FFFFFF]/12 pt-5">
                <ActionButton
                  label="Manage Your Property"
                  externalMainSite
                  variant="white"
                  className="w-full"
                  trackingLocation="contact-sidebar"
                />
              </div>
            </div>
          </motion.aside>

          {/* RIGHT 7 COLUMNS: Kinetic Editorial Form Studio */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-7"
          >
            {/* Architectural Corner Registration Marks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-2 z-20 h-5 w-5 border-t-2 border-l-2 border-[#A77B4F]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -right-2 z-20 h-5 w-5 border-t-2 border-r-2 border-[#A77B4F]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -left-2 z-20 h-5 w-5 border-b-2 border-l-2 border-[#A77B4F]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -bottom-2 z-20 h-5 w-5 border-r-2 border-b-2 border-[#A77B4F]"
            />

            <div className="border border-[#A77B4F]/35 bg-[#FFFFFF] shadow-[0_32px_90px_rgba(3,10,8,0.55)]">
              <EnquiryFormSuite
                initialTab={selectedTab}
                initialCategory={categoryParam}
                initialLocality={localityParam}
                initialServices={servicesParam}
                initialPackage={packageParam}
                onPreviewChange={handlePreviewChange}
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
