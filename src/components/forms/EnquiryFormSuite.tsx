import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { HYDERABAD_LOCATIONS_DATA } from '@/data/locations';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import type { EnquiryTab } from '@/types';

const enquirySchema = z.object({
  enquiryMode: z.enum(['general', 'property-management', 'consultancy', 'vendor']),
  name: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).'),
  email: z.string().trim().email('Please provide a valid email address.'),
  phone: z.string().trim().optional(),
  enquiryType: z.string().trim().min(1, 'Please select an enquiry topic.'),
  message: z.string().trim().min(10, 'Please share a brief note (at least 10 characters).'),

  // Optional Property Management fields
  pmCategory: z.string().optional(),
  pmLocality: z.string().optional(),
  pmCount: z.string().optional(),
  pmOccupancy: z.string().optional(),
  pmServices: z.string().optional(),

  // Optional Consultancy fields
  consultPurpose: z.string().optional(),
  consultCategory: z.string().optional(),
  consultBudget: z.string().optional(),
  consultLocation: z.string().optional(),

  // Optional Vendor fields
  vendorCompany: z.string().optional(),
  vendorServiceCategory: z.string().optional(),
  vendorLocations: z.string().optional(),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

export interface EnquiryLivePreview {
  enquiryMode: EnquiryTab;
  name: string;
  email: string;
  enquiryType: string;
  locality: string;
  category: string;
  readinessScore: number;
}

interface EnquiryFormSuiteProps {
  initialTab?: EnquiryTab;
  initialCategory?: string;
  initialLocality?: string;
  initialServices?: string;
  initialPackage?: string;
  onPreviewChange?: (preview: EnquiryLivePreview) => void;
}

const TAB_CONFIG: Record<
  EnquiryTab,
  { label: string; defaultTopic: string; subtitle: string }
> = {
  general: {
    label: 'General Enquiry',
    defaultTopic: 'General Information / Consultation',
    subtitle: 'Introduce your question or request an introductory call with SD Consulting.',
  },
  'property-management': {
    label: 'Property Management',
    defaultTopic: 'Property Management Proposal / Onboarding',
    subtitle:
      'Share details about your residential, commercial, industrial, or NRI-owned property.',
  },
  consultancy: {
    label: 'Real Estate Consultancy',
    defaultTopic: 'Real Estate Buying / Selling / Rental / Investment Consultancy',
    subtitle:
      'Describe your buying, selling, leasing, or investment-oriented requirement in Hyderabad.',
  },
  vendor: {
    label: 'Vendor Registration',
    defaultTopic: 'Service Provider / Vendor Introduction',
    subtitle:
      'Submit your trade capabilities and Hyderabad service coverage for future reference.',
  },
};

export const EnquiryFormSuite: React.FC<EnquiryFormSuiteProps> = ({
  initialTab = 'general',
  initialCategory = '',
  initialLocality = '',
  initialServices = '',
  initialPackage = '',
  onPreviewChange,
}) => {
  const [activeTab, setActiveTab] = useState<EnquiryTab>(initialTab);
  const [showOptionalDetails, setShowOptionalDetails] = useState<boolean>(
    initialTab !== 'general' || Boolean(initialCategory || initialLocality)
  );
  const [submitState, setSubmitState] = useState<
    | { status: 'idle' }
    | { status: 'submitting' }
    | { status: 'submitted' }
    | { status: 'unconfigured'; formattedSummary: string; mailtoHref: string }
    | { status: 'error'; errorMessage: string }
  >({ status: 'idle' });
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
      enquiryMode: initialTab,
      name: '',
      email: '',
      phone: '',
      enquiryType: TAB_CONFIG[initialTab].defaultTopic,
      message: '',
      pmCategory: initialCategory,
      pmLocality: initialLocality,
      pmCount: '1',
      pmOccupancy: '',
      pmServices: initialPackage ? `${initialPackage}${initialServices ? ` — ${initialServices}` : ''}` : initialServices,
      consultPurpose: '',
      consultCategory: initialCategory,
      consultBudget: '',
      consultLocation: initialLocality,
      vendorCompany: '',
      vendorServiceCategory: '',
      vendorLocations: initialLocality,
    },
  });

  const watchedName = watch('name');
  const watchedEmail = watch('email');
  const watchedTopic = watch('enquiryType');
  const watchedMessage = watch('message');
  const watchedPmLocality = watch('pmLocality');
  const watchedConsultLocation = watch('consultLocation');
  const watchedVendorLocations = watch('vendorLocations');
  const watchedPmCategory = watch('pmCategory');
  const watchedConsultCategory = watch('consultCategory');
  const watchedVendorService = watch('vendorServiceCategory');

  const readinessScore = [
    Boolean(watchedName && watchedName.trim().length >= 2),
    Boolean(watchedEmail && /\S+@\S+\.\S+/.test(watchedEmail)),
    Boolean(watchedTopic && watchedTopic.trim().length >= 1),
    Boolean(watchedMessage && watchedMessage.trim().length >= 10),
  ].filter(Boolean).length;

  useEffect(() => {
    if (!onPreviewChange) return;
    const locality =
      activeTab === 'property-management'
        ? watchedPmLocality || ''
        : activeTab === 'consultancy'
          ? watchedConsultLocation || ''
          : activeTab === 'vendor'
            ? watchedVendorLocations || ''
            : '';
    const category =
      activeTab === 'property-management'
        ? watchedPmCategory || ''
        : activeTab === 'consultancy'
          ? watchedConsultCategory || ''
          : activeTab === 'vendor'
            ? watchedVendorService || ''
            : '';

    onPreviewChange({
      enquiryMode: activeTab,
      name: watchedName || '',
      email: watchedEmail || '',
      enquiryType: watchedTopic || '',
      locality,
      category,
      readinessScore,
    });
  }, [
    activeTab,
    watchedName,
    watchedEmail,
    watchedTopic,
    watchedPmLocality,
    watchedConsultLocation,
    watchedVendorLocations,
    watchedPmCategory,
    watchedConsultCategory,
    watchedVendorService,
    readinessScore,
    onPreviewChange,
  ]);

  useEffect(() => {
    setActiveTab(initialTab);
    setValue('enquiryMode', initialTab);
    setValue('enquiryType', TAB_CONFIG[initialTab].defaultTopic);
    if (initialTab !== 'general' || initialCategory || initialLocality) {
      setShowOptionalDetails(true);
    }
    if (initialCategory) {
      setValue('pmCategory', initialCategory);
      setValue('consultCategory', initialCategory);
    }
    if (initialLocality) {
      setValue('pmLocality', initialLocality);
      setValue('consultLocation', initialLocality);
      setValue('vendorLocations', initialLocality);
    }
    if (initialServices || initialPackage) {
      setValue(
        'pmServices',
        initialPackage ? `${initialPackage}${initialServices ? ` — ${initialServices}` : ''}` : initialServices
      );
    }
  }, [initialTab, initialCategory, initialLocality, initialServices, initialPackage, setValue]);

  const handleTabChange = (tab: EnquiryTab) => {
    setActiveTab(tab);
    setValue('enquiryMode', tab);
    setValue('enquiryType', TAB_CONFIG[tab].defaultTopic);
    setShowOptionalDetails(tab !== 'general');
    setSubmitState({ status: 'idle' });
  };

  const buildFormattedBrief = (data: EnquiryFormValues): string => {
    const lines = [
      `SD Consulting — ${TAB_CONFIG[data.enquiryMode].label}`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      `Topic: ${data.enquiryType}`,
      '',
      'Message / Requirements:',
      data.message,
    ];

    if (data.enquiryMode === 'property-management') {
      lines.push(
        '',
        '--- Property Management Details ---',
        data.pmCategory ? `Property Category: ${data.pmCategory}` : null,
        data.pmLocality ? `Locality: ${data.pmLocality}` : null,
        data.pmCount ? `Number of Properties: ${data.pmCount}` : null,
        data.pmOccupancy ? `Occupancy Status: ${data.pmOccupancy}` : null,
        data.pmServices ? `Required Services: ${data.pmServices}` : null
      );
    } else if (data.enquiryMode === 'consultancy') {
      lines.push(
        '',
        '--- Real Estate Consultancy Details ---',
        data.consultPurpose ? `Requirement Type: ${data.consultPurpose}` : null,
        data.consultCategory ? `Property Category: ${data.consultCategory}` : null,
        data.consultBudget ? `Budget Range: ${data.consultBudget}` : null,
        data.consultLocation ? `Preferred Location: ${data.consultLocation}` : null
      );
    } else if (data.enquiryMode === 'vendor') {
      lines.push(
        '',
        '--- Vendor / Service Provider Details ---',
        data.vendorCompany ? `Company / Vendor Name: ${data.vendorCompany}` : null,
        data.vendorServiceCategory ? `Service Category: ${data.vendorServiceCategory}` : null,
        data.vendorLocations ? `Service Locations: ${data.vendorLocations}` : null
      );
    }

    return lines.filter((line): line is string => line !== null).join('\n');
  };

  const onSubmit = async (data: EnquiryFormValues) => {
    trackEvent('enquiry_submit_attempt', {
      label: data.enquiryMode,
      category: data.enquiryType,
    });

    const formattedSummary = buildFormattedBrief(data);
    const subject = encodeURIComponent(`[SD Consulting] ${data.enquiryType} — ${data.name}`);
    const body = encodeURIComponent(formattedSummary);
    const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;

    if (!SITE_CONFIG.enquiryEndpoint) {
      // Strictly never pretend submission succeeded when no backend endpoint is configured
      trackEvent('enquiry_submit_unconfigured', {
        label: data.enquiryMode,
      });
      setSubmitState({
        status: 'unconfigured',
        formattedSummary,
        mailtoHref,
      });
      return;
    }

    setSubmitState({ status: 'submitting' });
    try {
      const response = await fetch(SITE_CONFIG.enquiryEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...data,
          submittedAt: new Date().toISOString(),
          source: 'sd-consulting-portfolio',
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission returned status ${response.status}`);
      }

      trackEvent('enquiry_submit_success', {
        label: data.enquiryMode,
      });
      setSubmitState({ status: 'submitted' });
      reset();
    } catch (err) {
      setSubmitState({
        status: 'error',
        errorMessage:
          err instanceof Error
            ? `${err.message}. You may send your brief directly to ${SITE_CONFIG.email}.`
            : `Unable to reach enquiry endpoint. Please email ${SITE_CONFIG.email} directly.`,
      });
    }
  };

  const handleCopyBrief = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'w-full border border-[#173F35]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#0E2821] placeholder:text-[#265E50]/55 focus:border-[#173F35] focus:outline-none';
  const labelClass = 'mb-1.5 block font-mono-tech text-[0.6875rem] tracking-[0.16em] text-[#173F35] uppercase';

  return (
    <div className="bg-[#FFFFFF] overflow-hidden text-[#0E2821]">
      {/* Mode Selector Tabs */}
      <div className="grid grid-cols-2 border-b border-[#173F35]/20 sm:grid-cols-4">
        {(Object.keys(TAB_CONFIG) as EnquiryTab[]).map((tabKey) => {
          const active = activeTab === tabKey;
          return (
            <motion.button
              key={tabKey}
              type="button"
              whileTap={{ scale: 0.985 }}
              onClick={() => handleTabChange(tabKey)}
              className={cn(
                'group relative border-r border-b border-[#173F35]/15 px-3 py-3 text-left transition-colors last:border-r-0 sm:border-b-0 sm:px-4 sm:py-4',
                active
                  ? 'text-[#FFFFFF]'
                  : 'bg-[#FFFFFF] text-[#0E2821] hover:bg-[#173F35] hover:text-[#FFFFFF]'
              )}
            >
              {active && (
                <motion.span
                  layoutId="enquiry-tab-active"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  className="absolute inset-0 bg-[#173F35]"
                />
              )}
              <span
                className={cn(
                  'relative z-10 block font-mono-tech text-[0.625rem] tracking-[0.16em] uppercase sm:tracking-[0.2em]',
                  active ? 'text-[#C2D6CD]' : 'text-[#265E50] group-hover:text-[#C2D6CD]'
                )}
              >
                Enquiry Path
              </span>
              <span className="relative z-10 mt-1 block font-display text-base font-medium sm:text-xl">
                {TAB_CONFIG[tabKey].label}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="p-6 sm:p-10">
        <div className="mb-8 border-b border-[#173F35]/15 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono-tech text-[11px] font-medium tracking-[0.22em] text-[#173F35] uppercase">
              {TAB_CONFIG[activeTab].label}
            </p>
            <span className="bg-[#EBF2EE] px-2.5 py-1 font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#173F35] uppercase">
              Required Readiness: {readinessScore} / 4
            </span>
          </div>
          <p className="mt-2 text-sm text-[#173F35]">{TAB_CONFIG[activeTab].subtitle}</p>
          <div className="mt-4 h-1 w-full overflow-hidden bg-[#173F35]/15">
            <motion.div
              className="h-full bg-[#173F35]"
              initial={false}
              animate={{ width: `${(readinessScore / 4) * 100}%` }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
          <input type="hidden" {...register('enquiryMode')} />

          {/* Step 1: Essential Contact Details */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="sd-name" className={labelClass}>
                Full Name *
              </label>
              <input
                id="sd-name"
                type="text"
                placeholder="Your name"
                {...register('name')}
                aria-invalid={Boolean(errors.name)}
                className={inputClass}
              />
              {errors.name && (
                <p role="alert" className="mt-1.5 text-xs text-red-700">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="sd-email" className={labelClass}>
                Email Address *
              </label>
              <input
                id="sd-email"
                type="email"
                placeholder="name@example.com"
                {...register('email')}
                aria-invalid={Boolean(errors.email)}
                className={inputClass}
              />
              {errors.email && (
                <p role="alert" className="mt-1.5 text-xs text-red-700">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="sd-phone" className={labelClass}>
                Phone / WhatsApp (Optional)
              </label>
              <input
                id="sd-phone"
                type="tel"
                placeholder="+91 or international number"
                {...register('phone')}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="sd-topic" className={labelClass}>
                Enquiry Type *
              </label>
              <input
                id="sd-topic"
                type="text"
                {...register('enquiryType')}
                aria-invalid={Boolean(errors.enquiryType)}
                className={inputClass}
              />
              {errors.enquiryType && (
                <p role="alert" className="mt-1.5 text-xs text-red-700">
                  {errors.enquiryType.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="sd-message" className={labelClass}>
              Requirement / Message *
            </label>
            <textarea
              id="sd-message"
              rows={4}
              placeholder="Briefly share your property location, goals, or questions..."
              {...register('message')}
              aria-invalid={Boolean(errors.message)}
              className={inputClass}
            />
            {errors.message && (
              <p role="alert" className="mt-1.5 text-xs text-red-700">
                {errors.message.message}
              </p>
            )}
          </div>

          {/* Progressive Optional Details Toggle */}
          <div className="overflow-hidden border border-[#173F35]/20 bg-[#FFFFFF]">
            <button
              type="button"
              onClick={() => setShowOptionalDetails((prev) => !prev)}
              className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-[#EBF2EE]/70"
            >
              <div>
                <p className="font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[#173F35] uppercase">
                  Optional Progressive Details
                </p>
                <p className="mt-0.5 text-xs text-[#265E50]">
                  Add specific property, consultancy, or service details if ready (not required to enquire)
                </p>
              </div>
              {showOptionalDetails ? (
                <ChevronUp className="h-4 w-4 text-[#173F35]" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#173F35]" />
              )}
            </button>

            <AnimatePresence initial={false}>
              {showOptionalDetails && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-[#173F35]/20"
                >
                  <div className="p-5">
                {activeTab === 'property-management' && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="pm-cat" className={labelClass}>
                        Property Category
                      </label>
                      <select id="pm-cat" {...register('pmCategory')} className={inputClass}>
                        <option value="">Select category (optional)</option>
                        <option value="Apartment">Apartment</option>
                        <option value="Independent House">Independent House</option>
                        <option value="Villa">Villa</option>
                        <option value="Gated Community Unit">Gated Community Unit</option>
                        <option value="Entire Residential Building">Entire Residential Building</option>
                        <option value="Office Space">Office Space</option>
                        <option value="Retail Property">Retail Property</option>
                        <option value="Commercial Complex">Commercial Complex</option>
                        <option value="Warehouse / Industrial">Warehouse / Industrial</option>
                        <option value="Land / Plot">Land / Plot</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="pm-loc" className={labelClass}>
                        Property Locality in Hyderabad
                      </label>
                      <input
                        id="pm-loc"
                        list="hyderabad-localities"
                        placeholder="e.g. Gachibowli, Kokapet, Jubilee Hills"
                        {...register('pmLocality')}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="pm-count" className={labelClass}>
                        Number of Properties
                      </label>
                      <input
                        id="pm-count"
                        type="text"
                        placeholder="e.g. 1, 2, Multi-unit"
                        {...register('pmCount')}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="pm-occ" className={labelClass}>
                        Occupancy Status
                      </label>
                      <select id="pm-occ" {...register('pmOccupancy')} className={inputClass}>
                        <option value="">Select status (optional)</option>
                        <option value="Occupied (Existing Tenant)">Occupied (Existing Tenant)</option>
                        <option value="Vacant — Seeking Tenant">Vacant — Seeking Tenant</option>
                        <option value="Vacant — Supervision Only">Vacant — Supervision Only</option>
                        <option value="Under Construction / Handover Soon">
                          Under Construction / Handover Soon
                        </option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="pm-services" className={labelClass}>
                        Required Services / Scope Notes
                      </label>
                      <input
                        id="pm-services"
                        type="text"
                        placeholder="e.g. NRI full management, tenant sourcing, periodic inspections, maintenance"
                        {...register('pmServices')}
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'consultancy' && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-purpose" className={labelClass}>
                        Consultancy Requirement
                      </label>
                      <select id="c-purpose" {...register('consultPurpose')} className={inputClass}>
                        <option value="">Select requirement (optional)</option>
                        <option value="Buying">Buying</option>
                        <option value="Selling">Selling</option>
                        <option value="Renting (Owner)">Renting (Owner)</option>
                        <option value="Renting (Tenant)">Renting (Tenant)</option>
                        <option value="Investment Guidance">Investment-Oriented Evaluation</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="c-cat" className={labelClass}>
                        Property Category
                      </label>
                      <select id="c-cat" {...register('consultCategory')} className={inputClass}>
                        <option value="">Select category (optional)</option>
                        <option value="Residential Apartment / Villa / House">
                          Residential (Apartment / Villa / House)
                        </option>
                        <option value="Commercial Office / Retail / Building">
                          Commercial (Office / Retail / Building)
                        </option>
                        <option value="Industrial / Warehouse">Industrial / Warehouse</option>
                        <option value="Land / Plot">Land / Plot</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="c-budget" className={labelClass}>
                        Indicative Budget Range
                      </label>
                      <input
                        id="c-budget"
                        type="text"
                        placeholder="e.g. Budget range or monthly rent band"
                        {...register('consultBudget')}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="c-loc" className={labelClass}>
                        Preferred Location(s)
                      </label>
                      <input
                        id="c-loc"
                        list="hyderabad-localities"
                        placeholder="e.g. Financial District, Banjara Hills, Kompally"
                        {...register('consultLocation')}
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'vendor' && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="v-comp" className={labelClass}>
                        Vendor / Company Name
                      </label>
                      <input
                        id="v-comp"
                        type="text"
                        placeholder="Registered business or trade name"
                        {...register('vendorCompany')}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="v-cat" className={labelClass}>
                        Service Category
                      </label>
                      <input
                        id="v-cat"
                        type="text"
                        placeholder="e.g. Plumbing, Electrical, Civil, Waterproofing, HVAC, Cleaning"
                        {...register('vendorServiceCategory')}
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="v-loc" className={labelClass}>
                        Service Locations in Hyderabad
                      </label>
                      <input
                        id="v-loc"
                        type="text"
                        placeholder="Areas or corridors served across Hyderabad"
                        {...register('vendorLocations')}
                        className={inputClass}
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'general' && (
                  <p className="text-xs leading-relaxed text-[#173F35]/80">
                    Switch to the Property Management, Real Estate Consultancy, or Vendor
                    Registration tabs above if you would like to attach structured property or trade
                    parameters.
                  </p>
                )}

                    <datalist id="hyderabad-localities">
                      {HYDERABAD_LOCATIONS_DATA.localities.map((loc) => (
                        <option key={loc.id} value={loc.name} />
                      ))}
                    </datalist>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Submit Button */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-[#265E50]">
              Direct email:{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-[#173F35] underline decoration-[#173F35]/60 underline-offset-4"
              >
                {SITE_CONFIG.email}
              </a>
            </p>

            <button
              type="submit"
              disabled={submitState.status === 'submitting'}
              className="inline-flex items-center gap-2.5 border border-[#173F35] bg-[#173F35] px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#FFFFFF] uppercase transition-all hover:bg-[#FFFFFF] hover:text-[#173F35] active:scale-[0.98] disabled:opacity-60"
            >
              {submitState.status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending Enquiry...</span>
                </>
              ) : (
                <>
                  <span>Submit Enquiry</span>
                  <Send className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Form Status Feedback States */}
        {submitState.status === 'submitted' && (
          <div
            role="status"
            className="mt-6 border border-emerald-700/30 bg-emerald-50 p-5 text-emerald-950"
          >
            <div className="flex items-center gap-2.5 font-medium">
              <CheckCircle2 className="h-5 w-5 text-emerald-700" />
              <span>Enquiry Submitted</span>
            </div>
            <p className="mt-2 text-sm">
              Thank you. Your enquiry has been transmitted to SD Consulting&apos;s configured
              intake endpoint.
            </p>
          </div>
        )}

        {submitState.status === 'error' && (
          <div
            role="alert"
            className="mt-6 border border-red-700/30 bg-red-50 p-5 text-red-950"
          >
            <div className="flex items-center gap-2.5 font-medium">
              <AlertCircle className="h-5 w-5 text-red-700" />
              <span>Submission Could Not Be Completed</span>
            </div>
            <p className="mt-2 text-sm">{submitState.errorMessage}</p>
          </div>
        )}

        {submitState.status === 'unconfigured' && (
          <div
            role="status"
            className="liquid-glass-forest mt-6 p-6 text-[#FFFFFF]"
          >
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C2D6CD]" />
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[#C2D6CD] uppercase">
                  Direct Email Dispatch Required (Standalone Static Mode)
                </p>
                <h4 className="mt-1 font-display text-2xl text-[#FFFFFF]">
                  Your enquiry brief is validated and ready to send.
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#D8E7E0]">
                  No automated backend form endpoint (<code className="text-[#FFFFFF]">VITE_ENQUIRY_ENDPOINT</code>)
                  is currently configured on this standalone site, so your enquiry has{' '}
                  <strong className="text-[#FFFFFF]">not</strong> been transmitted to a server.
                  Use the direct email button below or copy the formatted brief to send to{' '}
                  <span className="text-[#FFFFFF]">{SITE_CONFIG.email}</span>.
                </p>
              </div>
            </div>

            <pre className="mt-4 max-h-52 overflow-y-auto border border-[#C2D6CD]/25 bg-[#0E2821]/60 p-4 font-mono-tech text-xs break-words whitespace-pre-wrap text-[#EBF2EE]">
              {submitState.formattedSummary}
            </pre>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={submitState.mailtoHref}
                className="inline-flex items-center gap-2 border border-[#FFFFFF] bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#0E2821] uppercase transition-colors hover:bg-[#173F35] hover:text-[#FFFFFF]"
              >
                <Mail className="h-4 w-4" />
                <span>Open in Email Client</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopyBrief(submitState.formattedSummary)}
                className="inline-flex items-center gap-2 border border-[#C2D6CD]/40 px-4 py-2.5 text-xs font-medium tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copied ? 'Copied Brief' : 'Copy Formatted Brief'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
