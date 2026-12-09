import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Landmark,
  Lock,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type WorkflowTrackId = 'onboarding' | 'maintenance';

interface WorkflowGate {
  code: string;
  title: string;
  tag: string;
  ownerRole: string;
  isDecisionGate?: boolean;
  summary: string;
  actions: readonly string[];
  artifact: string;
}

interface WorkflowTrackConfig {
  id: WorkflowTrackId;
  eyebrow: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  invariantLabel: string;
  invariantText: string;
  gates: readonly WorkflowGate[];
}

const WORKFLOW_TRACKS: Record<WorkflowTrackId, WorkflowTrackConfig> = {
  onboarding: {
    id: 'onboarding',
    eyebrow: 'Phase 01 · Structured Asset Intake',
    label: 'Property Onboarding Blueprint',
    shortLabel: 'Onboarding (7 Gates)',
    subtitle:
      'Every property enters management through a calibrated seven-gate intake matched to its physical state and owner instructions.',
    invariantLabel: 'Onboarding Mandate',
    invariantText:
      'Engagement begins with signing the management agreement—covering effortless property handover, rent & deposit handling, and complete upkeep from start to end.',
    gates: [
      {
        code: '01',
        title: 'OWNER REGISTRATION',
        tag: 'Simple Intake',
        ownerRole: 'Owner + SD Consulting',
        summary:
          'Quick registration near SD Consulting capturing property location, occupancy state, and expectations so we can take complete charge.',
        actions: [
          'Capture Hyderabad micro-market & unit type',
          'Assess local vs overseas coordination cadence',
          'Establish direct owner communication channel',
        ],
        artifact: 'Enquiry Intake Brief',
      },
      {
        code: '02',
        title: 'PROPERTY DETAILS',
        tag: 'Asset Profiling',
        ownerRole: 'Portfolio Desk',
        summary:
          'Cataloguing of physical dimensions, fixtures, RWA / society rules, utility meters, and any existing tenancy timeline.',
        actions: [
          'Log layout, parking, & utility identifiers',
          'Record association norms & recurring dues',
          'Capture existing tenant details if occupied',
        ],
        artifact: 'Property Profile Sheet',
      },
      {
        code: '03',
        title: 'DOCUMENT COLLECTION',
        tag: 'Record Intake',
        ownerRole: 'Compliance Desk',
        summary:
          'Organized archival of ownership proofs, statutory utility references, and prior lease paperwork ahead of on-site walkthrough.',
        actions: [
          'Collect ownership & mandate verification copies',
          'Archive prior lease agreements & handover notes',
          'Verify municipal & utility account credentials',
        ],
        artifact: 'Verified Document Register',
      },
      {
        code: '04',
        title: 'INSPECTION',
        tag: 'Physical Baseline',
        ownerRole: 'Field Inspector',
        summary:
          'Comprehensive on-site walkthrough documenting structural state, MEP systems, waterproofing, and immediate repair priorities.',
        actions: [
          'Capture baseline photo log across every room',
          'Flag active leaks, electrical, or fixture faults',
          'Verify physical key custody & meter readings',
        ],
        artifact: 'Baseline Condition Dossier',
      },
      {
        code: '05',
        title: 'SERVICE PROPOSAL',
        tag: 'Tailored Scope',
        ownerRole: 'SD Consulting',
        summary:
          'Written scope and management fee quotation aligned strictly to unit condition, tenant status, and owner instructions.',
        actions: [
          'Define inspection frequency & complete upkeep scope',
          'Set transparent reporting & settlement cadence',
          'Deliver clear, non-ambiguous fee quotation',
        ],
        artifact: 'Custom Management Proposal',
      },
      {
        code: '06',
        title: 'AGREEMENT SIGNING',
        tag: 'Start-to-End Mandate',
        ownerRole: 'Security & Trust Gate',
        isDecisionGate: true,
        summary:
          'Formal written execution initiating start-to-end management—entrusting rent collection, security deposits, upkeep, and reporting to SD Consulting.',
        actions: [
          'Register property & sign start-to-end management agreement',
          'Entrust rent collection & security deposit handling to SD Consulting',
          'Effortlessly hand over keys, documents & property care',
        ],
        artifact: 'Executed Management Mandate',
      },
      {
        code: '07',
        title: 'PROPERTY ACTIVATION',
        tag: 'Live Supervision',
        ownerRole: 'Dedicated Operations',
        summary:
          'Property transitions into active oversight with inspection scheduling, rent tracking, and monthly owner statements running.',
        actions: [
          'Schedule recurring physical site walkthroughs',
          'Activate rent receipt & due-date calendar',
          'Initiate monthly statement & photo log cycle',
        ],
        artifact: 'Active Asset Dossier',
      },
    ],
  },
  maintenance: {
    id: 'maintenance',
    eyebrow: 'Phase 02 · Controlled Repairs & Vendors',
    label: 'Maintenance & Approval Protocol',
    shortLabel: 'Maintenance (8 Gates)',
    subtitle:
      'No generic contractor marketplace—vendor vetting and work supervision are carried out manually by SD Consulting staff so owners stay completely tension-free.',
    invariantLabel: 'Hassle-Free Execution Rule',
    invariantText:
      'Vendor vetting, rate auditing, and on-site supervision are handled end-to-end by SD Consulting staff with full before-and-after photo logs.',
    gates: [
      {
        code: '01',
        title: 'REQUEST',
        tag: 'Issue Intake',
        ownerRole: 'Tenant / Site Alert',
        summary:
          'Issue captured from tenant report, society maintenance notice, or routine SD Consulting inspection checklist.',
        actions: [
          'Log fault zone, urgency, and visual evidence',
          'Tag routine wear vs capital maintenance scope',
          'Open numbered maintenance coordination ticket',
        ],
        artifact: 'Numbered Issue Ticket',
      },
      {
        code: '02',
        title: 'ASSESSMENT',
        tag: 'Physical Check',
        ownerRole: 'SD Consulting Staff',
        summary:
          'On-site inspection by staff to confirm genuine fault cause before soliciting contractor pricing.',
        actions: [
          'Inspect root defect physically on premises',
          'Check if RWA / common facility covers issue',
          'Prevent unnecessary callouts or misdiagnosis',
        ],
        artifact: 'Field Assessment Note',
      },
      {
        code: '03',
        title: 'COST AUDIT',
        tag: 'Fair Rate Check',
        ownerRole: 'Staff Cost Review',
        summary:
          'Clear labour and material cost estimate compiled and benchmarked for fair pricing before work begins.',
        actions: [
          'Collect itemized vendor repair quotation',
          'Verify local labour & spare-part rates',
          'Log transparent repair summary in property file',
        ],
        artifact: 'Audited Repair Estimate',
      },
      {
        code: '04',
        title: 'TRANSPARENT LOG',
        tag: 'Agreement Scope',
        ownerRole: 'SD Consulting Desk',
        isDecisionGate: true,
        summary:
          'Work is logged and authorised seamlessly under the signed management agreement—no constant owner follow-ups required.',
        actions: [
          'Capture photos + itemized estimate in property record',
          'Proceed promptly without troubling the owner',
          'Log reference reference against monthly statement',
        ],
        artifact: 'Logged Work Authorisation',
      },
      {
        code: '05',
        title: 'VENDOR SELECTION',
        tag: 'Manual Vetting',
        ownerRole: 'SD Consulting Staff',
        summary:
          'Trade specialists are manually matched and vetted by SD Consulting staff—zero automated marketplace bidding.',
        actions: [
          'Assign vetted local plumbing / electrical / civil trade',
          'Confirm fixed scope & completion window',
          'Coordinate tenant / watchman site entry',
        ],
        artifact: 'Assigned Vendor Brief',
      },
      {
        code: '06',
        title: 'WORK EXECUTION',
        tag: 'Supervised Job',
        ownerRole: 'On-Site Supervision',
        summary:
          'Coordinated site execution monitored against approved scope to prevent mid-job scope creep or subpar parts.',
        actions: [
          'Track contractor arrival & active progress',
          'Enforce adherence to approved cost boundaries',
          'Verify specified parts & waterproofing layers',
        ],
        artifact: 'Execution Progress Log',
      },
      {
        code: '07',
        title: 'VERIFICATION',
        tag: 'Post-Work Audit',
        ownerRole: 'Field Inspector',
        summary:
          'Post-completion inspection confirming functional restoration, site cleanup, and original contractor billing.',
        actions: [
          'Capture post-repair comparison photographs',
          'Confirm issue resolution with occupant',
          'Audit final vendor invoice vs approved estimate',
        ],
        artifact: 'Verified Completion File',
      },
      {
        code: '08',
        title: 'EXPENSE RECORD',
        tag: 'Reconciled Entry',
        ownerRole: 'Accounting Desk',
        summary:
          'Verified repair voucher, approval trail, and photos posted transparently into the monthly owner settlement ledger.',
        actions: [
          'Attach original bill & photo verification',
          'Update running monthly maintenance ledger',
          'Deliver reconciled entry in monthly statement',
        ],
        artifact: 'Monthly Ledger Entry',
      },
    ],
  },
};

