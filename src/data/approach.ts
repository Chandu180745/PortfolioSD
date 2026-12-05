import type { VisitorJourney } from '@/types';

export const APPROACH_DATA = {
  eyebrow: 'OPERATING PHILOSOPHY & WORKFLOWS',
  headline: 'SUPERVISED MANAGEMENT. DOCUMENTED AT EVERY STEP.',
  introduction:
    'SD Consulting is built around an intended supervised management model: coordinating day-to-day property requirements while preserving owner authority over significant expenditure, tenant selection, and key asset decisions.',
  supervisedPrinciples: [
    'SD Consulting coordinates agreed property management activities',
    'Owners remain informed through structured updates',
    'Significant expenditure requires owner approval',
    'Important decisions require owner approval',
    'Maintenance estimates are communicated prior to execution',
    'Vendors are selected manually by SD Consulting staff',
    'Expenses are documented with supporting records',
    'Financial reporting is maintained cleanly',
    'Owners receive periodic inspection and status updates',
  ],
  methodologyFlow: [
    'OWNER REQUIREMENT',
    'PROPERTY ASSESSMENT',
    'AGREED SERVICE SCOPE',
    'MANAGEMENT COORDINATION',
    'OWNER APPROVALS',
    'EXECUTION',
    'REPORTING',
  ],
  maintenanceApprovalSteps: [
    { step: '01', title: 'Maintenance request received', detail: 'Logged from tenant, inspection check, or owner notice.' },
    { step: '02', title: 'Issue assessed', detail: 'Initial condition observation and scope verification.' },
    { step: '03', title: 'Estimate collected', detail: 'Repair quotations gathered and compared for clarity.' },
    { step: '04', title: 'Owner informed', detail: 'Findings and estimate shared clearly with the property owner.' },
    { step: '05', title: 'Approval obtained', detail: 'Work proceeds strictly within agreed approval thresholds.' },
    { step: '06', title: 'Vendor selected by staff', detail: 'Selected manually by SD Consulting staff—never automated.' },
    { step: '07', title: 'Work coordinated', detail: 'Access, scheduling, and on-site progress follow-up.' },
    { step: '08', title: 'Completion verified', detail: 'Before-and-after visual verification documented.' },
    { step: '09', title: 'Expense recorded', detail: 'Invoice logged into the owner financial ledger.' },
  ],
  maintenanceRuleNote:
    'Neither routine nor emergency maintenance expenses are implied to bypass the owner approval thresholds defined in the management agreement.',
  financialReportingSteps: [
    { step: '01', title: 'Rent is recorded', detail: 'Payments logged only after appropriate reconciliation—never from screenshots alone.' },
    { step: '02', title: 'Expenses are documented', detail: 'Owner-approved repairs and utility bills recorded with invoices.' },
    { step: '03', title: 'Management fees are calculated', detail: 'Computed transparently as per agreed service terms.' },
    { step: '04', title: 'Financial reconciliation is performed', detail: 'Inflows, outflows, and pending items balanced.' },
    { step: '05', title: 'Settlement is reviewed and authorised', detail: 'Statement verified prior to payout recording.' },
    { step: '06', title: 'Payout is recorded', detail: 'Recorded according to the agreed arrangement (no automatic bank transfers claimed).' },
    { step: '07', title: 'Monthly statement is provided', detail: 'Delivered with supporting expense records and pending summaries.' },
  ],
  lifecycleStages: [
    { stage: 'DRAFT', summary: 'Initial enquiry logged and preliminary property details gathered.' },
    { stage: 'VERIFICATION PENDING', summary: 'Ownership documents, tax records, and condition checks underway.' },
    { stage: 'VERIFIED', summary: 'Property profile, agreed scope, and management terms finalised.' },
    { stage: 'ACTIVE', summary: 'Property onboarded into active supervision and reporting cycles.' },
    { stage: 'OCCUPIED / VACANT', summary: 'Tracked under rental administration or scheduled vacant supervision.' },
    { stage: 'MAINTENANCE', summary: 'Active repair, refurbishment, or preventive work coordination.' },
    { stage: 'SUSPENDED / TERMINATED', summary: 'Management paused or formal exit and key handover underway.' },
    { stage: 'ARCHIVED', summary: 'Completed closure report and historical records archived.' },
  ],
  reportTypes: [
    {
      title: 'Monthly Financial Statements',
      description: 'Rent received, pending balances, approved expenses, management fee, and net owner settlement.',
    },
    {
      title: 'Quarterly Consolidated Property Reports',
      description: 'Multi-month overview of occupancy, upkeep trends, and upcoming lease milestones where agreed.',
    },
    {
      title: 'Inspection Reports',
      description: 'Structured interior, exterior, plumbing, electrical, and fixture condition observations.',
    },
    {
      title: 'Maintenance Reports',
      description: 'Request logs, estimate comparisons, approval references, and completion verification notes.',
    },
    {
      title: 'Expense Statements',
      description: 'Itemised expenditure ledger supported by vendor invoices and utility receipts.',
    },
    {
      title: 'Property Photographs',
      description: 'Timestamped visual updates from scheduled inspections and before/after repair checks.',
    },
    {
      title: 'Pending Work Summaries',
      description: 'Clear visibility of open maintenance estimates or items awaiting owner decision.',
    },
    {
      title: 'Document Status Summaries',
      description: 'Tracking of lease expiry dates, tax receipts, and agreement renewal timelines.',
    },
  ],
};

