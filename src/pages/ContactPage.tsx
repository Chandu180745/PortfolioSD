import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Check,
  Compass,
  Copy,
  FileText,
  Mail,
  MapPin,
  MessageSquare,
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

const VALID_TABS: EnquiryTab[] = ['general', 'property-management', 'consultancy'];

const DESK_PORTALS: {
  id: EnquiryTab;
  code: string;
  title: string;
  tag: string;
  summary: string;
  imageKey: ArchitecturalImageKey;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'general',
    code: '01',
    title: 'General Enquiry Desk',
    tag: 'Open Consultation · NRI Scheduling',
    summary: 'Broad property questions, time-zone sync, or combined management & advisory needs.',
    imageKey: 'heroVilla',
    icon: MessageSquare,
  },
  {
    id: 'property-management',
    code: '02',
    title: 'Property Management Studio',
    tag: '4 Sectors · Stewardship & Leasing',
    summary: 'Sector-specific onboarding across Residential, Commercial, Industrial & Land assets.',
    imageKey: 'residentialApartments',
    icon: ShieldCheck,
  },
  {
    id: 'consultancy',
    code: '03',
    title: 'Real Estate Consultancy Desk',
    tag: '5 Intents · Search, Sale & Evaluation',
    summary: 'Dynamic brief for buying, selling, leasing, or qualitative portfolio comparison.',
    imageKey: 'commercialTower',
    icon: Building2,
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
    title: 'Structured Intake Logged',
    detail: 'Your desk selection, asset sector, and locality context arrive cleanly indexed.',
  },
  {
    code: '02',
    title: 'Practice & Locality Check',
    detail: 'SD Consulting verifies corridor coverage, occupancy status, or shortlist feasibility.',
  },
  {
    code: '03',
    title: 'Direct Follow-Up',
    detail: 'Written initial response, site inspection schedule, or call window aligned to you.',
  },
] as const;

const COMMITMENT_CARDS = [
  {
    code: '01',
    title: 'Direct Principal Review',
    body: 'Enquiries are evaluated directly by SD Consulting—never routed to third-party aggregator panels or external broker pools.',
  },
  {
    code: '02',
    title: 'Clear Practice Boundaries',
    body: 'Inspection observations, shortlisting, and stewardship are kept strictly distinct from legal title opinions or financial return promises.',
  },
  {
    code: '03',
    title: 'Built For Local & NRI Owners',
    body: 'Whether walking in locally across Hyderabad or coordinating across US, UK, Gulf, or APAC time zones, every step stays documented.',
  },
] as const;

