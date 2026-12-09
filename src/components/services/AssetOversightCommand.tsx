import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { ARCHITECTURAL_IMAGES } from '@/assets/images';
import { cn } from '@/lib/utils';

interface OversightZone {
  id: string;
  code: string;
  title: string;
  checkpoints: string[];
  escalationRule: string;
  evidenceOutput: string;
}

interface AssetOversightProfile {
  id: string;
  code: string;
  label: string;
  imageKey: keyof typeof ARCHITECTURAL_IMAGES;
  cadence: string;
  photoStandard: string;
  custodyNote: string;
  summary: string;
  zones: OversightZone[];
}

const ASSET_PROFILES: AssetOversightProfile[] = [
  {
    id: 'residential',
    code: '01',
    label: 'Residential Apartment',
    imageKey: 'residentialApartments',
    cadence: 'Scheduled Quarterly & Transition Checks',
    photoStandard: 'Room-by-Room Timestamped Photo Set',
    custodyNote: 'SD Consulting Handles Rent & Deposits',
    summary:
      'Structured apartment supervision balancing tenant privacy, society coordination, and preventive interior upkeep.',
    zones: [
      {
        id: 'res-interior',
        code: 'Z-01',
        title: 'Living Spaces, Joinery & Finishes',
        checkpoints: [
          'Wall surfaces checked for hairline cracks, dampness, or paint blistering',
          'Main door locks, balcony sliders, and window latches tested',
          'Modular kitchen cabinetry hinges and countertop seals verified',
        ],
        escalationRule: 'Cosmetic wear logged; structural or carpentry upkeep scheduled seamlessly by SD Consulting.',
        evidenceOutput: 'Zone photo log + condition observation note',
      },
      {
        id: 'res-plumbing',
        code: 'Z-02',
        title: 'Wet Areas, Plumbing & Waterproofing',
        checkpoints: [
          'Under-sink traps, angle valves, and flush fittings inspected for seepage',
          'Bathroom tile grouting and silicone perimeter joints checked',
          'Utility balcony drainage outlets cleared of silt or blockage',
        ],
        escalationRule: 'Minor valve fixes or re-grouting estimated prior to manual technician dispatch.',
        evidenceOutput: 'Before/after repair log + vendor invoice',
      },
      {
        id: 'res-electrical',
        code: 'Z-03',
        title: 'Electrical Board, Lighting & HVAC',
        checkpoints: [
          'MCB distribution board labelling and earthing trip test reviewed',
          'Split AC cooling performance and indoor drain lines inspected',
          'Geyser switches, exhaust fans, and intercom connection verified',
        ],
        escalationRule: 'Seasonal servicing or component replacement quoted before execution.',
        evidenceOutput: 'Service receipt + reconciled ledger entry',
      },
      {
        id: 'res-tenancy',
        code: 'Z-04',
        title: 'Tenancy, Society & Utility Records',
        checkpoints: [
          'Monthly society maintenance and electricity payment receipts tracked',
          'Lease renewal timelines and occupant compliance verified',
          'Key custody register and parking bay allocation updated',
        ],
        escalationRule: 'Lease renewals, rent maintenance, and deposit adjustments handled end-to-end with owner visibility.',
        evidenceOutput: 'Monthly statement + document status summary',
      },
    ],
  },
  {
    id: 'villa',
    code: '02',
    label: 'Independent Villa',
    imageKey: 'heroVilla',
    cadence: 'Periodic Exterior + Interior Walkthroughs',
    photoStandard: 'Perimeter, Terrace & Interior Visual Log',
    custodyNote: 'End-to-End Rent & Upkeep Care',
    summary:
      'Comprehensive supervision tailored for independent houses and gated villas with exterior, terrace, and utility systems.',
    zones: [
      {
        id: 'vil-roof',
        code: 'Z-01',
        title: 'Terrace Waterproofing & Rainwater Drains',
        checkpoints: [
          'Parapet wall flashing and terrace screed inspected prior to monsoon',
          'Overhead water tank covers, float valves, and cleaning dates logged',
          'Downspout rainwater pipes cleared to prevent facade staining',
        ],
        escalationRule: 'Waterproofing patches quoted with multiple estimates for owner decision.',
        evidenceOutput: 'Terrace inspection photos + monsoon checklist',
      },
      {
        id: 'vil-perimeter',
        code: 'Z-02',
        title: 'Boundary, Gate Hardware & Landscaping',
        checkpoints: [
          'Compound wall integrity, gate hinges, and perimeter lighting checked',
          'Setback drainage, garden irrigation lines, and sump pump tested',
          'CCTV power supply and security guard handover log verified',
        ],
        escalationRule: 'Boundary or gate fabrication estimates approved in writing by owner.',
        evidenceOutput: 'Perimeter visual audit + gate security check',
      },
      {
        id: 'vil-systems',
        code: 'Z-03',
        title: 'Power Backup, Solar & Borewell Pumps',
        checkpoints: [
          'Inverter battery water levels or DG servicing schedule checked',
          'Solar water heater manifolds and pressure pump gauges observed',
          'Sub-meter readings and municipal water supply timing logged',
        ],
        escalationRule: 'Technicians assigned manually by SD Consulting staff after estimate review.',
        evidenceOutput: 'Equipment log + vendor service record',
      },
      {
        id: 'vil-interiors',
        code: 'Z-04',
        title: 'Interior Timber, Stone & Ventilation',
        checkpoints: [
          'Hardwood doors, wardrobes, and staircase railings inspected for termite signs',
          'Unoccupied rooms aired out and plumbing traps flushed regularly',
          'Marble/stone flooring joints and exterior facade fixtures verified',
        ],
        escalationRule: 'Preventive pest-control or polishing proposals sent ahead of work.',
        evidenceOutput: 'Dated interior walkthrough dossier',
      },
    ],
  },
  {
    id: 'commercial',
    code: '03',
    label: 'Commercial Suite',
    imageKey: 'commercialTower',
    cadence: 'Monthly Compliance & Asset Check',
    photoStandard: 'Fit-Out, MEP & Common-Area Log',
    custodyNote: 'CAM & Utility Invoices Reconciled Cleanly',
    summary:
      'Disciplined commercial oversight covering warm-shell/fitted offices, retail units, HVAC continuity, and lease compliance.',
    zones: [
      {
        id: 'com-mep',
        code: 'Z-01',
        title: 'HVAC Ducting, Electrical Load & Fire Safety',
        checkpoints: [
          'VRV/ductable AC servicing logs and filter cleanliness verified',
          'Main electrical panel load balance and UPS room ventilation checked',
          'Fire extinguisher refilling dates and smoke detector status noted',
        ],
        escalationRule: 'AMC renewals and MEP repair estimates audited and executed cleanly by SD Consulting.',
        evidenceOutput: 'MEP compliance check + AMC invoice archive',
      },
      {
        id: 'com-fitout',
        code: 'Z-02',
        title: 'Glass Partitions, Ceiling Grid & Pantry',
        checkpoints: [
          'Tempered glass door patch fittings and floor springs inspected',
          'False ceiling tiles checked for chiller condensation or roof leaks',
          'Washroom and pantry plumbing lines verified for zero leakage',
        ],
        escalationRule: 'Tenant-caused vs base-building repair scope documented clearly.',
        evidenceOutput: 'Condition log + responsibility classification',
      },
      {
        id: 'com-lease',
        code: 'Z-03',
        title: 'Lease Escalation, CAM & Statutory Dues',
        checkpoints: [
          'Rental escalation milestones and lock-in periods tracked cleanly',
          'Building CAM bills, parking passes, and utility meters reconciled',
          'Commercial property tax and trade compliance reminders logged',
        ],
        escalationRule: 'Notice periods, rent collection, and deposit records managed cleanly by SD Consulting.',
        evidenceOutput: 'Monthly commercial ledger + renewal calendar',
      },
      {
        id: 'com-handover',
        code: 'Z-04',
        title: 'Fit-Out Entry & Exit Dilapidation Audit',
        checkpoints: [
          'Baseline warm-shell or furnished inventory photographed at entry',
          'Alteration approvals verified against agreed lease terms',
          'Exit reinstatement checklist coordinated prior to deposit settlement',
        ],
        escalationRule: 'Deposit deductions and reinstatement quotes handled cleanly by SD Consulting with full photo records.',
        evidenceOutput: 'Signed entry/exit dilapidation dossier',
      },
    ],
  },
  {
    id: 'nri',
    code: '04',
    label: 'NRI Vacant / Rented Asset',
    imageKey: 'hyderabadSkyline',
    cadence: 'Asynchronous Time-Zone Bridged Checks',
    photoStandard: 'High-Resolution Walkthrough + Video Note',
    custodyNote: 'Register Once · Stay Tension-Free',
    summary:
      'Designed specifically for overseas owners needing verified Hyderabad eyes on the ground, clear photo proof, and clean records.',
    zones: [
      {
        id: 'nri-security',
        code: 'Z-01',
        title: 'Vacant Lockup, Keys & Anti-Encroachment',
        checkpoints: [
          'Physical visit confirming locks, seals, and boundary condition intact',
          'Mail/notice collection and society/municipal correspondence logged',
          'Utility meter readings captured to detect unauthorised usage',
        ],
        escalationRule: 'Immediate owner alert with dated photos if any irregularity is observed.',
        evidenceOutput: 'Timestamped visit log + meter snapshot',
      },
      {
        id: 'nri-upkeep',
        code: 'Z-02',
        title: 'Preventive Airing, Pest & Damp Control',
        checkpoints: [
          'Windows opened for ventilation; taps and WC traps flushed to prevent odours',
          'Wardrobes, false ceilings, and corners checked for moisture or pests',
          'Pre-arrival readiness check coordinated ahead of owner Hyderabad visits',
        ],
        escalationRule: 'Deep-cleaning or pest control scheduled automatically under agreed upkeep care.',
        evidenceOutput: 'Preventive care summary + readiness confirmation',
      },
      {
        id: 'nri-tenant',
        code: 'Z-03',
        title: 'Remote Tenant Onboarding & Screening',
        checkpoints: [
          'Prospective tenant background documents compiled for owner review',
          'Accompanied property walkthroughs conducted locally by staff',
          'Move-in inventory and key handover signed on site',
        ],
        escalationRule: 'End-to-end tenant screening and onboarding handled reliably by SD Consulting.',
        evidenceOutput: 'Verified tenant dossier + handover record',
      },
      {
        id: 'nri-ledger',
        code: 'Z-04',
        title: 'Asynchronous Approvals & Reconciled Statements',
        checkpoints: [
          'Repair estimates delivered with photos and clear scope breakdown',
          'Rent receipts reconciled against actual bank credits before reporting',
          'Tax receipts, society dues, and invoices archived in one monthly pack',
        ],
        escalationRule: 'No screenshot-only payment verification; no automated transfers.',
        evidenceOutput: 'Consolidated monthly NRI owner pack',
      },
    ],
  },
];

