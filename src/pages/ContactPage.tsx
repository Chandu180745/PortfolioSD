import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  Compass,
  Copy,
  FileText,
  Globe2,
  KeyRound,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  EnquiryFormSuite,
  type EnquiryLivePreview,
  type QuickPresetPayload,
} from '@/components/forms/EnquiryFormSuite';
import { ActionButton } from '@/components/animations/ActionButton';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { SITE_CONFIG } from '@/config/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { cn } from '@/lib/utils';
import type { ArchitecturalImageKey, EnquiryTab } from '@/types';

const VALID_TABS: EnquiryTab[] = ['general', 'property-management', 'consultancy'];

const DESK_PORTALS: {
  id: EnquiryTab;
  code: string;
  title: string;
  shortTitle: string;
  tag: string;
  summary: string;
  imageKey: ArchitecturalImageKey;
  accentHex: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'general',
    code: '01',
    title: 'General Enquiry Desk',
    shortTitle: 'General',
    tag: 'Open Consultation · NRI Scheduling',
    summary: 'Broad property questions, overseas time-zone sync, or mixed practice requests.',
    imageKey: 'heroVilla',
    accentHex: '#A77B4F',
    icon: MessageSquare,
  },
  {
    id: 'property-management',
    code: '02',
    title: 'Property Management Studio',
    shortTitle: 'Management',
    tag: '4 Sectors · Stewardship & Leasing',
    summary: 'Sector-specific onboarding across Residential, Commercial, Industrial & Land.',
    imageKey: 'residentialApartments',
    accentHex: '#265E50',
    icon: ShieldCheck,
  },
  {
    id: 'consultancy',
    code: '03',
    title: 'Real Estate Consultancy Desk',
    shortTitle: 'Consultancy',
    tag: '5 Intents · Search, Sale & Evaluation',
    summary: 'Dynamic brief for buying, selling, leasing, or qualitative portfolio comparison.',
    imageKey: 'commercialTower',
    accentHex: '#D9B68C',
    icon: Building2,
  },
];

const QUICK_SCENARIOS: {
  id: string;
  badge: string;
  title: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
  preset: Omit<QuickPresetPayload, 'nonce'>;
}[] = [
  {
    id: 'nri-oversight',
    badge: 'NRI Owners',
    title: 'Overseas Asset Stewardship',
    detail: 'Living abroad — need regular photo inspections, repairs & rent ledger.',
    icon: Globe2,
    preset: {
      mode: 'property-management',
      sector: 'residential',
      residency: 'NRI / Living Overseas',
      scopes: ['Periodic Photo Inspections', 'Rent & Receipt Ledger', 'Approved Repair Supervision'],
    },
  },
  {
    id: 'owner-leasing',
    badge: 'Landlords',
    title: 'Tenant Sourcing & Handover',
    detail: 'Vacant unit or upcoming lease renewal requiring structured screening.',
    icon: KeyRound,
    preset: {
      mode: 'property-management',
      sector: 'residential',
      residency: 'Based in Hyderabad',
      pmOccupancy: 'Vacant — Seeking Tenant',
      scopes: ['Tenant Sourcing & Screening', 'Move-In / Exit Handover Audit', 'Rent & Receipt Ledger'],
    },
  },
  {
    id: 'curated-shortlist',
    badge: 'Buy & Sell',
    title: 'Shortlist & Site Comparison',
    detail: 'Evaluating Hyderabad apartments, villas, commercial units or plots.',
    icon: Compass,
    preset: {
      mode: 'consultancy',
      sector: 'residential',
      consultPurpose: 'Buying',
      scopes: [
        'Curated Property Shortlist',
        'Location & Corridor Comparison',
        'Accompanied Site Visits',
      ],
    },
  },
  {
    id: 'multi-mandate',
    badge: 'Combined Desk',
    title: 'Multi-Property / Mixed Mandate',
    detail: 'Questions spanning commercial spaces, land parcels or overall scope.',
    icon: Layers,
    preset: {
      mode: 'general',
      callerCapacity: 'Multi-Property / Family Office',
      generalDepartment: 'Combined Property Management + Consultancy',
    },
  },
];

