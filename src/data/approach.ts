import type { VisitorJourney } from '@/types';

export const APPROACH_DATA = {
  eyebrow: 'OPERATING PHILOSOPHY & WORKFLOWS',
  headline: 'HASSLE-FREE MANAGEMENT. DOCUMENTED AT EVERY STEP.',
  introduction:
    'It all starts when the owner registers near SD Consulting and signs a formal management agreement. From that point onward, SD Consulting handles and maintains everything end-to-end—rents, security deposits, tenants, inspections, upkeep, and clear monthly reporting—offering complete security, trust, and tension-free ownership.',
  supervisedPrinciples: [
    'Owner registers once and signs a start-to-end agreement',
    'Effortless property handover for tension-free ownership',
    'SD Consulting handles rents, deposits & monthly settlements',
    'Complete security, trust, and transparent financial ledgers',
    'Maintenance estimates audited cleanly before execution',
    'Vendors are selected and supervised manually by SD Consulting staff',
    'All expenses are documented with supporting invoices & receipts',
    'Monthly net owner payouts and financial statements delivered cleanly',
    'Owners receive periodic inspection and photo condition updates',
  ],
  methodologyFlow: [
    'OWNER REGISTRATION',
    'PROPERTY ASSESSMENT',
    'SIGNED AGREEMENT',
    'EFFORTLESS HANDOVER',
    'RENT & DEPOSIT CARE',
    'SUPERVISED UPKEEP',
    'MONTHLY SETTLEMENT',
  ],
  maintenanceApprovalSteps: [
    { step: '01', title: 'Maintenance request received', detail: 'Logged from tenant, inspection check, or routine monitoring.' },
    { step: '02', title: 'Issue assessed', detail: 'On-site condition observation and scope verification.' },
    { step: '03', title: 'Estimate audited', detail: 'Repair quotations gathered and benchmarked for fair pricing.' },
    { step: '04', title: 'Transparently logged', detail: 'Findings and cost breakdown recorded in the property file.' },
    { step: '05', title: 'Scope confirmed', detail: 'Execution authorised under the signed management agreement.' },
    { step: '06', title: 'Vendor selected by staff', detail: 'Selected manually by SD Consulting staff—never automated.' },
    { step: '07', title: 'Work coordinated', detail: 'Access, scheduling, and on-site progress supervised end-to-end.' },
    { step: '08', title: 'Completion verified', detail: 'Before-and-after visual verification documented.' },
    { step: '09', title: 'Expense recorded', detail: 'Invoice logged into the monthly financial statement.' },
  ],
  maintenanceRuleNote:
    'Every routine and preventive maintenance task is handled end-to-end by SD Consulting under the signed agreement—with fair audited estimates, before-and-after photos, and clean invoices so owners never have to chase contractors.',
  financialReportingSteps: [
    { step: '01', title: 'Rent & deposits are collected', detail: 'Collected by SD Consulting and verified against actual bank credits—never from screenshots alone.' },
    { step: '02', title: 'Expenses are documented', detail: 'Property repairs, upkeep, and utility bills recorded with supporting invoices.' },
    { step: '03', title: 'Management fees are calculated', detail: 'Computed transparently as per the signed management agreement.' },
    { step: '04', title: 'Financial reconciliation is performed', detail: 'Rents, security deposits, outflows, and pending items balanced cleanly.' },
    { step: '05', title: 'Settlement is reviewed and authorised', detail: 'Statement verified prior to owner payout transfer.' },
    { step: '06', title: 'Net payout is transferred & recorded', detail: 'Net rental settlement is remitted to the owner and logged per the agreement.' },
    { step: '07', title: 'Monthly statement is provided', detail: 'Delivered with supporting expense records, deposit ledger, and inspection updates.' },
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
      description: 'Clear visibility of scheduled maintenance and upcoming property upkeep milestones.',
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
      { label: 'Property Management Scope', to: '/property-management#capabilities' },
      { label: 'NRI Real Estate Consultancy', to: '/real-estate-consultancy#nri-consultancy' },
      { label: 'Ownership Stage Coverage', to: '/property-management#ownership-coverage' },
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
      { label: '6-Stage Advisory Process', to: '/real-estate-consultancy#consultancy-process' },
      { label: 'Sector Consultancy Scope', to: '/real-estate-consultancy#sector-practice' },
    ],
    enquiryPreset: 'consultancy',
  },
];