export const ContactPage: React.FC = () => {
  useDocumentMeta({
    title: 'Specialised Intake Desks | Contact SD Consulting Hyderabad',
    description:
      'Choose General Enquiry, Property Management Studio, or Real Estate Consultancy Desk with sector-tuned dynamic forms for Hyderabad properties.',
    canonicalPath: '/contact',
  });

  const [searchParams] = useSearchParams();
  const rawTab = searchParams.get('tab') as EnquiryTab | null;
  const initialTab: EnquiryTab = rawTab && VALID_TABS.includes(rawTab) ? rawTab : 'general';
  const categoryParam = searchParams.get('category') || '';
  const localityParam = searchParams.get('locality') || '';
  const servicesParam = searchParams.get('services') || '';
  const packageParam = searchParams.get('package') || '';

  const [activeTab, setActiveTab] = useState<EnquiryTab>(initialTab);
  const [activeStage, setActiveStage] = useState<number>(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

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

  const activeDesk = DESK_PORTALS.find((d) => d.id === activeTab) ?? DESK_PORTALS[0];
  const plateImageKey: ArchitecturalImageKey =
    activeTab === 'general' ? activeDesk.imageKey : SECTOR_IMAGES[livePreview.sector];
  const activePhoto = ARCHITECTURAL_IMAGES[plateImageKey];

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

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 z-0 h-[24rem] w-full opacity-25"
        viewBox="0 0 1440 380"
        fill="none"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 0 300 L 300 300 L 360 220 L 900 220 L 970 120 L 1440 120"
          stroke="#A77B4F"
          strokeWidth="1"
          strokeDasharray="1700"
          initial={{ strokeDashoffset: 1700, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Main Command Workspace */}
      <section
        id="enquiry-form"
        className="relative z-10 mx-auto max-w-[96rem] px-4 pt-28 pb-16 sm:px-6 sm:pt-34 sm:pb-20 lg:px-8"
      >
        {/* Clean Breadcrumb Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[#FFFFFF]/15 pb-3 font-mono-tech text-[0.6875rem] tracking-[0.18em] text-[#C2D6CD] uppercase">
          <div className="flex items-center gap-2">
            <Link to="/" className="transition-colors hover:text-[#FFFFFF]">
              Home
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#FFFFFF]">Contact &amp; Specialised Desks</span>
          </div>
          <span>HYDERABAD · TELANGANA</span>
        </div>

        {/* Asymmetric Editorial Opening Header (No Small Eyebrow Above Main H1) */}
        <div className="grid grid-cols-1 items-end gap-6 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-page-hero-fluid font-display font-medium tracking-tight text-[#FFFFFF]"
            >
              DIRECT DISPATCH.{' '}
              <span className="relative inline-block text-[#D9B68C]">
                THREE SPECIALISED DESKS.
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
            Select the dedicated intake desk below. Each path opens a tailored, dynamic brief tuned
            to your exact sector and objective in Hyderabad.
          </motion.p>
        </div>

        {/* Architectural 3-Desk Interactive Selector Dock */}
        <div
          role="tablist"
          aria-label="Specialised Enquiry Desks"
          className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-3"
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
                onClick={() => setActiveTab(desk.id)}
                className={cn(
                  'group relative flex flex-col justify-between border p-5 text-left transition-all duration-200 sm:p-6',
                  selected
                    ? 'border-[#D9B68C] bg-[#FFFFFF] text-[#0E2821] shadow-[0_22px_54px_-18px_rgba(217,182,140,0.35)]'
                    : 'border-[#FFFFFF]/15 bg-[#0D231C]/90 text-[#FFFFFF] hover:border-[#A77B4F]/70 hover:bg-[#112C24]'
                )}
              >
                <div>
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

                  <h2 className="mt-3 font-display text-2xl font-medium sm:text-3xl">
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
                    'mt-4 border-t pt-3 font-mono-tech text-[9px] font-semibold tracking-[0.16em] uppercase',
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

        {/* Balanced 12-Col Form Canvas + Synchronized Right Telemetry Dossier */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT 8 COLS: Pure Ivory Dynamic Multi-Form Canvas */}
          <div className="relative lg:col-span-8">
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

            <div className="border border-[#A77B4F]/40 bg-[#FFFFFF] shadow-[0_32px_90px_rgba(3,10,8,0.55)]">
              <EnquiryFormSuite
                activeTab={activeTab}
                onTabChange={setActiveTab}
                initialCategory={categoryParam}
                initialLocality={localityParam}
                initialServices={servicesParam}
                initialPackage={packageParam}
                onPreviewChange={handlePreviewChange}
              />
            </div>
          </div>

          {/* RIGHT 4 COLS: Sticky Synchronized Live Telemetry & Direct Dispatch Rail */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            {/* Morphing Sector Plate + Live Telemetry Readout */}
            <div className="overflow-hidden border border-[#A77B4F]/35 bg-[#0D231C]">
              <div className="relative aspect-[16/9] overflow-hidden bg-[#071410]">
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

                <div className="absolute top-3 right-4 left-4 flex items-center justify-between">
                  <span className="border border-[#A77B4F]/60 bg-[#081612]/90 px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.18em] text-[#E8CFA9] uppercase">
                    {activeTab === 'general'
                      ? 'GENERAL DESK'
                      : `${livePreview.sector.toUpperCase()} SECTOR`}
                  </span>
                  <Compass className="h-4 w-4 text-[#D9B68C]" />
                </div>

                <div className="absolute right-4 bottom-3 left-4">
                  <h3 className="font-display text-2xl font-medium text-[#FFFFFF]">
                    {activeDesk.title}
                  </h3>
                </div>
              </div>

              {/* Live Brief Readiness Gauge */}
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 pb-3.5">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-[#D9B68C] uppercase">
                    <FileText className="h-4 w-4" />
                    <span>Live Brief Dossier</span>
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
                        stroke="#D9B68C"
                        strokeWidth="3"
                        strokeDasharray="88"
                        initial={false}
                        animate={{
                          strokeDashoffset: 88 - (livePreview.readinessScore / 4) * 88,
                        }}
                        transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                      />
                    </svg>
                    <span className="bg-[#173F35] px-2 py-1 font-mono-tech text-[10px] font-semibold text-[#FFFFFF]">
                      {livePreview.readinessScore}/4
                    </span>
                  </div>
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
                    <dd className="truncate text-right text-[#FFFFFF]">
                      {livePreview.residency}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[#C2D6CD]">Locality Context</dt>
                    <dd className="truncate text-right text-[#FFFFFF]">
                      {livePreview.locality || 'Hyderabad (Optional)'}
                    </dd>
                  </div>
                </dl>

                {livePreview.selectedScopes.length > 0 && (
                  <div className="mt-4 border-t border-[#FFFFFF]/12 pt-3.5">
                    <span className="block font-mono-tech text-[9px] tracking-[0.16em] text-[#C2D6CD] uppercase">
                      Active Scope Selections ({livePreview.selectedScopes.length})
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

                {/* Direct Contact Action Box */}
                <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#FFFFFF]/12 pt-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D9B68C]" />
                      <div className="min-w-0">
                        <a
                          href={`mailto:${SITE_CONFIG.email}`}
                          className="block break-all text-xs font-medium text-[#FFFFFF] underline decoration-[#A77B4F]/60 underline-offset-4 hover:text-[#E8CFA9]"
                        >
                          {SITE_CONFIG.email}
                        </a>
                        <div className="mt-1.5 flex items-center gap-2 text-[11px] text-[#C2D6CD]">
                          <MapPin className="h-3 w-3 shrink-0 text-[#A77B4F]" />
                          <span className="truncate">{SITE_CONFIG.location}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="shrink-0 inline-flex items-center gap-1 border border-[#FFFFFF]/25 bg-[#173F35] px-2.5 py-1.5 font-mono-tech text-[9px] font-semibold tracking-wider text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#0E2821]"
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
              </div>
            </div>

            {/* Interactive 3-Stage Dispatch Roadmap + Platform Link */}
            <div className="border border-[#FFFFFF]/15 bg-[#0D231C]/90 p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 pb-3">
                <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#D9B68C] uppercase">
                  What Happens After Dispatch
                </span>
                <ShieldCheck className="h-4 w-4 text-[#A77B4F]" />
              </div>

              <div className="mt-3.5 space-y-2">
                {DISPATCH_STAGES.map((item, idx) => {
                  const active = activeStage === idx;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onMouseEnter={() => setActiveStage(idx)}
                      onClick={() => setActiveStage(idx)}
                      className={cn(
                        'relative block w-full border p-3 text-left transition-colors',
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

              <div className="mt-5 border-t border-[#FFFFFF]/12 pt-4">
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

        {/* Bottom 3-Column Practice Assurance Strip (Zero Dead Space) */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
          {COMMITMENT_CARDS.map((card) => (
            <div
              key={card.code}
              className="flex flex-col justify-between border border-[#FFFFFF]/12 bg-[#0D231C]/80 p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#FFFFFF]/12 pb-2.5">
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#D9B68C] uppercase">
                    Intake Standard {card.code}
                  </span>
                  <ShieldCheck className="h-3.5 w-3.5 text-[#A77B4F]" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium text-[#FFFFFF]">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#D8E7E0]">{card.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