const FINANCIAL_SAFEGUARDS = [
  {
    code: '01',
    pillar: 'Start-to-End Handover',
    title: 'SD Consulting Handles Rent & Deposits',
    badge: 'Hassle-Free Care',
    body: 'Starting from the signed management agreement, SD Consulting collects and maintains rents, administers security deposits, and manages every property service end-to-end.',
    rule: 'Agreement to exit · Effortless owner handover',
    icon: KeyRoundIcon,
    tone: 'light' as const,
  },
  {
    code: '02',
    pillar: 'Payment Verification',
    title: 'Reconciled Payment Verification',
    badge: 'Credit-Confirmed',
    body: 'No screenshot alone is treated as verified payment. Every rent and deposit receipt is verified against actual bank credits before settlement.',
    rule: 'Bank credit match mandatory · Zero screenshot reliance',
    icon: ShieldCheck,
    tone: 'dark' as const,
  },
  {
    code: '03',
    pillar: 'Owner Peace of Mind',
    title: 'Transparent Net Owner Settlements',
    badge: 'Monthly Statements',
    body: 'Collected rents, security deposit records, upkeep bills, and management fees are reconciled monthly with complete supporting invoices and net owner payouts.',
    rule: 'Documented accounting · Scheduled owner settlement',
    icon: Landmark,
    tone: 'light' as const,
  },
];

