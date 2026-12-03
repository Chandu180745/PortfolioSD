import type { IllustrativeComparisonProperty } from '@/types';

export const CONSULTANCY_HERO = {
  eyebrow: 'SECONDARY DIVISION — REAL ESTATE CONSULTANCY',
  headline: 'BETTER PROPERTY DECISIONS BEGIN WITH BETTER GUIDANCE.',
  introduction:
    'Property decisions involve financial commitments, location preferences, documentation, evaluation and long-term expectations. SD Consulting aims to simplify the property decision-making journey through requirement assessment, property shortlisting, site visit coordination, comparison and transaction support.',
  ctaLabel: 'DISCUSS YOUR PROPERTY REQUIREMENTS',
};

export const CONSULTANCY_CORE_DIVISIONS = [
  {
    id: 'buying',
    number: '01',
    title: 'Property Buying Consultancy',
    description:
      'Structured buyer representation focused on clarifying requirements, shortlisting suitable options, comparing characteristics, and coordinating transaction follow-through.',
    services: [
      'Buyer requirement assessment',
      'Budget identification',
      'Location preferences',
      'Property category identification',
      'Residential property search',
      'Commercial property search',
      'Property shortlisting',
      'Property comparison',
      'Site visit coordination',
      'Property evaluation assistance',
      'Negotiation coordination',
      'Transaction support',
    ],
  },
  {
    id: 'selling',
    number: '02',
    title: 'Property Selling Assistance',
    description:
      'Methodical support for property owners preparing to sell—organising asset details, coordinating qualified buyer enquiries, scheduling visits, and following through on documentation.',
    services: [
      'Seller requirement collection',
      'Property information organisation',
      'Property presentation assistance',
      'Buyer enquiry coordination',
      'Property visit scheduling',
      'Offer coordination',
      'Negotiation assistance',
      'Documentation coordination',
      'Transaction follow-up',
    ],
    note: 'SD Consulting coordinates the selling process diligently without guaranteeing final sale prices or completion timelines.',
  },
  {
    id: 'rental-owners',
    number: '03',
    title: 'Rental Consultancy — For Owners',
    description:
      'Helping landlords position rental properties clearly, coordinate enquiries with owner authorisation, schedule walkthroughs, and align lease agreements.',
    services: [
      'Rental property positioning',
      'Rental requirement assessment',
      'Property promotion with authorisation',
      'Tenant enquiry coordination',
      'Site visit scheduling',
      'Rental negotiation',
      'Agreement coordination',
    ],
  },
  {
    id: 'rental-tenants',
    number: '04',
    title: 'Rental Consultancy — For Tenants',
    description:
      'Assisting prospective residential and commercial tenants with budget-aligned shortlisting, locality comparison, viewings, and lease coordination.',
    services: [
      'Rental requirement collection',
      'Budget-based property shortlisting',
      'Locality-based search',
      'Property viewing coordination',
      'Rental comparison',
      'Lease coordination',
    ],
  },
];

export const CONSULTANCY_ASSET_PRACTICES = [
  {
    id: 'residential-consultancy',
    title: 'Residential Property Consultancy',
    propertyTypes: [
      'Apartments',
      'Independent houses',
      'Villas',
      'Gated communities',
      'Residential buildings',
      'Residential plots',
    ],
    services: [
      'Budget-based search',
      'Location comparison',
      'Property shortlisting',
      'Property feature comparison',
      'Site visit coordination',
      'Buying assistance',
      'Selling assistance',
      'Rental assistance',
    ],
    imageKey: 'residentialApartments' as const,
  },
  {
    id: 'commercial-consultancy',
    title: 'Commercial Property Consultancy',
    propertyTypes: [
      'Office spaces',
      'Retail properties',
      'Commercial buildings',
      'Commercial complexes',
      'Commercial plots',
      'Business premises',
    ],
    services: [
      'Requirement assessment',
      'Location comparison',
      'Commercial property shortlisting',
      'Site visits',
      'Property comparison',
      'Buying and selling coordination',
      'Leasing assistance',
      'Transaction follow-up',
    ],
    imageKey: 'commercialTower' as const,
  },
  {
    id: 'industrial-consultancy',
    title: 'Industrial & Warehouse Consultancy',
    propertyTypes: [
      'Industrial plots',
      'Warehouses',
      'Industrial buildings',
      'Manufacturing premises',
      'Logistics-related property requirements',
    ],
    services: [
      'Requirement assessment',
      'Property shortlisting',
      'Location comparison',
      'Site visit coordination',
      'Property comparison',
      'Transaction coordination',
    ],
    imageKey: 'industrialWarehouse' as const,
  },
  {
    id: 'land-plot-consultancy',
    title: 'Land & Plot Consultancy',
    propertyTypes: ['Residential plots', 'Commercial plots', 'Plotted layouts', 'Land parcels'],
    services: [
      'Plot requirement assessment',
      'Location shortlisting',
      'Budget comparison',
      'Plot size comparison',
      'Site visit coordination',
      'Documentation collection coordination',
      'Transaction assistance',
    ],
    note: 'SD Consulting assists with documentation collection and coordination; independent legal title verification and certification must be obtained from qualified legal professionals.',
    imageKey: 'landPlots' as const,
  },
];