const SECTOR_IMAGES: Record<EnquiryLivePreview['sector'], ArchitecturalImageKey> = {
  residential: 'residentialApartments',
  commercial: 'commercialTower',
  industrial: 'industrialWarehouse',
  land: 'landPlots',
};

const DISPATCH_STAGES = [
  {
    code: '01',
    title: 'Structured Intake Sent',
    detail: 'Sliding the bar sends your structured brief straight to sdconsultingadvisory@gmail.com.',
  },
  {
    code: '02',
    title: 'Corridor & Scope Check',
    detail: 'SD Consulting reviews locality fit, property category, occupancy state, or shortlist need.',
  },
  {
    code: '03',
    title: 'Direct Response Aligned',
    detail: 'Written reply, site-walk proposal, or IST / NRI call slot scheduled cleanly.',
  },
] as const;

const COMMITMENT_CARDS = [
  {
    code: '01',
    title: 'Direct Principal Review',
    body: 'Enquiries go directly to SD Consulting—never routed to third-party aggregator panels or external broker pools.',
  },
  {
    code: '02',
    title: 'Clear Practice Boundaries',
    body: 'Inspection observations, shortlisting, and stewardship remain strictly distinct from legal title opinions or yield promises.',
  },
  {
    code: '03',
    title: 'Local & NRI Coordination',
    body: 'Whether meeting in Hyderabad or coordinating across US, UK, Gulf, or APAC time zones, every milestone stays documented.',
  },
] as const;

function getHyderabadTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST Active';
  }
}

