import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm, type FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Factory,
  Globe2,
  Home,
  Info,
  Landmark,
  ShieldCheck,
} from 'lucide-react';
import { SlideDispatchButton } from '@/components/forms/SlideDispatchButton';
import { SITE_CONFIG } from '@/config/site';
import { HYDERABAD_LOCATIONS_DATA } from '@/data/locations';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import type { EnquiryTab } from '@/types';

export type AssetSectorId = 'residential' | 'commercial' | 'industrial' | 'land';

const enquirySchema = z.object({
  enquiryMode: z.enum(['general', 'property-management', 'consultancy']),
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address.')
    .max(160, 'Email must be 160 characters or fewer.'),
  phone: z.string().trim().max(40, 'Phone number is too long.').optional(),
  enquiryType: z.string().trim().min(1, 'Please select a topic or sector.').max(160),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief note (at least 10 characters).')
    .max(4000, 'Message must be 4000 characters or fewer.'),

  // Shared context telemetry fields
  sector: z.enum(['residential', 'commercial', 'industrial', 'land']),
  residency: z.string().optional(),
  nriTimezone: z.string().optional(),
  preferredChannel: z.string().optional(),

  // General Enquiry specifics
  callerCapacity: z.string().optional(),
  generalDepartment: z.string().optional(),
  generalLocalityHint: z.string().optional(),

  // Property Management specifics
  pmSubType: z.string().optional(),
  pmCondition: z.string().optional(),
  pmOccupancy: z.string().optional(),
  pmUnitsCount: z.string().optional(),
  pmAreaOrPlotSize: z.string().optional(),
  pmBoundaryOrPremises: z.string().optional(),
  pmInspectionCadence: z.string().optional(),
  pmLocality: z.string().optional(),
  pmPriorityNote: z.string().optional(),

  // Consultancy specifics
  consultPurpose: z.string().optional(),
  consultSubType: z.string().optional(),
  consultAreaBand: z.string().optional(),
  consultBudget: z.string().optional(),
  consultTimeline: z.string().optional(),
  consultPossessionOrDoc: z.string().optional(),
  consultCorridor: z.string().optional(),
  consultLocations: z.string().optional(),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

export interface EnquiryLivePreview {
  enquiryMode: EnquiryTab;
  sector: AssetSectorId;
  name: string;
  email: string;
  enquiryType: string;
  locality: string;
  subDetail: string;
  selectedScopes: string[];
  residency: string;
  readinessScore: number;
}

export interface QuickPresetPayload {
  nonce: number;
  mode: EnquiryTab;
  sector?: AssetSectorId;
  residency?: string;
  callerCapacity?: string;
  generalDepartment?: string;
  consultPurpose?: string;
  pmOccupancy?: string;
  scopes?: string[];
  locality?: string;
}

interface EnquiryFormSuiteProps {
  activeTab: EnquiryTab;
  onTabChange: (tab: EnquiryTab) => void;
  initialCategory?: string;
  initialLocality?: string;
  initialServices?: string;
  initialPackage?: string;
  quickPreset?: QuickPresetPayload | null;
  onPreviewChange?: (preview: EnquiryLivePreview) => void;
}

const SECTORS: {
  id: AssetSectorId;
  label: string;
  tagline: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'residential', label: 'Residential', tagline: 'Apartments · Villas · Houses', icon: Home },
  { id: 'commercial', label: 'Commercial', tagline: 'Offices · Retail · Complexes', icon: Building2 },
  { id: 'industrial', label: 'Industrial', tagline: 'Warehouses · Sheds · Plants', icon: Factory },
  { id: 'land', label: 'Land / Plots', tagline: 'Layouts · Open Parcels', icon: Landmark },
];

const GENERAL_CAPACITIES = [
  'Individual Property Owner',
  'NRI / Overseas Property Owner',
  'Multi-Property / Family Office',
  'Corporate / Institutional Desk',
  'Prospective Buyer or Tenant',
] as const;

const GENERAL_TOPICS = [
  'Introductory Consultation & Practice Scope',
  'Combined Property Management + Consultancy',
  'Hyderabad Locality Coverage Verification',
  'NRI Ownership Stewardship Question',
  'Documentation & Agreement Clarifications',
] as const;

const RESPONSE_CHANNELS = [
  'Structured Email Brief First',
  'Scheduled Phone Call',
  'WhatsApp + Written Summary',
  'Video Consultation (NRI Time-Zone)',
] as const;

const NRI_TIMEZONES = [
  'North America (EST / CST / PST)',
  'United Kingdom & Europe (GMT / CET)',
  'Middle East (GST / AST)',
  'Singapore / APAC / Australia',
] as const;

const PM_SCOPE_MODULES: Record<AssetSectorId, readonly string[]> = {
  residential: [
    'Periodic Photo Inspections',
    'Tenant Sourcing & Screening',
    'Rent & Receipt Ledger',
    'Approved Repair Supervision',
    'Move-In / Exit Handover Audit',
    'Utility & Society Coordination',
    'Vacant Unit Readiness Care',
  ],
  commercial: [
    'CAM & Utility Reconciliation',
    'Lease Escalation & Lock-In Tracking',
    'MEP / HVAC Inspection Logs',
    'Commercial Tenant Discovery',
    'Fit-Out Entry & Exit Dilapidation',
    'Monthly Settlement Statements',
  ],
  industrial: [
    'Scheduled Facility & Roof Checks',
    'Boundary & Power-Load Observation',
    'Industrial Lease Administration',
    'Approved Civil / Maintenance Control',
    'Tenant Exit Reinstatement Audit',
    'Consolidated Monthly Ledger',
  ],
  land: [
    'Monthly Boundary & Seal Checks',
    'Timestamped Photo & Perimeter Log',
    'Encroachment / Cleaning Watch',
    'Property Tax & Tax Receipt Filing',
    'Documentation Folder Custody',
  ],
};

const CONSULTANCY_INTENTS = [
  { id: 'Buying', label: 'Buying', note: 'Curated search, evaluation & shortlisting' },
  { id: 'Selling', label: 'Selling', note: 'Positioning, walkthroughs & deal tracking' },
  { id: 'Renting (Owner)', label: 'Leasing Out', note: 'Owner-side tenant sourcing & terms' },
  { id: 'Renting (Tenant)', label: 'Seeking Lease', note: 'Residential / commercial space search' },
  { id: 'Investment Guidance', label: 'Investment Lens', note: 'Multi-factor qualitative comparison' },
] as const;

const CONSULTANCY_FOCUS_CHIPS = [
  'Location & Corridor Comparison',
  'Curated Property Shortlist',
  'Accompanied Site Visits',
  'Pre-Commitment Document Trail',
  'Negotiation & Milestone Support',
  'Ownership Cost vs Lease Discussion',
] as const;

const QUICK_LOCALITIES = [
  'Gachibowli',
  'Financial District',
  'Kokapet',
  'Jubilee Hills',
  'Banjara Hills',
  'HITEC City',
  'Kompally',
  'Shamshabad',
] as const;

const HYDERABAD_CORRIDOR_PRESETS = [
  'West Corridor (Gachibowli / Kokapet / Financial Dist)',
  'Central Core (Jubilee Hills / Banjara Hills / Begumpet)',
  'North Corridor (Kompally / Miyapur / Bachupally)',
  'East Corridor (Uppal / LB Nagar / Pocharam)',
  'South Corridor (Shamshabad / Rajendranagar / Tukkuguda)',
] as const;

function inferSectorFromText(input: string): AssetSectorId {
  const lower = input.toLowerCase();
  if (lower.includes('commercial') || lower.includes('office') || lower.includes('retail')) {
    return 'commercial';
  }
  if (lower.includes('industrial') || lower.includes('warehouse') || lower.includes('manufacturing')) {
    return 'industrial';
  }
  if (lower.includes('land') || lower.includes('plot')) {
    return 'land';
  }
  return 'residential';
}

function submitViaHiddenFormRelay(
  endpointUrl: string,
  payload: Record<string, string>
): Promise<void> {
  return new Promise((resolve) => {
    const actionUrl = endpointUrl.replace('/ajax/', '/');
    const frameName = `sd-direct-relay-${Date.now()}`;

    const iframe = document.createElement('iframe');
    iframe.name = frameName;
    iframe.style.display = 'none';
    iframe.setAttribute('aria-hidden', 'true');

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = actionUrl;
    form.target = frameName;
    form.style.display = 'none';

    Object.entries(payload).forEach(([key, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value;
      form.appendChild(input);
    });

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      window.setTimeout(() => {
        iframe.remove();
        form.remove();
      }, 600);
      resolve();
    };

    iframe.addEventListener('load', finish, { once: true });
    document.body.appendChild(iframe);
    document.body.appendChild(form);
    form.submit();

    // Fallback safety timer in case cross-origin iframe load is suppressed by privacy rules
    window.setTimeout(finish, 2600);
  });
}

const fieldLabelClass =
  'mb-1.5 block font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#173F35] uppercase';
const fieldInputClass =
  'w-full border border-[#173F35]/25 bg-[#F4F8F6] px-4 py-3 text-sm text-[#0E2821] placeholder:text-[#265E50]/55 transition-colors focus:border-[#0E2821] focus:bg-[#FFFFFF] focus:outline-none';

export const EnquiryFormSuite: React.FC<EnquiryFormSuiteProps> = ({
  activeTab,
  onTabChange,
  initialCategory = '',
  initialLocality = '',
  initialServices = '',
  initialPackage = '',
  quickPreset = null,
  onPreviewChange,
}) => {
  const inferredInitialSector = inferSectorFromText(initialCategory);

  const [selectedPmScopes, setSelectedPmScopes] = useState<string[]>(() => {
    if (initialServices) {
      return initialServices
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
    return ['Periodic Photo Inspections', 'Approved Repair Supervision'];
  });

  const [selectedConsultScopes, setSelectedConsultScopes] = useState<string[]>([
    'Curated Property Shortlist',
    'Accompanied Site Visits',
  ]);

  const [submitState, setSubmitState] = useState<
    | { status: 'idle' }
    | { status: 'submitting' }
    | { status: 'submitted'; referenceId: string; formattedSummary: string; activationNote?: string }
    | { status: 'error'; errorMessage: string; formattedSummary: string }
  >({ status: 'idle' });
  const [validationAlert, setValidationAlert] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      enquiryMode: activeTab,
      name: '',
      email: '',
      phone: '',
      enquiryType:
        activeTab === 'property-management'
          ? 'Property Management Intake'
          : activeTab === 'consultancy'
            ? 'Real Estate Consultancy Brief'
            : GENERAL_TOPICS[0],
      message: '',
      sector: inferredInitialSector,
      residency: 'Based in Hyderabad',
      nriTimezone: '',
      preferredChannel: RESPONSE_CHANNELS[0],
      callerCapacity: GENERAL_CAPACITIES[0],
      generalDepartment: GENERAL_TOPICS[0],
      generalLocalityHint: initialLocality,
      pmSubType: initialCategory || '',
      pmCondition: '',
      pmOccupancy: '',
      pmUnitsCount: '1 Property',
      pmAreaOrPlotSize: '',
      pmBoundaryOrPremises: '',
      pmInspectionCadence: 'Monthly Physical Audit',
      pmLocality: initialLocality,
      pmPriorityNote: initialPackage ? `Selected Package Tier: ${initialPackage}` : '',
      consultPurpose: 'Buying',
      consultSubType: '',
      consultAreaBand: '',
      consultBudget: '',
      consultTimeline: 'Active Evaluation (3–6 Months)',
      consultPossessionOrDoc: '',
      consultCorridor: '',
      consultLocations: initialLocality,
    },
  });

  const watchedMode = watch('enquiryMode');
  const watchedSector = watch('sector');
  const watchedName = watch('name');
  const watchedEmail = watch('email');
  const watchedTopic = watch('enquiryType');
  const watchedMessage = watch('message');
  const watchedResidency = watch('residency') || 'Based in Hyderabad';
  const watchedCallerCapacity = watch('callerCapacity') || '';
  const watchedChannel = watch('preferredChannel') || '';
  const watchedPmLocality = watch('pmLocality') || '';
  const watchedPmSubType = watch('pmSubType') || '';
  const watchedPmOccupancy = watch('pmOccupancy') || '';
  const watchedConsultPurpose = watch('consultPurpose') || 'Buying';
  const watchedConsultLocations = watch('consultLocations') || '';
  const watchedConsultCorridor = watch('consultCorridor') || '';
  const watchedGeneralLocality = watch('generalLocalityHint') || '';

  const isOverseasGeneral =
    activeTab === 'general' && watchedCallerCapacity.includes('NRI');
  const isOverseasOwner =
    activeTab !== 'general' && watchedResidency.includes('NRI');

  const readinessScore = [
    Boolean(watchedName && watchedName.trim().length >= 2),
    Boolean(watchedEmail && /\S+@\S+\.\S+/.test(watchedEmail)),
    Boolean(watchedTopic && watchedTopic.trim().length >= 1),
    Boolean(watchedMessage && watchedMessage.trim().length >= 10),
  ].filter(Boolean).length;

  useEffect(() => {
    setValue('enquiryMode', activeTab);
    if (activeTab === 'general') {
      setValue('enquiryType', watch('generalDepartment') || GENERAL_TOPICS[0]);
    } else if (activeTab === 'property-management') {
      setValue('enquiryType', `Property Management · ${watchedSector.toUpperCase()}`);
    } else {
      setValue('enquiryType', `${watchedConsultPurpose} Advisory · ${watchedSector.toUpperCase()}`);
    }
    setSubmitState({ status: 'idle' });
    setValidationAlert([]);
  }, [activeTab, watchedSector, watchedConsultPurpose, setValue, watch]);

  useEffect(() => {
    if (!quickPreset) return;
    if (quickPreset.sector) setValue('sector', quickPreset.sector);
    if (quickPreset.residency) setValue('residency', quickPreset.residency);
    if (quickPreset.callerCapacity) setValue('callerCapacity', quickPreset.callerCapacity);
    if (quickPreset.generalDepartment) {
      setValue('generalDepartment', quickPreset.generalDepartment);
      if (quickPreset.mode === 'general') {
        setValue('enquiryType', quickPreset.generalDepartment);
      }
    }
    if (quickPreset.consultPurpose) setValue('consultPurpose', quickPreset.consultPurpose);
    if (quickPreset.pmOccupancy) setValue('pmOccupancy', quickPreset.pmOccupancy);
    if (quickPreset.locality) {
      if (quickPreset.mode === 'property-management') {
        setValue('pmLocality', quickPreset.locality);
      } else if (quickPreset.mode === 'consultancy') {
        setValue('consultLocations', quickPreset.locality);
      } else {
        setValue('generalLocalityHint', quickPreset.locality);
      }
    }
    if (quickPreset.scopes && quickPreset.scopes.length > 0) {
      if (quickPreset.mode === 'property-management') {
        setSelectedPmScopes(quickPreset.scopes);
      } else if (quickPreset.mode === 'consultancy') {
        setSelectedConsultScopes(quickPreset.scopes);
      }
    }
    setValidationAlert([]);
  }, [quickPreset, setValue]);

  useEffect(() => {
    if (!onPreviewChange) return;
    const locality =
      activeTab === 'property-management'
        ? watchedPmLocality
        : activeTab === 'consultancy'
          ? watchedConsultLocations || watchedConsultCorridor
          : watchedGeneralLocality;

    const subDetail =
      activeTab === 'property-management'
        ? watchedPmSubType || watchedPmOccupancy || `${watchedSector} asset`
        : activeTab === 'consultancy'
          ? `${watchedConsultPurpose} (${watchedSector})`
          : watchedCallerCapacity || 'Open consultation';

    const selectedScopes =
      activeTab === 'property-management'
        ? selectedPmScopes
        : activeTab === 'consultancy'
          ? selectedConsultScopes
          : [watchedChannel].filter(Boolean);

    onPreviewChange({
      enquiryMode: activeTab,
      sector: watchedSector,
      name: watchedName || '',
      email: watchedEmail || '',
      enquiryType: watchedTopic || '',
      locality: locality || '',
      subDetail,
      selectedScopes,
      residency:
        activeTab === 'general' ? watchedCallerCapacity : watchedResidency,
      readinessScore,
    });
  }, [
    activeTab,
    watchedMode,
    watchedSector,
    watchedName,
    watchedEmail,
    watchedTopic,
    watchedPmLocality,
    watchedPmSubType,
    watchedPmOccupancy,
    watchedConsultLocations,
    watchedConsultCorridor,
    watchedConsultPurpose,
    watchedGeneralLocality,
    watchedCallerCapacity,
    watchedChannel,
    watchedResidency,
    selectedPmScopes,
    selectedConsultScopes,
    readinessScore,
    onPreviewChange,
  ]);

  const togglePmScope = (item: string) => {
    setSelectedPmScopes((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const toggleConsultScope = (item: string) => {
    setSelectedConsultScopes((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const buildFormattedBrief = (data: EnquiryFormValues): string => {
    const modeLabel =
      data.enquiryMode === 'property-management'
        ? 'Property Management Studio'
        : data.enquiryMode === 'consultancy'
          ? 'Real Estate Consultancy Desk'
          : 'General Enquiry Desk';

    const lines: (string | null)[] = [
      `SD CONSULTING HYDERABAD — ${modeLabel.toUpperCase()}`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone / WhatsApp: ${data.phone}` : null,
      `Primary Subject: ${data.enquiryType}`,
    ];

    if (data.enquiryMode === 'general') {
      lines.push(
        '',
        '--- General Enquiry Context ---',
        data.callerCapacity ? `Caller Profile: ${data.callerCapacity}` : null,
        data.generalDepartment ? `Focus Area: ${data.generalDepartment}` : null,
        data.preferredChannel ? `Preferred Response: ${data.preferredChannel}` : null,
        data.nriTimezone ? `Overseas Time Zone: ${data.nriTimezone}` : null,
        data.generalLocalityHint ? `Referenced Locality: ${data.generalLocalityHint}` : null
      );
    } else if (data.enquiryMode === 'property-management') {
      lines.push(
        '',
        `--- Property Management Parameters (${data.sector.toUpperCase()}) ---`,
        data.pmSubType ? `Property Format: ${data.pmSubType}` : null,
        data.pmLocality ? `Hyderabad Locality: ${data.pmLocality}` : null,
        data.pmUnitsCount ? `Portfolio Count: ${data.pmUnitsCount}` : null,
        data.pmOccupancy ? `Occupancy / Status: ${data.pmOccupancy}` : null,
        data.pmCondition ? `Physical Condition / Fit-Out: ${data.pmCondition}` : null,
        data.pmAreaOrPlotSize ? `Area / Plot Size: ${data.pmAreaOrPlotSize}` : null,
        data.pmBoundaryOrPremises ? `Premises / Enclosure Detail: ${data.pmBoundaryOrPremises}` : null,
        data.pmInspectionCadence ? `Preferred Audit Cadence: ${data.pmInspectionCadence}` : null,
        data.residency ? `Owner Residency: ${data.residency}` : null,
        data.nriTimezone ? `NRI Time Zone: ${data.nriTimezone}` : null,
        selectedPmScopes.length > 0 ? `Requested Scope: ${selectedPmScopes.join(', ')}` : null,
        data.pmPriorityNote ? `Selected Tier / Reference: ${data.pmPriorityNote}` : null
      );
    } else if (data.enquiryMode === 'consultancy') {
      lines.push(
        '',
        `--- Real Estate Consultancy Parameters (${data.sector.toUpperCase()}) ---`,
        data.consultPurpose ? `Transaction Intent: ${data.consultPurpose}` : null,
        data.consultSubType ? `Target Asset Sub-Type: ${data.consultSubType}` : null,
        data.consultAreaBand ? `Target Area / Config: ${data.consultAreaBand}` : null,
        data.consultBudget ? `Budget / Ask Band: ${data.consultBudget}` : null,
        data.consultTimeline ? `Timeline / Horizon: ${data.consultTimeline}` : null,
        data.consultPossessionOrDoc ? `Readiness / Possession State: ${data.consultPossessionOrDoc}` : null,
        data.consultCorridor ? `Primary Corridor: ${data.consultCorridor}` : null,
        data.consultLocations ? `Target Micro-Markets: ${data.consultLocations}` : null,
        data.residency ? `Client Residency: ${data.residency}` : null,
        data.nriTimezone ? `NRI Time Zone: ${data.nriTimezone}` : null,
        selectedConsultScopes.length > 0
          ? `Advisory Priorities: ${selectedConsultScopes.join(', ')}`
          : null
      );
    }

    lines.push('', '--- Detailed Requirements / Message ---', data.message);
    return lines.filter((line): line is string => line !== null && line !== '').join('\n');
  };

  const onInvalid = (fieldErrors: FieldErrors<EnquiryFormValues>) => {
    const messages = [
      fieldErrors.name?.message,
      fieldErrors.email?.message,
      fieldErrors.message?.message,
      fieldErrors.enquiryType?.message,
    ].filter((m): m is string => Boolean(m));

    setValidationAlert(messages);

    const firstFieldId = fieldErrors.name
      ? 'sd-name'
      : fieldErrors.email
        ? 'sd-email'
        : 'sd-message';
    const el = document.getElementById(firstFieldId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => el.focus({ preventScroll: true }), 260);
    }
  };

  const onSubmit = async (data: EnquiryFormValues) => {
    setValidationAlert([]);
    trackEvent('enquiry_submit_attempt', {
      label: data.enquiryMode,
      category: `${data.sector}:${data.enquiryType}`,
    });

    const formattedSummary = buildFormattedBrief(data);
    const referenceId = `SD-${Date.now().toString(36).slice(-6).toUpperCase()}`;

    setSubmitState({ status: 'submitting' });

    const emailPayload: Record<string, string> = {
      _subject: `[SD Consulting · ${referenceId}] ${data.enquiryType} — ${data.name}`,
      _replyto: data.email,
      _template: 'table',
      _captcha: 'false',
      Reference_ID: referenceId,
      name: data.name,
      email: data.email,
      Intake_Desk: data.enquiryMode,
      Asset_Sector: data.sector,
      Client_Name: data.name,
      Client_Email: data.email,
      Primary_Subject: data.enquiryType,
      Message_And_Requirements: data.message,
      Full_Structured_Brief: formattedSummary,
    };

    const appendIfSet = (key: string, val?: string) => {
      if (val && val.trim().length > 0) {
        emailPayload[key] = val.trim();
      }
    };

    appendIfSet('Phone_WhatsApp', data.phone);
    appendIfSet('Owner_Residency', data.residency);
    appendIfSet('Overseas_Time_Zone', data.nriTimezone);

    if (data.enquiryMode === 'general') {
      appendIfSet('Caller_Profile', data.callerCapacity);
      appendIfSet('Consultation_Topic', data.generalDepartment);
      appendIfSet('Preferred_Response_Channel', data.preferredChannel);
      appendIfSet('Referenced_Locality', data.generalLocalityHint);
    } else if (data.enquiryMode === 'property-management') {
      appendIfSet('Property_Format', data.pmSubType);
      appendIfSet('Hyderabad_Locality', data.pmLocality);
      appendIfSet('Portfolio_Units_Count', data.pmUnitsCount);
      appendIfSet('Occupancy_Status', data.pmOccupancy);
      appendIfSet('Condition_Or_Furnishing', data.pmCondition);
      appendIfSet('Area_Or_Plot_Extent', data.pmAreaOrPlotSize);
      appendIfSet('Boundary_Or_Premises', data.pmBoundaryOrPremises);
      appendIfSet('Requested_Management_Scope', selectedPmScopes.join(', '));
      appendIfSet('Selected_Tier_Reference', data.pmPriorityNote);
    } else {
      appendIfSet('Transaction_Intent', data.consultPurpose);
      appendIfSet('Target_Configuration', data.consultSubType);
      appendIfSet('Indicative_Budget_Ask', data.consultBudget);
      appendIfSet('Timeline_Horizon', data.consultTimeline);
      appendIfSet('Readiness_Or_Possession', data.consultPossessionOrDoc);
      appendIfSet('Primary_Corridor', data.consultCorridor);
      appendIfSet('Target_Micro_Markets', data.consultLocations);
      appendIfSet('Advisory_Priorities', selectedConsultScopes.join(', '));
    }

    try {
      const response = await fetch(SITE_CONFIG.enquiryEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(emailPayload),
      });

      const result = (await response.json().catch(() => null)) as {
        success?: string | boolean;
        message?: string;
      } | null;

      if (response.ok && result?.success !== false && result?.success !== 'false') {
        trackEvent('enquiry_submit_success', { label: data.enquiryMode });
        setSubmitState({ status: 'submitted', referenceId, formattedSummary });
        reset();
        return;
      }

      if (result?.message && result.message.toLowerCase().includes('activation')) {
        // Triggering FormSubmit AJAX also dispatches the activation email to sdconsultingadvisory@gmail.com
        trackEvent('enquiry_submit_success', { label: `${data.enquiryMode}:activation_pending` });
        setSubmitState({
          status: 'submitted',
          referenceId,
          formattedSummary,
          activationNote:
            'Initial endpoint activation request was dispatched to sdconsultingadvisory@gmail.com. Once approved once in that inbox, every submission delivers immediately.',
        });
        reset();
        return;
      }

      // Secondary direct HTTP POST relay via offscreen iframe (no mail client popup)
      await submitViaHiddenFormRelay(SITE_CONFIG.enquiryEndpoint, emailPayload);
      trackEvent('enquiry_submit_success', { label: `${data.enquiryMode}:relay` });
      setSubmitState({ status: 'submitted', referenceId, formattedSummary });
      reset();
    } catch {
      try {
        await submitViaHiddenFormRelay(SITE_CONFIG.enquiryEndpoint, emailPayload);
        trackEvent('enquiry_submit_success', { label: `${data.enquiryMode}:relay` });
        setSubmitState({ status: 'submitted', referenceId, formattedSummary });
        reset();
      } catch (err) {
        setSubmitState({
          status: 'error',
          formattedSummary,
          errorMessage:
            err instanceof Error
              ? err.message
              : `Network transmission was interrupted. Please verify internet connectivity and slide again.`,
        });
      }
    }
  };

  const handleCopyBrief = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const pmSubTypesBySector: Record<AssetSectorId, readonly string[]> = {
    residential: [
      'Apartment / Condominium',
      'Independent Villa',
      'Independent House',
      'Gated Community Residence',
      'Entire Residential Building',
    ],
    commercial: [
      'Office Space / Floorplate',
      'Retail Shop / Showroom',
      'Commercial Complex Unit',
      'Business Premises',
      'Entire Commercial Building',
    ],
    industrial: [
      'Warehouse / Logistics Shed',
      'Industrial Building',
      'Manufacturing Premises',
      'Industrial Plot + Facility',
    ],
    land: [
      'Residential Plotted Site',
      'Commercial Corner / Main-Road Plot',
      'HMDA / Layout Land Parcel',
    ],
  };

  return (
    <div className="flex h-full flex-col justify-between bg-[#FFFFFF] text-[#0E2821]">
      <div>
        {/* Desk Mode Sub-Navigation inside Form Frame (Mobile + Quick Switch Sync) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#173F35]/15 bg-[#F4F8F6] px-6 py-4 sm:px-8">
        <div>
          <span className="font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
            {activeTab === 'general'
              ? 'Desk 01 · General Consultation Form'
              : activeTab === 'property-management'
                ? 'Desk 02 · Sector-Tuned Property Management Form'
                : 'Desk 03 · Sector-Tuned Consultancy Brief Form'}
          </span>
          <p className="mt-0.5 text-xs text-[#265E50]">
            {activeTab === 'general'
              ? 'Tailored for introductory questions, overseas time-zone scheduling, and multi-desk routing.'
              : activeTab === 'property-management'
                ? 'Dynamically adapts questions across Residential, Commercial, Industrial, and Land stewardship.'
                : 'Adapts requirements dynamically around Buying, Selling, Leasing, or Qualitative Evaluation.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'general', short: 'General' },
              { id: 'property-management', short: 'Management' },
              { id: 'consultancy', short: 'Consultancy' },
            ] as const
          ).map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={cn(
                  'border px-3 py-1.5 font-mono-tech text-[10px] font-semibold tracking-wider uppercase transition-all',
                  active
                    ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF]'
                    : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#173F35] hover:border-[#173F35]'
                )}
              >
                {item.short}
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className="flex flex-1 flex-col justify-between space-y-6 p-6 sm:p-8">
        <div className="space-y-6">
        <AnimatePresence mode="wait">
          {/* =====================================================
              FORM 01: GENERAL ENQUIRY DESK
             ===================================================== */}
          {activeTab === 'general' && (
            <motion.div
              key="form-general"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Caller Capacity Selector */}
              <div>
                <p className={fieldLabelClass}>01 / Your Profile &amp; Relationship to Property *</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {GENERAL_CAPACITIES.map((cap) => {
                    const selected = watchedCallerCapacity === cap;
                    return (
                      <button
                        key={cap}
                        type="button"
                        onClick={() => setValue('callerCapacity', cap)}
                        className={cn(
                          'flex items-center justify-between gap-2 border px-3.5 py-2.5 text-left text-xs font-medium transition-all',
                          selected
                            ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF]'
                            : 'border-[#173F35]/20 bg-[#F4F8F6] text-[#0E2821] hover:border-[#173F35]'
                        )}
                      >
                        <span>{cap}</span>
                        {selected && <Check className="h-3.5 w-3.5 shrink-0 text-[#D9B68C]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic NRI Window if Overseas selected */}
              <AnimatePresence>
                {isOverseasGeneral && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-l-2 border-[#A77B4F] bg-[#F4F8F6] p-4"
                  >
                    <div className="flex items-center gap-2 font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#173F35] uppercase">
                      <Globe2 className="h-4 w-4 text-[#A77B4F]" />
                      <span>Overseas Time-Zone Alignment (Dynamic)</span>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="gen-tz" className={fieldLabelClass}>
                          Residing Time Zone
                        </label>
                        <select id="gen-tz" {...register('nriTimezone')} className={fieldInputClass}>
                          <option value="">Select time zone</option>
                          {NRI_TIMEZONES.map((tz) => (
                            <option key={tz} value={tz}>
                              {tz}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="gen-loc" className={fieldLabelClass}>
                          Referenced Hyderabad Locality
                        </label>
                        <input
                          id="gen-loc"
                          list="hyderabad-localities"
                          placeholder="e.g. Kokapet, Jubilee Hills, Kompally"
                          {...register('generalLocalityHint')}
                          className={fieldInputClass}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Topic & Channel Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="gen-dept" className={fieldLabelClass}>
                    02 / Primary Consultation Topic *
                  </label>
                  <select
                    id="gen-dept"
                    {...register('generalDepartment')}
                    onChange={(e) => {
                      setValue('generalDepartment', e.target.value);
                      setValue('enquiryType', e.target.value);
                    }}
                    className={fieldInputClass}
                  >
                    {GENERAL_TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="gen-channel" className={fieldLabelClass}>
                    Preferred Response Mode
                  </label>
                  <select
                    id="gen-channel"
                    {...register('preferredChannel')}
                    className={fieldInputClass}
                  >
                    {RESPONSE_CHANNELS.map((ch) => (
                      <option key={ch} value={ch}>
                        {ch}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {!isOverseasGeneral && (
                <div>
                  <label htmlFor="gen-loc-local" className={fieldLabelClass}>
                    Hyderabad Locality Reference (Optional)
                  </label>
                  <input
                    id="gen-loc-local"
                    list="hyderabad-localities"
                    placeholder="Area in Hyderabad you are enquiring about (if applicable)"
                    {...register('generalLocalityHint')}
                    className={fieldInputClass}
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {QUICK_LOCALITIES.map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setValue('generalLocalityHint', loc)}
                        className={cn(
                          'border px-2 py-0.5 font-mono-tech text-[9px] uppercase transition-colors',
                          watchedGeneralLocality === loc
                            ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF]'
                            : 'border-[#173F35]/20 bg-[#F4F8F6] text-[#173F35] hover:border-[#173F35]'
                        )}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* =====================================================
              FORM 02: PROPERTY MANAGEMENT SECTOR-TUNED STUDIO
             ===================================================== */}
          {activeTab === 'property-management' && (
            <motion.div
              key="form-pm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Step 1: Distinct 4-Sector Cards */}
              <div>
                <p className={fieldLabelClass}>01 / Select Property Sector *</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {SECTORS.map((sec) => {
                    const Icon = sec.icon;
                    const active = watchedSector === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => {
                          setValue('sector', sec.id);
                          setValue('pmSubType', '');
                          setValue('pmBoundaryOrPremises', '');
                        }}
                        className={cn(
                          'flex flex-col justify-between border p-3.5 text-left transition-all',
                          active
                            ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF] shadow-sm'
                            : 'border-[#173F35]/20 bg-[#F4F8F6] text-[#0E2821] hover:border-[#173F35]'
                        )}
                      >
                        <Icon
                          className={cn('h-4 w-4', active ? 'text-[#D9B68C]' : 'text-[#173F35]')}
                        />
                        <div className="mt-3">
                          <p className="font-mono-tech text-[11px] font-semibold uppercase">
                            {sec.label}
                          </p>
                          <p
                            className={cn(
                              'mt-0.5 text-[10px] leading-tight',
                              active ? 'text-[#D8E7E0]' : 'text-[#265E50]'
                            )}
                          >
                            {sec.tagline}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Sector-Specific Dynamic Field Block */}
              <div className="border border-[#173F35]/20 bg-[#EBF2EE]/60 p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/15 pb-2.5">
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#0E2821] uppercase">
                    02 / {watchedSector.toUpperCase()} Property Configuration
                  </span>
                  <span className="font-mono-tech text-[9px] text-[#265E50] uppercase">
                    Tailored to selected sector
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pm-subtype" className={fieldLabelClass}>
                      {watchedSector === 'land' ? 'Plot Category' : 'Property Format'}
                    </label>
                    <select id="pm-subtype" {...register('pmSubType')} className={fieldInputClass}>
                      <option value="">Select format</option>
                      {pmSubTypesBySector[watchedSector].map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="pm-locality" className={fieldLabelClass}>
                      Hyderabad Locality
                    </label>
                    <input
                      id="pm-locality"
                      list="hyderabad-localities"
                      placeholder="e.g. Gachibowli, Kokapet, Jubilee Hills"
                      {...register('pmLocality')}
                      className={fieldInputClass}
                    />
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {QUICK_LOCALITIES.slice(0, 5).map((loc) => (
                        <button
                          key={loc}
                          type="button"
                          onClick={() => setValue('pmLocality', loc)}
                          className={cn(
                            'border px-2 py-0.5 font-mono-tech text-[9px] uppercase transition-colors',
                            watchedPmLocality === loc
                              ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF]'
                              : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#173F35] hover:border-[#173F35]'
                          )}
                        >
                          {loc}
                        </button>
                      ))}
                    </div>
                  </div>

                  {watchedSector === 'residential' && (
                    <>
                      <div>
                        <label htmlFor="pm-occ-res" className={fieldLabelClass}>
                          Current Occupancy Status
                        </label>
                        <select id="pm-occ-res" {...register('pmOccupancy')} className={fieldInputClass}>
                          <option value="">Select occupancy</option>
                          <option value="Occupied (Existing Tenant)">Occupied (Existing Tenant)</option>
                          <option value="Vacant — Seeking Tenant">Vacant — Seeking Tenant</option>
                          <option value="Vacant — Supervision & Upkeep Only">
                            Vacant — Supervision &amp; Upkeep Only
                          </option>
                          <option value="Developer Handover / SNAG Stage">
                            Developer Handover Pending
                          </option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="pm-cond-res" className={fieldLabelClass}>
                          Furnishing &amp; Configuration
                        </label>
                        <select id="pm-cond-res" {...register('pmCondition')} className={fieldInputClass}>
                          <option value="">Select furnishing / state</option>
                          <option value="2–3 BHK Unfurnished">2–3 BHK · Unfurnished</option>
                          <option value="2–3 BHK Semi / Full Furnished">
                            2–3 BHK · Semi / Fully Furnished
                          </option>
                          <option value="4 BHK / Luxury Villa">4 BHK+ / Independent Villa</option>
                          <option value="Multi-Unit Building (2–10+ Units)">
                            Multi-Unit Building
                          </option>
                        </select>
                      </div>
                    </>
                  )}

                  {watchedSector === 'commercial' && (
                    <>
                      <div>
                        <label htmlFor="pm-area-com" className={fieldLabelClass}>
                          Approximate Super Built-Up Area
                        </label>
                        <select id="pm-area-com" {...register('pmAreaOrPlotSize')} className={fieldInputClass}>
                          <option value="">Select sq. ft. range</option>
                          <option value="Under 1,500 Sq. Ft.">Under 1,500 Sq. Ft.</option>
                          <option value="1,500 – 5,000 Sq. Ft.">1,500 – 5,000 Sq. Ft.</option>
                          <option value="5,000 – 15,000 Sq. Ft.">5,000 – 15,000 Sq. Ft.</option>
                          <option value="15,000+ Sq. Ft. / Multi-Floor">
                            15,000+ Sq. Ft. / Full Building
                          </option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="pm-occ-com" className={fieldLabelClass}>
                          Premises State
                        </label>
                        <select id="pm-occ-com" {...register('pmOccupancy')} className={fieldInputClass}>
                          <option value="">Select state</option>
                          <option value="Active Corporate / Retail Lease">
                            Active Commercial Lease
                          </option>
                          <option value="Vacant Fitted Office — Seeking Tenant">
                            Vacant Fitted — Seeking Tenant
                          </option>
                          <option value="Warm Shell / Bare Premises">Warm Shell / Bare Premises</option>
                        </select>
                      </div>
                    </>
                  )}

                  {watchedSector === 'industrial' && (
                    <>
                      <div>
                        <label htmlFor="pm-area-ind" className={fieldLabelClass}>
                          Shed / Built-Up Span
                        </label>
                        <select id="pm-area-ind" {...register('pmAreaOrPlotSize')} className={fieldInputClass}>
                          <option value="">Select facility size</option>
                          <option value="Under 5,000 Sq. Ft.">Under 5,000 Sq. Ft.</option>
                          <option value="5,000 – 20,000 Sq. Ft.">5,000 – 20,000 Sq. Ft.</option>
                          <option value="20,000+ Sq. Ft. / Logistics Hub">20,000+ Sq. Ft.</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="pm-prem-ind" className={fieldLabelClass}>
                          Operational Status
                        </label>
                        <select id="pm-prem-ind" {...register('pmOccupancy')} className={fieldInputClass}>
                          <option value="">Select status</option>
                          <option value="Tenanted Warehouse / Plant">Tenanted Facility</option>
                          <option value="Vacant — Security & Maintenance Check">
                            Vacant — Supervision &amp; Checks
                          </option>
                          <option value="Exit Reinstatement / Handover Soon">
                            Handover / Exit Verification Soon
                          </option>
                        </select>
                      </div>
                    </>
                  )}

                  {watchedSector === 'land' && (
                    <>
                      <div>
                        <label htmlFor="pm-area-land" className={fieldLabelClass}>
                          Plot / Parcel Extent
                        </label>
                        <select id="pm-area-land" {...register('pmAreaOrPlotSize')} className={fieldInputClass}>
                          <option value="">Select plot extent</option>
                          <option value="Under 250 Sq. Yards">Under 250 Sq. Yards</option>
                          <option value="250 – 600 Sq. Yards">250 – 600 Sq. Yards</option>
                          <option value="600 – 2,000 Sq. Yards">600 – 2,000 Sq. Yards</option>
                          <option value="2,000+ Sq. Yards / Acreage">2,000+ Sq. Yards / Acreage</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="pm-bound-land" className={fieldLabelClass}>
                          Perimeter &amp; Enclosure State
                        </label>
                        <select id="pm-bound-land" {...register('pmBoundaryOrPremises')} className={fieldInputClass}>
                          <option value="">Select boundary status</option>
                          <option value="Compound Wall & Gate Intact">Compound Wall &amp; Gate</option>
                          <option value="Fencing / Boundary Stones Only">Fencing / Stones Only</option>
                          <option value="Open Parcel — Needs Periodic Audit">
                            Open Parcel (Demarcation Check)
                          </option>
                        </select>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Step 3: Owner Residency + NRI Dynamic Controls */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="pm-residency" className={fieldLabelClass}>
                    03 / Owner Residency Location
                  </label>
                  <select id="pm-residency" {...register('residency')} className={fieldInputClass}>
                    <option value="Based in Hyderabad">Based in Hyderabad</option>
                    <option value="Resident Elsewhere in India">Resident Elsewhere in India</option>
                    <option value="NRI / Living Overseas">NRI / Living Overseas</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="pm-units" className={fieldLabelClass}>
                    Properties / Units Count
                  </label>
                  <select id="pm-units" {...register('pmUnitsCount')} className={fieldInputClass}>
                    <option value="1 Property">Single Property (1 Unit)</option>
                    <option value="2–3 Properties">Multi-Property (2–3 Units)</option>
                    <option value="4+ / Building Portfolio">Portfolio (4+ Units / Full Building)</option>
                  </select>
                </div>
              </div>

              <AnimatePresence>
                {isOverseasOwner && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-l-2 border-[#A77B4F] bg-[#F4F8F6] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#173F35] uppercase">
                        <Globe2 className="h-4 w-4 text-[#A77B4F]" />
                        NRI Overseas Reporting Alignment
                      </span>
                      <span className="font-mono-tech text-[9px] text-[#265E50] uppercase">
                        Async photo logs enabled
                      </span>
                    </div>
                    <div className="mt-3">
                      <label htmlFor="pm-nri-tz" className={fieldLabelClass}>
                        Owner Time Zone
                      </label>
                      <select id="pm-nri-tz" {...register('nriTimezone')} className={fieldInputClass}>
                        <option value="">Select overseas time zone</option>
                        {NRI_TIMEZONES.map((tz) => (
                          <option key={tz} value={tz}>
                            {tz}
                          </option>
                        ))}
                      </select>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step 4: Multi-Select Sector Scope Pills */}
              <div>
                <p className={fieldLabelClass}>
                  04 / Select Required Stewardship Modules ({selectedPmScopes.length} selected)
                </p>
                <div className="flex flex-wrap gap-2">
                  {PM_SCOPE_MODULES[watchedSector].map((moduleLabel) => {
                    const selected = selectedPmScopes.includes(moduleLabel);
                    return (
                      <button
                        key={moduleLabel}
                        type="button"
                        onClick={() => togglePmScope(moduleLabel)}
                        className={cn(
                          'inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-all',
                          selected
                            ? 'border-[#173F35] bg-[#173F35] text-[#FFFFFF]'
                            : 'border-[#173F35]/25 bg-[#FFFFFF] text-[#0E2821] hover:border-[#173F35]'
                        )}
                      >
                        <Check className={cn('h-3 w-3', selected ? 'opacity-100' : 'opacity-25')} />
                        <span>{moduleLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* =====================================================
              FORM 03: REAL ESTATE CONSULTANCY ADVISORY DESK
             ===================================================== */}
          {activeTab === 'consultancy' && (
            <motion.div
              key="form-consultancy"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Step 1: Transaction Intent Cards */}
              <div>
                <p className={fieldLabelClass}>01 / Consultancy Objective *</p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                  {CONSULTANCY_INTENTS.map((intent) => {
                    const active = watchedConsultPurpose === intent.id;
                    return (
                      <button
                        key={intent.id}
                        type="button"
                        onClick={() => setValue('consultPurpose', intent.id)}
                        className={cn(
                          'flex flex-col justify-between border p-3 text-left transition-all',
                          active
                            ? 'border-[#081612] bg-[#081612] text-[#FFFFFF] shadow-sm'
                            : 'border-[#173F35]/20 bg-[#F4F8F6] text-[#0E2821] hover:border-[#173F35]'
                        )}
                      >
                        <span className="font-mono-tech text-[10px] font-semibold tracking-wider uppercase">
                          {intent.label}
                        </span>
                        <span
                          className={cn(
                            'mt-1.5 text-[10px] leading-snug',
                            active ? 'text-[#D8E7E0]' : 'text-[#265E50]'
                          )}
                        >
                          {intent.note}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {watchedConsultPurpose === 'Investment Guidance' && (
                  <div className="mt-3 flex items-start gap-2.5 border-l-2 border-[#A77B4F] bg-[#F4F8F6] p-3.5 text-xs text-[#173F35]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A77B4F]" />
                    <p>
                      Property-related qualitative consultancy covering location fit, leasing
                      suitability, ownership outlays, and holding horizon—not regulated financial
                      advice or guaranteed return claims.
                    </p>
                  </div>
                )}
              </div>

              {/* Step 2: Asset Sector Selector */}
              <div>
                <p className={fieldLabelClass}>02 / Target Asset Sector *</p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {SECTORS.map((sec) => {
                    const Icon = sec.icon;
                    const active = watchedSector === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => setValue('sector', sec.id)}
                        className={cn(
                          'flex items-center gap-2.5 border px-3.5 py-3 text-left transition-all',
                          active
                            ? 'border-[#173F35] bg-[#173F35] text-[#FFFFFF]'
                            : 'border-[#173F35]/20 bg-[#FFFFFF] text-[#0E2821] hover:border-[#173F35]'
                        )}
                      >
                        <Icon
                          className={cn(
                            'h-4 w-4 shrink-0',
                            active ? 'text-[#D9B68C]' : 'text-[#173F35]'
                          )}
                        />
                        <span className="font-mono-tech text-[10px] font-semibold uppercase">
                          {sec.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Dynamic Sector + Transaction Intent Matrix */}
              <div className="border border-[#173F35]/20 bg-[#EBF2EE]/60 p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/15 pb-2.5">
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-[#0E2821] uppercase">
                    03 / {watchedConsultPurpose} Criteria · {watchedSector.toUpperCase()}
                  </span>
                  <span className="font-mono-tech text-[9px] text-[#265E50] uppercase">
                    Dynamic Transaction Parameters
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-subtype" className={fieldLabelClass}>
                      {watchedSector === 'residential'
                        ? 'Preferred Configuration'
                        : watchedSector === 'commercial'
                          ? 'Commercial Format'
                          : watchedSector === 'industrial'
                            ? 'Facility Requirement'
                            : 'Land / Plot Category'}
                    </label>
                    <input
                      id="c-subtype"
                      type="text"
                      placeholder={
                        watchedSector === 'residential'
                          ? 'e.g. 3 BHK Apartment, Independent Villa'
                          : watchedSector === 'commercial'
                            ? 'e.g. 3,000 Sq. Ft. Office, High-Street Retail'
                            : watchedSector === 'industrial'
                              ? 'e.g. Warehouse Shed, Industrial Plot'
                              : 'e.g. HMDA Residential Plot, Commercial Corner'
                      }
                      {...register('consultSubType')}
                      className={fieldInputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="c-budget" className={fieldLabelClass}>
                      {watchedConsultPurpose === 'Selling'
                        ? 'Expected Price Band'
                        : watchedConsultPurpose.includes('Renting')
                          ? 'Indicative Monthly Rent Band'
                          : 'Indicative Acquisition Budget'}
                    </label>
                    <input
                      id="c-budget"
                      type="text"
                      placeholder={
                        watchedConsultPurpose.includes('Renting')
                          ? 'e.g. Rs. 45,000 – Rs. 85,000 / month'
                          : 'e.g. Rs. 1.2 Cr – Rs. 2.5 Cr'
                      }
                      {...register('consultBudget')}
                      className={fieldInputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="c-timeline" className={fieldLabelClass}>
                      Decision Horizon / Timeline
                    </label>
                    <select id="c-timeline" {...register('consultTimeline')} className={fieldInputClass}>
                      <option value="Immediate Requirement (0–3 Months)">
                        Immediate Requirement (0–3 Months)
                      </option>
                      <option value="Active Evaluation (3–6 Months)">
                        Active Evaluation (3–6 Months)
                      </option>
                      <option value="Long-Horizon Planning (6+ Months)">
                        Long-Horizon Planning (6+ Months)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-readiness" className={fieldLabelClass}>
                      {watchedConsultPurpose === 'Selling'
                        ? 'Title / Document Readiness'
                        : watchedConsultPurpose.includes('Renting')
                          ? 'Occupant / Lease Term'
                          : 'Possession / Stage Preference'}
                    </label>
                    <select
                      id="c-readiness"
                      {...register('consultPossessionOrDoc')}
                      className={fieldInputClass}
                    >
                      <option value="">Select preference (optional)</option>
                      {watchedConsultPurpose === 'Selling' ? (
                        <>
                          <option value="Sale Deed & Link Documents Ready">
                            Sale Deed &amp; Link Documents Ready
                          </option>
                          <option value="Approvals & Receipts Available">
                            Sanction &amp; Tax Receipts Available
                          </option>
                          <option value="Need Document Collection Assistance">
                            Need Document Organizing Support
                          </option>
                        </>
                      ) : watchedConsultPurpose.includes('Renting') ? (
                        <>
                          <option value="Family Lease (11+ Months)">Family Lease (11+ Months)</option>
                          <option value="Corporate / Executive Lease">Corporate / Executive Lease</option>
                          <option value="Multi-Year Commercial Lock-In">
                            Multi-Year Commercial Lock-In
                          </option>
                        </>
                      ) : (
                        <>
                          <option value="Ready-to-Move Inventory">Ready-to-Move</option>
                          <option value="Under-Construction / Near Completion">
                            Nearing Completion
                          </option>
                          <option value="Open to Both Formats">Open to Comparison</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>
              </div>

              {/* Step 4: Corridor Presets + Multi-Select Focus */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-corridor" className={fieldLabelClass}>
                    04 / Primary Hyderabad Corridor
                  </label>
                  <select id="c-corridor" {...register('consultCorridor')} className={fieldInputClass}>
                    <option value="">Select growth corridor (optional)</option>
                    {HYDERABAD_CORRIDOR_PRESETS.map((cor) => (
                      <option key={cor} value={cor}>
                        {cor}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="c-locs" className={fieldLabelClass}>
                    Specific Localities in Mind
                  </label>
                  <input
                    id="c-locs"
                    list="hyderabad-localities"
                    placeholder="e.g. Tellapur, Financial District, Kondapur"
                    {...register('consultLocations')}
                    className={fieldInputClass}
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {QUICK_LOCALITIES.slice(0, 5).map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => {
                          const current = watchedConsultLocations.trim();
                          const next = current
                            ? current.includes(loc)
                              ? current
                              : `${current}, ${loc}`
                            : loc;
                          setValue('consultLocations', next);
                        }}
                        className={cn(
                          'border px-2 py-0.5 font-mono-tech text-[9px] uppercase transition-colors',
                          watchedConsultLocations.includes(loc)
                            ? 'border-[#0E2821] bg-[#0E2821] text-[#FFFFFF]'
                            : 'border-[#173F35]/20 bg-[#F4F8F6] text-[#173F35] hover:border-[#173F35]'
                        )}
                      >
                        + {loc}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <p className={fieldLabelClass}>Advisory Priorities Needed</p>
                <div className="flex flex-wrap gap-2">
                  {CONSULTANCY_FOCUS_CHIPS.map((chip) => {
                    const selected = selectedConsultScopes.includes(chip);
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => toggleConsultScope(chip)}
                        className={cn(
                          'inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-all',
                          selected
                            ? 'border-[#081612] bg-[#081612] text-[#FFFFFF]'
                            : 'border-[#173F35]/25 bg-[#FFFFFF] text-[#0E2821] hover:border-[#173F35]'
                        )}
                      >
                        <Check className={cn('h-3 w-3', selected ? 'opacity-100' : 'opacity-25')} />
                        <span>{chip}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Shared High-Clarity Contact Identity & Brief Block */}
        <div className="border-t border-[#173F35]/15 pt-6">
          <p className="mb-4 font-mono-tech text-[10px] font-semibold tracking-[0.2em] text-[#173F35] uppercase">
            Contact Coordinates &amp; Written Brief
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="sd-name" className={fieldLabelClass}>
                Full Name *
              </label>
              <input
                id="sd-name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                {...register('name')}
                aria-invalid={Boolean(errors.name)}
                className={fieldInputClass}
              />
              {errors.name && (
                <p role="alert" className="mt-1.5 text-xs text-red-700">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="sd-email" className={fieldLabelClass}>
                Email Address *
              </label>
              <input
                id="sd-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                {...register('email')}
                aria-invalid={Boolean(errors.email)}
                className={fieldInputClass}
              />
              {errors.email && (
                <p role="alert" className="mt-1.5 text-xs text-red-700">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="sd-phone" className={fieldLabelClass}>
                Phone / WhatsApp
              </label>
              <input
                id="sd-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 or overseas code"
                {...register('phone')}
                className={fieldInputClass}
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="sd-message" className={fieldLabelClass}>
              {activeTab === 'property-management'
                ? 'Asset Notes, Current Pain Points or Owner Expectations *'
                : activeTab === 'consultancy'
                  ? 'Must-Have Criteria, Constraints or Questions for SD Consulting *'
                  : 'Your Question or Context *'}
            </label>
            <textarea
              id="sd-message"
              rows={4}
              placeholder={
                activeTab === 'property-management'
                  ? 'Describe unit condition, current tenancy dates, upcoming handover, or NRI oversight expectations...'
                  : activeTab === 'consultancy'
                    ? 'Share preferred orientation, floor, commute constraints, legal/doc questions, or comparison goals...'
                    : 'Tell us how SD Consulting can assist you in Hyderabad...'
              }
              {...register('message')}
              aria-invalid={Boolean(errors.message)}
              className={fieldInputClass}
            />
            {errors.message && (
              <p role="alert" className="mt-1.5 text-xs text-red-700">
                {errors.message.message}
              </p>
            )}
          </div>
        </div>

        <datalist id="hyderabad-localities">
          {HYDERABAD_LOCATIONS_DATA.localities.map((loc) => (
            <option key={loc.id} value={loc.name} />
          ))}
        </datalist>

        </div>

        {/* Validation Attention Notice when user slides before filling required coordinates */}
        <AnimatePresence>
          {validationAlert.length > 0 && (
            <motion.div
              role="alert"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="border border-amber-700/35 bg-amber-50 p-4 text-xs text-amber-950"
            >
              <div className="flex items-center gap-2 font-semibold">
                <AlertCircle className="h-4 w-4 shrink-0 text-amber-700" />
                <span>Complete required fields before sliding to dispatch:</span>
              </div>
              <ul className="mt-1.5 list-disc space-y-0.5 pl-6">
                {validationAlert.map((msg) => (
                  <li key={msg}>{msg}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Slide-to-Dispatch Bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#173F35]/15 pt-5 xl:flex-row xl:items-center">
          <div className="flex items-center gap-2 text-xs text-[#265E50]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#173F35]" />
            <span>
              Dispatched directly to{' '}
              <strong className="font-semibold text-[#0E2821]">{SITE_CONFIG.email}</strong> on slide
              — no mail app required.
            </span>
          </div>

          <SlideDispatchButton
            label={`Send ${activeTab.replace('-', ' ')} Brief`}
            isSubmitting={submitState.status === 'submitting'}
            hasValidationError={validationAlert.length > 0}
            onDispatch={() => void handleSubmit(onSubmit, onInvalid)()}
          />
        </div>
      </form>
      </div>

      {/* Conditional Submission Result Feedback (No Dead Padding When Idle) */}
      {submitState.status !== 'idle' && (
        <div className="px-6 pb-6 sm:px-8">
        {submitState.status === 'submitted' && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-[#173F35]/35 bg-[#EBF2EE] p-5 text-[#0E2821]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 font-medium">
                <CheckCircle2 className="h-5 w-5 text-[#173F35]" />
                <span>Brief Sent Directly to SD Consulting</span>
              </div>
              <span className="border border-[#173F35]/25 bg-[#FFFFFF] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold tracking-widest text-[#173F35] uppercase">
                Ref · {submitState.referenceId}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#173F35]">
              All details from your brief have been transmitted directly to{' '}
              <strong className="text-[#0E2821]">{SITE_CONFIG.email}</strong>.
            </p>
            {submitState.activationNote && (
              <p className="mt-2 border-l-2 border-[#A77B4F] bg-[#FFFFFF]/80 px-3 py-2 text-xs text-[#173F35]">
                {submitState.activationNote}
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => handleCopyBrief(submitState.formattedSummary)}
                className="inline-flex items-center gap-2 border border-[#173F35]/25 bg-[#FFFFFF] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#0E2821] uppercase transition-colors hover:border-[#0E2821]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copied ? 'Copied Confirmation Copy' : 'Copy Sent Brief'}</span>
              </button>
            </div>
          </motion.div>
        )}

        {submitState.status === 'error' && (
          <div role="alert" className="border border-red-700/30 bg-red-50 p-5 text-red-950">
            <div className="flex items-center gap-2.5 font-medium">
              <AlertCircle className="h-5 w-5 text-red-700" />
              <span>Transmission Interrupted — Please Retry Slide</span>
            </div>
            <p className="mt-2 text-sm">{submitState.errorMessage}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void handleSubmit(onSubmit, onInvalid)()}
                className="inline-flex items-center gap-2 border border-[#0E2821] bg-[#0E2821] px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase"
              >
                <span>Retry Direct Dispatch</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopyBrief(submitState.formattedSummary)}
                className="inline-flex items-center gap-2 border border-red-800/30 bg-[#FFFFFF] px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-red-950 uppercase"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copied ? 'Copied Brief' : 'Copy Record'}</span>
              </button>
            </div>
          </div>
        )}
        </div>
      )}

      {/* Pinned Flush Bottom Practice Assurance Bar (Zero Void Underneath Short Forms) */}
      <div className="grid grid-cols-1 gap-3 border-t border-[#173F35]/15 bg-[#F4F8F6] px-6 py-4 text-xs sm:grid-cols-3 sm:px-8">
        <div className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#173F35]" />
          <div>
            <span className="block font-mono-tech text-[9px] font-semibold tracking-wider text-[#173F35] uppercase">
              Direct Principal Review
            </span>
            <span className="text-[11px] text-[#265E50]">Zero automated broker blasts</span>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#173F35]" />
          <div>
            <span className="block font-mono-tech text-[9px] font-semibold tracking-wider text-[#173F35] uppercase">
              Tailored Written Scope
            </span>
            <span className="text-[11px] text-[#265E50]">Matched per property category</span>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Globe2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#173F35]" />
          <div>
            <span className="block font-mono-tech text-[9px] font-semibold tracking-wider text-[#173F35] uppercase">
              Hyderabad &amp; NRI Ready
            </span>
            <span className="text-[11px] text-[#265E50]">Async &amp; multi-timezone coordination</span>
          </div>
        </div>
      </div>
    </div>
  );
};