export const INVESTMENT_GUIDANCE = {
  eyebrow: 'INVESTMENT-RELATED CONSULTANCY',
  headline: 'LOOK BEYOND THE PROPERTY. UNDERSTAND THE DECISION.',
  disclaimer:
    'This service represents property-related consultancy, not regulated financial investment advice. SD Consulting does not promise guaranteed returns, appreciation, or rental yields.',
  services: [
    'Investment objective assessment',
    'Budget assessment',
    'Location comparison',
    'Residential versus commercial property considerations',
    'Property category comparison',
    'Rental potential discussion',
    'Ownership cost considerations',
    'Property shortlisting',
    'Documentation coordination',
    'Long-term suitability discussion',
  ],
};

export const CONSULTANCY_EXECUTION_PILLARS = [
  {
    id: 'shortlisting-comparison',
    number: '01',
    title: 'Property Shortlisting & Comparison',
    services: [
      'Requirement-based search',
      'Locality comparison',
      'Budget comparison',
      'Area and size comparison',
      'Property type comparison',
      'Bedroom and bathroom requirements',
      'Property feature comparison',
      'Availability coordination',
      'Site visit planning',
    ],
  },
  {
    id: 'site-visits',
    number: '02',
    title: 'Site Visits & Evaluation Coordination',
    services: [
      'Appointment scheduling',
      'Property walkthroughs',
      'Site visit coordination',
      'Requirement-based observations',
      'Shortlisted property comparison',
      'Follow-up communication',
    ],
    note: 'Requirement-based walkthrough observations do not constitute structural engineering certification.',
  },
  {
    id: 'negotiation-transaction',
    number: '03',
    title: 'Negotiation & Transaction Coordination',
    services: [
      'Buyer and seller communication',
      'Offer coordination',
      'Negotiation assistance',
      'Transaction milestone coordination',
      'Documentation collection',
      'Registration coordination through appropriate professionals',
      'Transaction follow-up',
    ],
  },
  {
    id: 'documentation-coordination',
    number: '04',
    title: 'Property Documentation Coordination',
    services: [
      'Sale deed collection',
      'Ownership document collection',
      'Encumbrance Certificate coordination',
      'Property tax record collection',
      'Approved plan documentation',
      'Existing agreement collection',
      'Documentation checklist preparation',
      'Professional legal verification referral where required',
    ],
    note: 'SD Consulting does not independently certify document authenticity or legal validity.',
  },
  {
    id: 'nri-consultancy',
    number: '05',
    title: 'NRI Real Estate Consultancy',
    services: [
      'Residential property search',
      'Commercial property search',
      'Investment-oriented property shortlisting',
      'Rental property requirements',
      'Property selling coordination',
      'Site visit coordination through authorised local representatives',
      'Documentation coordination',
      'Communication and progress updates',
    ],
  },
];

export const CONSULTANCY_PROCESS_STEPS = [
  {
    step: '01',
    title: 'UNDERSTAND',
    description: "Understand the client's requirements, budget, location and intended purpose.",
  },
  {
    step: '02',
    title: 'SHORTLIST',
    description: 'Identify and compare suitable properties.',
  },
  {
    step: '03',
    title: 'VISIT',
    description: 'Coordinate property visits and walkthroughs.',
  },
  {
    step: '04',
    title: 'EVALUATE',
    description: 'Help compare property characteristics and relevant considerations.',
  },
  {
    step: '05',
    title: 'NEGOTIATE',
    description: 'Coordinate discussions, offers and negotiations.',
  },
  {
    step: '06',
    title: 'COORDINATE',
    description: 'Assist with documentation and transaction coordination.',
  },
];

export const ILLUSTRATIVE_COMPARISON_PROPERTIES: IllustrativeComparisonProperty[] = [
  {
    id: 'comp-a',
    label: 'ILLUSTRATIVE OPTION A',
    category: 'Gated Community Apartment',
    locality: 'Kondapur / HITEC Corridor (Illustrative)',
    configuration: '3 BHK · 3 Bathrooms · 2 Covered Parking',
    builtUpArea: '2,150 sq. ft. (Example)',
    indicativeBudgetBand: 'Discuss per current market brief',
    highlights: [
      'Proximity to IT & corporate hubs',
      'Established community maintenance framework',
      'Strong tenant-demand profile for working professionals',
    ],
    evaluationNotes: 'Suited for long-term residential hold with moderate upkeep scope.',
  },
  {
    id: 'comp-b',
    label: 'ILLUSTRATIVE OPTION B',
    category: 'Independent Villa in Gated Enclave',
    locality: 'Kokapet / Narsingi Corridor (Illustrative)',
    configuration: '4 BHK · 4 Bathrooms · Private Lawn',
    builtUpArea: '3,400 sq. ft. (Example)',
    indicativeBudgetBand: 'Discuss per current market brief',
    highlights: [
      'Lower density community layout & privacy',
      'ORR connectivity toward Financial District & Airport',
      'Higher periodic exterior & landscape maintenance attention',
    ],
    evaluationNotes: 'Suited for family occupation or premium long-stay leasing.',
  },
  {
    id: 'comp-c',
    label: 'ILLUSTRATIVE OPTION C',
    category: 'Commercial Warm-Shell Office Suite',
    locality: 'Madhapur / Financial District (Illustrative)',
    configuration: 'Open Floor Plate · 2 Restrooms · 3 Parking Bays',
    builtUpArea: '2,800 sq. ft. (Example)',
    indicativeBudgetBand: 'Discuss per current market brief',
    highlights: [
      'Commercial lease escalation clauses typically structured',
      'Requires dedicated HVAC & common-area CAM review',
      'Distinct commercial property tax and fit-out considerations',
    ],
    evaluationNotes: 'Evaluate alongside ownership costs and lease horizon.',
  },
];