export const ContactPage: React.FC = () => {
  useDocumentMeta({
    title: 'Contact SD Consulting Hyderabad | Property Management & Advisory Intake',
    description:
      'Submit a sector-tuned enquiry for General Consultation, Property Management Studio, or Real Estate Consultancy in Hyderabad—dispatched directly to SD Consulting.',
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
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);
  const [quickPreset, setQuickPreset] = useState<QuickPresetPayload | null>(null);
  const [activeStage, setActiveStage] = useState<number>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [hyderabadTime, setHyderabadTime] = useState<string>(() => getHyderabadTime());

  const [livePreview, setLivePreview] = useState<EnquiryLivePreview>({
    enquiryMode: initialTab,
    sector: 'residential',
    name: '',
    email: '',
    enquiryType: '',
    locality: localityParam,
    subDetail: '',
    selectedScopes: [],
    residency: 'Based in Hyderabad',
    readinessScore: 0,
  });

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(20);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 24 });
  const spotlightBg = useMotionTemplate`radial-gradient(720px circle at ${smoothX}% ${smoothY}%, rgba(167, 123, 79, 0.16), transparent 65%)`;

  useEffect(() => {
    if (rawTab && VALID_TABS.includes(rawTab)) {
      setActiveTab(rawTab);
    }
  }, [rawTab]);

  useEffect(() => {
    const clockTimer = window.setInterval(() => {
      setHyderabadTime(getHyderabadTime());
    }, 30000);
    return () => window.clearInterval(clockTimer);
  }, []);

  const handlePreviewChange = useCallback((preview: EnquiryLivePreview) => {
    setLivePreview(preview);
  }, []);

  const handleApplyScenario = (scenario: (typeof QUICK_SCENARIOS)[number]) => {
    setActiveScenarioId(scenario.id);
    setActiveTab(scenario.preset.mode);
    setQuickPreset({
      ...scenario.preset,
      nonce: Date.now(),
    });
  };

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

  const activeDesk = DESK_PORTALS.find((d) => d.id === activeTab) ?? DESK_PORTALS[0];
  const plateImageKey: ArchitecturalImageKey =
    activeTab === 'general' ? activeDesk.imageKey : SECTOR_IMAGES[livePreview.sector];
  const activePhoto = ARCHITECTURAL_IMAGES[plateImageKey];

  const telemetryNodes = [
    { step: '01', label: 'Intake Desk', done: true },
    {
      step: '02',
      label: activeTab === 'general' ? 'Topic & Profile' : 'Sector & Locality',
      done: Boolean(livePreview.subDetail || livePreview.locality),
    },
    {
      step: '03',
      label: 'Client Identity',
      done: Boolean(livePreview.name.trim().length >= 2 && /\S+@\S+\.\S+/.test(livePreview.email)),
    },
    { step: '04', label: 'Ready to Slide', done: livePreview.readinessScore >= 4 },
  ];

  return (
    <div
      onMouseMove={handlePointerMove}
      className="relative min-h-screen overflow-hidden bg-[#081612] text-[#FFFFFF]"
    >
      {/* Interactive Atmospheric Spotlight & Elevation Grid */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none fixed inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(244, 240, 230, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 240, 230, 0.04) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      {/* Main Dynamic Intake Atelier Container */}
      <section
        id="enquiry-form"
        className="relative z-10 mx-auto max-w-[96rem] px-4 pt-28 pb-16 sm:px-6 sm:pt-34 sm:pb-20 lg:px-8"
      >
        {/* Breadcrumb + Live Hyderabad Office Clock */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#FFFFFF]/15 pb-3 font-mono-tech text-[0.6875rem] tracking-[0.18em] text-[#C2D6CD] uppercase">
          <div className="flex items-center gap-2">
            <Link to="/" className="transition-colors hover:text-[#FFFFFF]">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#FFFFFF]">Contact &amp; Specialised Desks</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#E8CFA9]">
              <Clock className="h-3.5 w-3.5 text-[#A77B4F]" />
              <span>Hyderabad IST · {hyderabadTime}</span>
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              <span>Direct Relay Ready</span>
            </span>
          </div>
        </div>

        {/* Asymmetric Editorial Opening Header */}
        <div className="grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-page-hero-fluid font-display font-medium tracking-tight text-[#FFFFFF]"
            >
              DIRECT DISPATCH.{' '}
              <span className="relative inline-block text-[#D9B68C]">
                DYNAMIC BRIEF STUDIO.
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left center' }}
                  className="absolute right-0 -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[#A77B4F] via-[#E8CFA9] to-transparent"
                />
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="text-sm leading-relaxed text-[#D8E7E0] sm:text-base lg:col-span-4"
          >
            Pick a quick scenario below or choose a desk. Every completed brief slides straight to{' '}
            <strong className="font-medium text-[#FFFFFF]">{SITE_CONFIG.email}</strong> without
            opening a mail app.
          </motion.p>
        </div>

        {/* DYNAMIC SCENARIO QUICK-START STRIP */}
        <div className="mb-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] tracking-[0.2em] text-[#C2D6CD] uppercase">
            <span>Quick-Tune Your Form By Scenario</span>
            <span className="text-[#E8CFA9]">One-tap parameter auto-fill</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {QUICK_SCENARIOS.map((sc) => {
              const Icon = sc.icon;
              const isSelected = activeScenarioId === sc.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleApplyScenario(sc)}
                  className={cn(
                    'group relative flex flex-col justify-between overflow-hidden border p-4 text-left transition-all duration-200',
                    isSelected
                      ? 'border-[#D9B68C] bg-[#13352B] shadow-[0_14px_34px_rgba(3,10,8,0.45)]'
                      : 'border-[#FFFFFF]/15 bg-[#0D231C]/85 hover:border-[#A77B4F]/60 hover:bg-[#112C23]'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="contact-scenario-active"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute right-0 bottom-0 left-0 h-[3px] bg-[#D9B68C]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        'font-mono-tech text-[9px] font-semibold tracking-[0.18em] uppercase',
                        isSelected ? 'text-[#E8CFA9]' : 'text-[#A77B4F]'
                      )}
                    >
                      {sc.badge}
                    </span>
                    <Icon
                      className={cn(
                        'h-4 w-4 transition-transform duration-200 group-hover:scale-110',
                        isSelected ? 'text-[#FFFFFF]' : 'text-[#C2D6CD]'
                      )}
                    />
                  </div>
                  <h2 className="mt-2 font-display text-xl font-medium text-[#FFFFFF]">
                    {sc.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#D8E7E0]/85">{sc.detail}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* =====================================================
            SEAMLESS UNIFIED ARCHITECTURAL STUDIO FRAME
           ===================================================== */}
        <div className="relative border border-[#A77B4F]/45 bg-[#0D231C] shadow-[0_32px_90px_rgba(3,10,8,0.6)]">
          {/* Corner Blueprint Registration Marks */}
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

          {/* BAND 0: Live 4-Node Mandate Readiness Rail */}
          <div className="grid grid-cols-2 divide-y divide-[#FFFFFF]/10 border-b border-[#A77B4F]/30 bg-[#091A15] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {telemetryNodes.map((node) => (
              <div
                key={node.step}
                className="flex items-center justify-between gap-2 px-4 py-2.5 sm:px-5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      'flex h-5 w-5 items-center justify-center border font-mono-tech text-[9px] font-semibold transition-colors',
                      node.done
                        ? 'border-[#D9B68C] bg-[#D9B68C] text-[#081612]'
                        : 'border-[#FFFFFF]/20 bg-[#0D231C] text-[#C2D6CD]'
                    )}
                  >
                    {node.done ? <Check className="h-3 w-3 stroke-[2.5]" /> : node.step}
                  </span>
                  <span
                    className={cn(
                      'font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-colors',
                      node.done ? 'font-semibold text-[#FFFFFF]' : 'text-[#C2D6CD]/75'
                    )}
                  >
                    {node.label}
                  </span>
                </div>
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full transition-colors',
                    node.done ? 'bg-emerald-400' : 'bg-[#FFFFFF]/15'
                  )}
                />
              </div>
            ))}
          </div>

          {/* BAND 1: Seamless 3-Desk Command Header (Animated Active Indicator) */}
          <div
            role="tablist"
            aria-label="Specialised Enquiry Desks"
            className="grid grid-cols-1 divide-y divide-[#FFFFFF]/12 border-b border-[#A77B4F]/35 lg:grid-cols-3 lg:divide-x lg:divide-y-0"
          >
            {DESK_PORTALS.map((desk) => {
              const Icon = desk.icon;
              const selected = activeTab === desk.id;
              return (
                <button
                  key={desk.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => {
                    setActiveTab(desk.id);
                    setActiveScenarioId(null);
                  }}
                  className={cn(
                    'group relative flex flex-col justify-between overflow-hidden p-5 text-left transition-colors duration-200 sm:p-6',
                    selected ? 'text-[#0E2821]' : 'bg-[#0D231C] text-[#FFFFFF] hover:bg-[#122F26]'
                  )}
                >
                  {selected && (
                    <motion.span
                      layoutId="contact-desk-highlight"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#FFFFFF]"
                    />
                  )}
                  {selected && (
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: desk.accentHex }}
                      className="absolute right-0 bottom-0 left-0 z-10 h-[3px]"
                    />
                  )}

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'font-mono-tech text-[10px] font-semibold tracking-[0.2em] uppercase',
                          selected ? 'text-[#A77B4F]' : 'text-[#D9B68C]'
                        )}
                      >
                        DESK {desk.code}
                      </span>
                      <div className="flex items-center gap-2">
                        <Icon
                          className={cn(
                            'h-4 w-4 transition-transform group-hover:scale-110',
                            selected ? 'text-[#173F35]' : 'text-[#C2D6CD]'
                          )}
                        />
                        <ArrowRight
                          className={cn(
                            'h-3.5 w-3.5 transition-transform',
                            selected
                              ? 'translate-x-0.5 text-[#0E2821]'
                              : 'text-[#FFFFFF]/40 group-hover:translate-x-0.5'
                          )}
                        />
                      </div>
                    </div>

                    <h2 className="mt-2.5 font-display text-2xl font-medium sm:text-[1.7rem]">
                      {desk.title}
                    </h2>
                    <p
                      className={cn(
                        'mt-1.5 text-xs leading-relaxed',
                        selected ? 'text-[#173F35]' : 'text-[#D8E7E0]/85'
                      )}
                    >
                      {desk.summary}
                    </p>
                  </div>

                  <div
                    className={cn(
                      'relative z-10 mt-4 border-t pt-2.5 font-mono-tech text-[9px] font-semibold tracking-[0.16em] uppercase',
                      selected
                        ? 'border-[#173F35]/15 text-[#265E50]'
                        : 'border-[#FFFFFF]/12 text-[#C2D6CD]'
                    )}
                  >
                    {desk.tag}
                  </div>
                </button>
              );
            })}
          </div>

          {/* BAND 2: Height-Locked Equal-Stretch Form + Live Transmittal Pass */}
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* LEFT 8 COLS: Pure Ivory Dynamic Form Panel */}
            <div className="flex flex-col bg-[#FFFFFF] lg:col-span-8">
              <EnquiryFormSuite
                activeTab={activeTab}
                onTabChange={(next) => {
                  setActiveTab(next);
                  setActiveScenarioId(null);
                }}
                initialCategory={categoryParam}
                initialLocality={localityParam}
                initialServices={servicesParam}
                initialPackage={packageParam}
                quickPreset={quickPreset}
                onPreviewChange={handlePreviewChange}
              />
            </div>

            {/* RIGHT 4 COLS: Live Transmittal Pass & Direct Mailbox Conduit */}
            <aside className="flex flex-col justify-between divide-y divide-[#FFFFFF]/12 border-t border-[#A77B4F]/30 bg-[#0D231C] lg:col-span-4 lg:border-t-0 lg:border-l">
              {/* Block 1: Dynamic Sector Architectural Plate */}
              <div className="relative aspect-[16/8] overflow-hidden bg-[#071410]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.src}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    initial={{ opacity: 0.35, scale: 1.06 }}
                    animate={{ opacity: 0.85, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D231C] via-[#0D231C]/45 to-transparent" />

                <div className="absolute top-3.5 right-4 left-4 flex items-center justify-between">
                  <span className="border border-[#A77B4F]/60 bg-[#081612]/90 px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.18em] text-[#E8CFA9] uppercase">
                    {activeTab === 'general'
                      ? 'GENERAL DESK'
                      : `${livePreview.sector.toUpperCase()} SECTOR`}
                  </span>
                  <Compass className="h-4 w-4 text-[#D9B68C]" />
                </div>

                <div className="absolute right-4 bottom-3.5 left-4">
                  <h3 className="font-display text-2xl font-medium text-[#FFFFFF]">
                    {activeDesk.title}
                  </h3>
                </div>
              </div>

              {/* Block 2: Live Transmittal Envelope & Readiness Gauge */}
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 pb-3">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-[#D9B68C] uppercase">
                    <FileText className="h-4 w-4" />
                    <span>Live Transmittal Pass</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="h-8 w-8 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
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
                        stroke={livePreview.readinessScore >= 4 ? '#34D399' : '#D9B68C'}
                        strokeWidth="3"
                        strokeDasharray="88"
                        initial={false}
                        animate={{
                          strokeDashoffset: 88 - (livePreview.readinessScore / 4) * 88,
                        }}
                        transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                      />
                    </svg>
                    <span
                      className={cn(
                        'px-2 py-1 font-mono-tech text-[10px] font-semibold uppercase',
                        livePreview.readinessScore >= 4
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-[#173F35] text-[#FFFFFF]'
                      )}
                    >
                      {livePreview.readinessScore >= 4
                        ? 'READY TO SEND'
                        : `${livePreview.readinessScore}/4 FILLED`}
                    </span>
                  </div>
                </div>

                {/* Direct Relay Destination Badge */}
                <div className="mt-4 flex items-center justify-between gap-2 border border-[#A77B4F]/35 bg-[#081612] px-3 py-2">
                  <span className="flex items-center gap-1.5 font-mono-tech text-[9px] tracking-[0.15em] text-[#C2D6CD] uppercase">
                    <Send className="h-3 w-3 text-[#D9B68C]" />
                    <span>Direct Inbox</span>
                  </span>
                  <span className="truncate font-mono-tech text-[10px] font-semibold text-[#E8CFA9]">
                    {SITE_CONFIG.email}
                  </span>
                </div>

                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#FFFFFF]/10 pb-2">
                    <dt className="text-[#C2D6CD]">Focus / Sector</dt>
                    <dd className="truncate text-right font-mono-tech font-semibold text-[#E8CFA9] uppercase">
                      {livePreview.subDetail || livePreview.sector}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#FFFFFF]/10 pb-2">
                    <dt className="text-[#C2D6CD]">Client / Owner</dt>
                    <dd className="truncate text-right font-medium text-[#FFFFFF]">
                      {livePreview.name || 'Awaiting name...'}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#FFFFFF]/10 pb-2">
                    <dt className="text-[#C2D6CD]">Residency / Mode</dt>
                    <dd className="truncate text-right text-[#FFFFFF]">{livePreview.residency}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[#C2D6CD]">Locality Context</dt>
                    <dd className="truncate text-right text-[#FFFFFF]">
                      {livePreview.locality || 'Hyderabad (Optional)'}
                    </dd>
                  </div>
                </dl>

                {livePreview.selectedScopes.length > 0 && (
                  <div className="mt-4 border-t border-[#FFFFFF]/12 pt-3">
                    <span className="block font-mono-tech text-[9px] tracking-[0.16em] text-[#C2D6CD] uppercase">
                      Queued Modules ({livePreview.selectedScopes.length})
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {livePreview.selectedScopes.map((sc) => (
                        <span
                          key={sc}
                          className="border border-[#FFFFFF]/15 bg-[#081612] px-2 py-1 font-mono-tech text-[9px] text-[#E8CFA9]"
                        >
                          {sc}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Block 3: Direct Channel & Hyderabad Base */}
              <div className="bg-[#0A1D17] p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center gap-2 break-all text-xs font-medium text-[#FFFFFF]">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#D9B68C]" />
                      <span>{SITE_CONFIG.email}</span>
                    </div>
                    <p className="flex items-center gap-2 text-[11px] text-[#C2D6CD]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#A77B4F]" />
                      <span>{SITE_CONFIG.location}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 border border-[#FFFFFF]/25 bg-[#173F35] px-2.5 py-1.5 font-mono-tech text-[9px] font-semibold tracking-wider text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#0E2821]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3" />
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
              </div>

              {/* Block 4: Pinned Bottom Dispatch Roadmap + Platform Link */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between pb-3">
                    <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#D9B68C] uppercase">
                      Dispatch Workflow
                    </span>
                    <ShieldCheck className="h-4 w-4 text-[#A77B4F]" />
                  </div>

                  <div className="space-y-2">
                    {DISPATCH_STAGES.map((item, idx) => {
                      const active = activeStage === idx;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          onMouseEnter={() => setActiveStage(idx)}
                          onClick={() => setActiveStage(idx)}
                          className={cn(
                            'block w-full border p-3 text-left transition-colors',
                            active
                              ? 'border-[#A77B4F]/70 bg-[#173F35] text-[#FFFFFF]'
                              : 'border-[#FFFFFF]/10 bg-[#081612]/70 text-[#C2D6CD] hover:border-[#FFFFFF]/25'
                          )}
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              className={cn(
                                'font-mono-tech text-[10px] font-semibold',
                                active ? 'text-[#E8CFA9]' : 'text-[#A77B4F]'
                              )}
                            >
                              {item.code}
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-[#FFFFFF]">{item.title}</p>
                              <p className="mt-0.5 text-[11px] leading-relaxed text-[#D8E7E0]">
                                {item.detail}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 pt-2">
                  <ActionButton
                    label="Manage Your Property"
                    externalMainSite
                    variant="white"
                    className="w-full"
                    trackingLocation="contact-sidebar"
                  />
                </div>
              </div>
            </aside>
          </div>

          {/* BAND 3: Flush Connected 3-Column Practice Standards Base */}
          <div className="grid grid-cols-1 divide-y divide-[#FFFFFF]/12 border-t border-[#A77B4F]/35 bg-[#081612] md:grid-cols-3 md:divide-x md:divide-y-0">
            {COMMITMENT_CARDS.map((card) => (
              <div key={card.code} className="p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 pb-2.5">
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#D9B68C] uppercase">
                    Intake Standard {card.code}
                  </span>
                  <ShieldCheck className="h-3.5 w-3.5 text-[#A77B4F]" />
                </div>
                <h3 className="mt-3.5 font-display text-xl font-medium text-[#FFFFFF] sm:text-2xl">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D8E7E0]">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