function KeyRoundIcon({ className }: { className?: string }) {
  return <Lock className={className} />;
}

export const OnboardingSafeguardsArchitecture: React.FC = () => {
  const [activeTrackId, setActiveTrackId] = useState<WorkflowTrackId>('onboarding');
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);

  const track = WORKFLOW_TRACKS[activeTrackId];
  const activeGate = track.gates[selectedStepIndex] ?? track.gates[0];

  const handleTrackSwitch = (nextTrack: WorkflowTrackId) => {
    setActiveTrackId(nextTrack);
    setSelectedStepIndex(0);
  };

  const handleStepSelect = (trackId: WorkflowTrackId, idx: number) => {
    setActiveTrackId(trackId);
    setSelectedStepIndex(idx);
  };

  const handlePrevGate = () => {
    setSelectedStepIndex((prev) => (prev > 0 ? prev - 1 : track.gates.length - 1));
  };

  const handleNextGate = () => {
    setSelectedStepIndex((prev) => (prev < track.gates.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="space-y-8">
      {/* Top Interactive Dual-Track Operations Console */}
      <div className="border border-[#173F35]/25 bg-[#FFFFFF] shadow-[0_24px_60px_-28px_rgba(14,40,33,0.18)]">
        {/* Console Control Header Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#173F35]/15 bg-[#F4F8F6] px-5 py-4 sm:px-7 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono-tech text-[10px] font-semibold tracking-[0.22em] text-[#173F35] uppercase">
              Interactive Protocol Architecture
            </p>
            <p className="mt-1 text-xs text-[#265E50]">
              Switch tracks or click any numbered gate below to inspect field steps, security safeguards, and logged records.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Operational workflow track"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:shrink-0"
          >
            {(['onboarding', 'maintenance'] as const).map((tid) => {
              const cfg = WORKFLOW_TRACKS[tid];
              const isSelected = activeTrackId === tid;
              const Icon = tid === 'onboarding' ? ClipboardCheck : Wrench;
              return (
                <button
                  key={tid}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => handleTrackSwitch(tid)}
                  className={cn(
                    'flex items-center justify-between gap-3 border px-4 py-2.5 text-left transition-all',
                    isSelected
                      ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF] shadow-sm'
                      : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821] hover:border-[#173F35]/50 hover:bg-[#EBF2EE]/60'
                  )}
                >
                  <span className="flex items-center gap-2 font-mono-tech text-[10px] font-semibold tracking-[0.14em] uppercase">
                    <Icon className={cn('h-3.5 w-3.5', isSelected ? 'text-[#C2D6CD]' : 'text-[#173F35]')} />
                    {cfg.shortLabel}
                  </span>
                  <span
                    className={cn(
                      'font-mono-tech text-[9px] px-1.5 py-0.5 uppercase',
                      isSelected ? 'bg-[#173F35] text-[#EBF2EE]' : 'bg-[#EBF2EE] text-[#173F35]'
                    )}
                  >
                    {tid === 'onboarding' ? '01' : '02'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Equal-Height Split: Left Gate Matrix + Right Deep Forest Dossier */}
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left 7 Cols: Zero-Void Gate Selector Grid */}
          <div className="flex flex-col justify-between border-b border-[#173F35]/15 p-5 sm:p-7 lg:col-span-7 lg:border-r lg:border-b-0">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-medium text-[#0E2821] sm:text-3xl">
                  {track.label}
                </h3>
                <span className="border border-[#173F35]/20 bg-[#F4F8F6] px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#173F35] uppercase">
                  Active: Gate {activeGate.code} / 0{track.gates.length}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#265E50] sm:text-sm">
                {track.subtitle}
              </p>

              {/* Step Grid: 7 onboarding gates (last col-span-2 -> 8 grid units) OR 8 maintenance gates (8 grid units) */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {track.gates.map((gate, idx) => {
                  const isActive = idx === selectedStepIndex;
                  const isCapstone = track.id === 'onboarding' && idx === track.gates.length - 1;
                  return (
                    <button
                      key={`${track.id}-${gate.code}`}
                      type="button"
                      onClick={() => setSelectedStepIndex(idx)}
                      className={cn(
                        'group relative flex flex-col justify-between border p-3.5 text-left transition-all sm:p-4',
                        isCapstone && 'col-span-2',
                        isActive
                          ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF] shadow-[0_12px_24px_-12px_rgba(14,40,33,0.45)]'
                          : 'border-[#173F35]/20 bg-[#F4F8F6] text-[#0E2821] hover:border-[#173F35]/55 hover:bg-[#FFFFFF]'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            'font-mono-tech text-[10px] font-semibold',
                            isActive ? 'text-[#C2D6CD]' : 'text-[#173F35]'
                          )}
                        >
                          {gate.code}
                        </span>
                        {gate.isDecisionGate ? (
                          <span
                            className={cn(
                              'font-mono-tech text-[8px] font-semibold tracking-wider px-1.5 py-0.5 uppercase',
                              isActive
                                ? 'bg-[#B08A5B] text-[#101613]'
                                : 'bg-[#173F35] text-[#FFFFFF]'
                            )}
                          >
                            Owner Lock
                          </span>
                        ) : (
                          <span
                            className={cn(
                              'h-1.5 w-1.5 rounded-full',
                              isActive ? 'bg-[#C2D6CD]' : 'bg-[#173F35]/35 group-hover:bg-[#173F35]'
                            )}
                          />
                        )}
                      </div>

                      <div className="mt-4">
                        <p className="font-mono-tech text-[10px] font-semibold tracking-wider uppercase leading-snug">
                          {gate.title}
                        </p>
                        <p
                          className={cn(
                            'mt-1 text-[11px] leading-tight',
                            isActive ? 'text-[#D8E7E0]' : 'text-[#265E50]'
                          )}
                        >
                          {gate.tag}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pinned Bottom Operational Invariant Strip (Matches Right Column Height Cleanly) */}
            <div className="mt-6 flex flex-col justify-between gap-3 border border-[#173F35]/20 bg-[#F4F8F6] px-4 py-3.5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2.5">
                <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#173F35]" />
                <div>
                  <span className="font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-[#173F35] uppercase">
                    {track.invariantLabel}
                  </span>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#0E2821]">
                    {track.invariantText}
                  </p>
                </div>
              </div>
              <span className="shrink-0 self-start border border-[#173F35]/20 bg-[#FFFFFF] px-2.5 py-1 font-mono-tech text-[9px] font-semibold tracking-wider text-[#173F35] uppercase sm:self-center">
                Zero Auto-Dispatch
              </span>
            </div>
          </div>

          {/* Right 5 Cols: Deep Forest Live Gate Dossier */}
          <div className="flex flex-col justify-between bg-[#0E2821] p-6 text-[#FFFFFF] sm:p-7 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${track.id}-${activeGate.code}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#FFFFFF]/15 pb-4">
                    <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#C2D6CD] uppercase">
                      Gate {activeGate.code} · {activeGate.tag}
                    </span>
                    <span
                      className={cn(
                        'font-mono-tech text-[9px] font-semibold tracking-wider px-2 py-0.5 uppercase',
                        activeGate.isDecisionGate
                          ? 'bg-[#B08A5B] text-[#101613]'
                          : 'border border-[#FFFFFF]/25 bg-[#173F35] text-[#EBF2EE]'
                      )}
                    >
                      {activeGate.ownerRole}
                    </span>
                  </div>

                  <h4 className="mt-5 font-display text-2xl font-medium tracking-tight text-[#FFFFFF] sm:text-3xl">
                    {activeGate.title}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-[#EBF2EE]/90">
                    {activeGate.summary}
                  </p>

                  <div className="mt-6 border border-[#FFFFFF]/15 bg-[#101613]/45 p-4">
                    <p className="font-mono-tech text-[9px] font-semibold tracking-[0.2em] text-[#C2D6CD] uppercase">
                      Verified Operational Actions
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {activeGate.actions.map((action) => (
                        <li key={action} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#FFFFFF]/90">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B08A5B]" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Dossier Bottom Footer & Prev/Next Gate Controls */}
                <div className="mt-6 border-t border-[#FFFFFF]/15 pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="block font-mono-tech text-[9px] tracking-[0.18em] text-[#C2D6CD] uppercase">
                        Logged Owner Record
                      </span>
                      <span className="mt-0.5 block font-mono-tech text-xs font-semibold text-[#FFFFFF]">
                        {activeGate.artifact}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrevGate}
                        aria-label="Previous gate"
                        className="flex h-9 w-9 items-center justify-center border border-[#FFFFFF]/25 bg-[#173F35] text-[#FFFFFF] transition hover:border-[#FFFFFF] hover:bg-[#1D4D41]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextGate}
                        aria-label="Next gate"
                        className="flex h-9 items-center gap-1.5 border border-[#FFFFFF]/25 bg-[#FFFFFF] px-3 font-mono-tech text-[10px] font-semibold tracking-wider text-[#0E2821] uppercase transition hover:bg-[#EBF2EE]"
                      >
                        Next Gate
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Synchronized Dual-Sequence Index Strip: Both Workflows Visible Side-by-Side */}
        <div className="grid grid-cols-1 border-t border-[#173F35]/15 bg-[#101613] text-[#FFFFFF] lg:grid-cols-12">
          <div className="border-b border-[#FFFFFF]/10 p-5 sm:px-7 lg:col-span-6 lg:border-r lg:border-b-0">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#C2D6CD] uppercase">
                01 / Onboarding Sequence (Click To Inspect)
              </span>
              <span className="font-mono-tech text-[10px] text-[#B08A5B]">7 GATES</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {WORKFLOW_TRACKS.onboarding.gates.map((gate, idx) => {
                const isSelected = activeTrackId === 'onboarding' && selectedStepIndex === idx;
                return (
                  <button
                    key={`index-onb-${gate.code}`}
                    type="button"
                    onClick={() => handleStepSelect('onboarding', idx)}
                    className={cn(
                      'inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono-tech text-[9px] font-semibold tracking-wider uppercase transition',
                      isSelected
                        ? 'border-[#B08A5B] bg-[#B08A5B] text-[#101613]'
                        : 'border-[#FFFFFF]/15 bg-[#173F35]/40 text-[#EBF2EE] hover:border-[#FFFFFF]/40 hover:bg-[#173F35]'
                    )}
                  >
                    <span className="opacity-70">{gate.code}</span>
                    <span>{gate.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 sm:px-7 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#C2D6CD] uppercase">
                02 / Maintenance Sequence (Click To Inspect)
              </span>
              <span className="font-mono-tech text-[10px] text-[#B08A5B]">8 GATES</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {WORKFLOW_TRACKS.maintenance.gates.map((gate, idx) => {
                const isSelected = activeTrackId === 'maintenance' && selectedStepIndex === idx;
                return (
                  <button
                    key={`index-mnt-${gate.code}`}
                    type="button"
                    onClick={() => handleStepSelect('maintenance', idx)}
                    className={cn(
                      'inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono-tech text-[9px] font-semibold tracking-wider uppercase transition',
                      isSelected
                        ? 'border-[#B08A5B] bg-[#B08A5B] text-[#101613]'
                        : 'border-[#FFFFFF]/15 bg-[#173F35]/40 text-[#EBF2EE] hover:border-[#FFFFFF]/40 hover:bg-[#173F35]'
                    )}
                  >
                    <span className="opacity-70">{gate.code}</span>
                    <span>{gate.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Balanced Financial Custody & Verification Vaults */}
      <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
        {FINANCIAL_SAFEGUARDS.map((vault) => {
          const Icon = vault.icon;
          const isDark = vault.tone === 'dark';
          return (
            <div
              key={vault.code}
              className={cn(
                'flex flex-col justify-between border p-6 transition-transform duration-300 hover:-translate-y-0.5 sm:p-7',
                isDark
                  ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF] shadow-[0_18px_40px_-22px_rgba(14,40,33,0.4)]'
                  : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821]'
              )}
            >
              <div>
                <div
                  className={cn(
                    'flex items-center justify-between gap-2 border-b pb-3.5',
                    isDark ? 'border-[#FFFFFF]/15' : 'border-[#173F35]/15'
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0',
                        isDark ? 'text-[#B08A5B]' : 'text-[#173F35]'
                      )}
                    />
                    <span
                      className={cn(
                        'font-mono-tech text-[10px] font-semibold tracking-[0.18em] uppercase',
                        isDark ? 'text-[#C2D6CD]' : 'text-[#173F35]'
                      )}
                    >
                      {vault.code} / {vault.pillar}
                    </span>
                  </div>
                  <span
                    className={cn(
                      'font-mono-tech text-[9px] font-semibold tracking-wider px-2 py-0.5 uppercase',
                      isDark ? 'bg-[#173F35] text-[#FFFFFF]' : 'bg-[#EBF2EE] text-[#173F35]'
                    )}
                  >
                    {vault.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-medium leading-tight">
                  {vault.title}
                </h3>
                <p
                  className={cn(
                    'mt-3 text-xs leading-relaxed sm:text-sm',
                    isDark ? 'text-[#EBF2EE]/90' : 'text-[#173F35]'
                  )}
                >
                  {vault.body}
                </p>
              </div>

              <div
                className={cn(
                  'mt-6 border-t pt-3.5 font-mono-tech text-[9px] font-semibold tracking-[0.16em] uppercase',
                  isDark
                    ? 'border-[#FFFFFF]/15 text-[#C2D6CD]'
                    : 'border-[#173F35]/15 text-[#265E50]'
                )}
              >
                {vault.rule}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