export const VISITOR_JOURNEYS: VisitorJourney[] = [
  {
    id: 'owners',
    audience: 'Property Owners',
    prompt: 'I own a property.',
    description: 'Explore structured property management, inspection routines, packages, and onboarding.',
    destinations: [
      { label: 'Property Management Overview', to: '/property-management' },
      { label: 'Ownership Stage Coverage', to: '/property-management#ownership-coverage' },
      { label: 'Management Packages', to: '/property-management#packages' },
    ],
    enquiryPreset: 'property-management',
  },
  {
    id: 'nri-owners',
    audience: 'NRI Property Owners',
    prompt: 'I own property in India but live abroad.',
    description: 'Coordinate local oversight, tenant screening, photographic inspections, and monthly statements remotely.',
    destinations: [
      { label: 'NRI Property Management', to: '/property-management#nri' },
      { label: 'NRI Real Estate Consultancy', to: '/real-estate-consultancy#nri-consultancy' },
      { label: 'Reporting & Accountability', to: '/about#sample-report' },
    ],
    enquiryPreset: 'property-management',
  },
  {
    id: 'buyers',
    audience: 'Buyers',
    prompt: 'I want to buy a property.',
    description: 'Clarify budget and locality priorities with requirement-based shortlisting and site visits.',
    destinations: [
      { label: 'Buying Consultancy', to: '/real-estate-consultancy#buying' },
      { label: 'Ownership Stage Coverage', to: '/property-management#ownership-coverage' },
      { label: 'Hyderabad Locations', to: '/locations' },
    ],
    enquiryPreset: 'consultancy',
  },
  {
    id: 'sellers',
    audience: 'Sellers',
    prompt: 'I want to sell my property.',
    description: 'Organise property details, coordinate prospective buyer walkthroughs, and support transaction follow-up.',
    destinations: [
      { label: 'Selling Assistance', to: '/real-estate-consultancy#selling' },
      { label: 'Submit Property Information', to: '/contact?tab=consultancy' },
    ],
    enquiryPreset: 'consultancy',
  },
  {
    id: 'tenants',
    audience: 'Tenants',
    prompt: 'I am looking for a property or need tenant assistance.',
    description: 'Shortlist residential or commercial spaces to lease, or connect regarding tenant support.',
    destinations: [
      { label: 'Rental Consultancy', to: '/real-estate-consultancy#rental-tenants' },
      { label: 'Tenant Coordination', to: '/property-management#tenant-coordination-support' },
    ],
    enquiryPreset: 'consultancy',
  },
  {
    id: 'investors',
    audience: 'Investors',
    prompt: 'I am exploring property investment.',
    description: 'Compare residential vs. commercial considerations, ownership costs, and long-term suitability.',
    destinations: [
      { label: 'Investment Guidance', to: '/real-estate-consultancy#investment' },
      { label: 'Property Shortlisting & Comparison', to: '/real-estate-consultancy#comparison' },
    ],
    enquiryPreset: 'consultancy',
  },
  {
    id: 'vendors',
    audience: 'Vendors',
    prompt: 'I provide property-related services.',
    description: 'Register your trade or maintenance service profile for consideration in future Hyderabad work orders.',
    destinations: [
      { label: 'Vendor Registration Enquiry', to: '/contact?tab=vendor' },
      { label: 'Vendor Coordination Model', to: '/property-management#vendor-coordination' },
    ],
    enquiryPreset: 'vendor',
  },
];