const FIELD_VERIFICATION_LOOP = [
  { step: '01', label: 'Notice & Access', detail: 'Visit scheduled cleanly with occupant or key desk' },
  { step: '02', label: 'Multi-Zone Walk', detail: 'Structural, MEP, wet-area & security checks' },
  { step: '03', label: 'Photo Proof', detail: 'Timestamped visual evidence captured per zone' },
  { step: '04', label: 'Owner Decision', detail: 'Estimates shared & signed off before work' },
  { step: '05', label: 'Ledger Archive', detail: 'Invoices & completion photos logged cleanly' },
] as const;

export const AssetOversightCommand: React.FC = () => {
  const [profileIdx, setProfileIdx] = useState(0);
  const [zoneIdx, setZoneIdx] = useState(0);
  const [loopIdx, setLoopIdx] = useState(0);

  const profile = ASSET_PROFILES[profileIdx] ?? ASSET_PROFILES[0];
  const activeZone = profile.zones[zoneIdx] ?? profile.zones[0];
  const heroImg = ARCHITECTURAL_IMAGES[profile.imageKey];

  const handleProfileChange = (idx: number) => {
    setProfileIdx(idx);
    setZoneIdx(0);
  };

  return (
    <div className="space-y-6">
      {/* Asset Class Selector Strip */}
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {ASSET_PROFILES.map((item, idx) => {
          const active = idx === profileIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleProfileChange(idx)}
              className={cn(
                'flex flex-col justify-between border p-4 text-left transition-colors',
                active
                  ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF] shadow-[0_14px_34px_rgba(14,40,33,0.2)]'
                  : 'border-[#173F35]/20 bg-[#F4F8F6] text-[#0E2821] hover:border-[#173F35]'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    'font-mono-tech text-[10px] font-semibold tracking-[0.18em] uppercase',
                    active ? 'text-[#E8CFA9]' : 'text-[#A77B4F]'
                  )}
                >
                  Profile {item.code}
                </span>
                {active && <span className="h-2 w-2 rounded-full bg-[#A77B4F]" />}
              </div>
              <span className="mt-2 font-display text-xl font-medium sm:text-2xl">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Equal-Height Telemetry Deck */}
      <AnimatePresence mode="wait">
        <motion.div
          key={profile.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24 }}
          className="grid grid-cols-1 items-stretch border border-[#173F35]/20 bg-[#FFFFFF] lg:grid-cols-12"
        >
          {/* Left Dark Architectural Blueprint & Zone Matrix */}
          <div className="flex flex-col justify-between bg-[#0E2821] p-6 text-[#FFFFFF] sm:p-7 lg:col-span-5">
            <div>
              <div className="relative aspect-[16/9] overflow-hidden border border-[#FFFFFF]/15 bg-[#101613]">
                <img
                  src={heroImg.src}
                  alt={heroImg.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E2821] via-[#0E2821]/30 to-transparent" />
                <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="bg-[#101613]/90 px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.18em] text-[#E8CFA9] uppercase">
                    {profile.label}
                  </span>
                  <span className="flex items-center gap-1.5 bg-[#173F35]/95 px-2.5 py-1 font-mono-tech text-[9px] tracking-[0.16em] text-[#FFFFFF] uppercase">
                    <Camera className="h-3 w-3 text-[#E8CFA9]" />
                    <span>{activeZone.code}</span>
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#EBF2EE]">{profile.summary}</p>

              {/* 4 Inspection Zones Selector */}
              <div className="mt-5 space-y-2">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C2D6CD] uppercase">
                  Select Inspection Zone
                </p>
                {profile.zones.map((z, idx) => {
                  const isZoneActive = idx === zoneIdx;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setZoneIdx(idx)}
                      className={cn(
                        'flex w-full items-center justify-between gap-3 border px-3.5 py-2.5 text-left transition-colors',
                        isZoneActive
                          ? 'border-[#FFFFFF] bg-[#173F35] text-[#FFFFFF]'
                          : 'border-[#FFFFFF]/15 bg-[#101613]/55 text-[#D8E7E0] hover:border-[#FFFFFF]/40'
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={cn(
                            'font-mono-tech text-[10px] font-semibold',
                            isZoneActive ? 'text-[#E8CFA9]' : 'text-[#C2D6CD]'
                          )}
                        >
                          {z.code}
                        </span>
                        <span className="truncate text-xs font-medium">{z.title}</span>
                      </div>
                      <Compass
                        className={cn(
                          'h-3.5 w-3.5 shrink-0',
                          isZoneActive ? 'text-[#E8CFA9]' : 'text-[#C2D6CD]/40'
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2 border-t border-[#FFFFFF]/15 pt-4 font-mono-tech text-[10px] sm:grid-cols-2">
              <div className="bg-[#173F35]/60 p-3">
                <span className="block text-[9px] text-[#C2D6CD] uppercase">Check Cadence</span>
                <span className="mt-0.5 block font-semibold text-[#FFFFFF]">{profile.cadence}</span>
              </div>
              <div className="bg-[#173F35]/60 p-3">
                <span className="block text-[9px] text-[#C2D6CD] uppercase">Custody Rule</span>
                <span className="mt-0.5 block font-semibold text-[#E8CFA9]">{profile.custodyNote}</span>
              </div>
            </div>
          </div>

          {/* Right Live Zone Checklist & Verification Architecture */}
          <div className="flex flex-col justify-between p-6 text-[#0E2821] sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/15 pb-4">
                <div>
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#A77B4F] uppercase">
                    {activeZone.code} · Field Verification Checklist
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-medium text-[#0E2821] sm:text-3xl">
                    {activeZone.title}
                  </h3>
                </div>
                <span className="bg-[#EBF2EE] px-3 py-1 font-mono-tech text-[10px] font-semibold text-[#173F35] uppercase">
                  {profile.photoStandard}
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {activeZone.checkpoints.map((cp, i) => (
                  <div
                    key={cp}
                    className="flex items-start gap-3 border border-[#173F35]/15 bg-[#F4F8F6] p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#173F35]" />
                    <div className="min-w-0 flex-1">
                      <span className="font-mono-tech text-[9px] font-semibold tracking-[0.16em] text-[#265E50] uppercase">
                        Checkpoint 0{i + 1}
                      </span>
                      <p className="mt-1 text-sm leading-relaxed text-[#0E2821]">{cp}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-[#173F35]/18 bg-[#FFFFFF] p-4">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#173F35] uppercase">
                    <Wrench className="h-3.5 w-3.5 text-[#A77B4F]" />
                    <span>Escalation &amp; Approval Gate</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#173F35]">
                    {activeZone.escalationRule}
                  </p>
                </div>

                <div className="border border-[#173F35] bg-[#173F35] p-4 text-[#FFFFFF]">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#E8CFA9] uppercase">
                    <ClipboardCheck className="h-3.5 w-3.5" />
                    <span>Documented Owner Output</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#EBF2EE]">
                    {activeZone.evidenceOutput}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom 5-Stage Continuous Field Verification Strip (Zero Void Cells) */}
            <div className="mt-6 border-t border-[#173F35]/15 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="flex items-center gap-2 font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#173F35] uppercase">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#A77B4F]" />
                  <span>Continuous On-Site Verification Cycle</span>
                </span>
                <span className="font-mono-tech text-[10px] text-[#265E50] uppercase">
                  Step 0{loopIdx + 1} / 05
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {FIELD_VERIFICATION_LOOP.map((item, idx) => {
                  const active = idx === loopIdx;
                  const isLast = idx === FIELD_VERIFICATION_LOOP.length - 1;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setLoopIdx(idx)}
                      className={cn(
                        'flex flex-col justify-between border p-3 text-left transition-colors',
                        isLast && 'col-span-2 sm:col-span-2 lg:col-span-1',
                        active
                          ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF]'
                          : 'border-[#173F35]/15 bg-[#F4F8F6] text-[#0E2821] hover:border-[#173F35]'
                      )}
                    >
                      <span
                        className={cn(
                          'font-mono-tech text-[10px] font-bold',
                          active ? 'text-[#E8CFA9]' : 'text-[#A77B4F]'
                        )}
                      >
                        {item.step}
                      </span>
                      <span className="mt-1.5 text-xs font-semibold">{item.label}</span>
                      <span
                        className={cn(
                          'mt-1 text-[10px] leading-snug',
                          active ? 'text-[#D8E7E0]' : 'text-[#265E50]'
                        )}
                      >
                        {item.detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
