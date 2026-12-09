export const BRAND_DATA = {
  headline: 'YOUR PROPERTY. OUR RESPONSIBILITY.',
  heroSubheading: 'PROPERTY MANAGEMENT & REAL ESTATE CONSULTANCY',
  heroSupportingText:
    'Thoughtful property management. Responsible real estate guidance. A structured approach to protecting and managing what matters.',
  intro: {
    eyebrow: '01 / THE PREMISE',
    headline: 'PROPERTY IS AN ASSET. MANAGING IT IS A RESPONSIBILITY.',
    paragraphs: [
      'Property ownership involves much more than acquiring a space. It requires ongoing attention, coordination, documentation, maintenance and informed decisions.',
      'SD Consulting brings property management and real estate consultancy together through a structured approach designed around owner requirements, transparent coordination and responsible property oversight.',
      'From everyday property requirements to important real estate decisions, we aim to make property ownership and transactions more organised and manageable.',
    ],
    principles: [
      {
        number: '01',
        title: 'Responsible Property Management',
        description:
          'Structured oversight across inspections, maintenance coordination, tenancy administration, and documentation with owner approval at the centre.',
      },
      {
        number: '02',
        title: 'Transparent Communication',
        description:
          'Clear financial ledgers, photographic condition updates, and documented estimates so property owners always know the status of their asset.',
      },
      {
        number: '03',
        title: 'Informed Real Estate Guidance',
        description:
          'Methodical property shortlisting, site visit coordination, and transaction support for residential, commercial, industrial, and land requirements.',
      },
    ],
  },
  divisions: [
    {
      id: 'property-management',
      number: '01',
      label: 'PRIMARY DIVISION',
      title: 'PROPERTY MANAGEMENT',
      description:
        'Complete property management and administrative coordination for residential, commercial and industrial properties.',
      ctaLabel: 'Explore Property Management',
      to: '/property-management',
      imageKey: 'interiorLiving' as const,
      highlights: [
        'Onboarding & Condition Assessment',
        'Tenant Sourcing & Lease Administration',
        'Supervised Repairs & Inspections',
        'NRI Remote Property Oversight',
      ],
    },
    {
      id: 'real-estate-consultancy',
      number: '02',
      label: 'SECONDARY DIVISION',
      title: 'REAL ESTATE CONSULTANCY',
      description:
        'Property buying, selling, rental and investment-related consultancy to support better-informed decisions.',
      ctaLabel: 'Explore Real Estate Consultancy',
      to: '/real-estate-consultancy',
      imageKey: 'commercialTower' as const,
      highlights: [
        'Buying & Selling Assistance',
        'Residential & Commercial Shortlisting',
        'Industrial & Land Evaluation',
        'NRI Transaction Coordination',
      ],
    },
    {
      id: 'asset-enhancement',
      number: '03',
      label: 'VALUE-ADD DIVISION',
      title: 'ASSET ENHANCEMENT',
      description:
        'Targeted property improvement and valuation strategy under Property Management designed to grow capital value and recurring rental cash flows.',
      ctaLabel: 'Explore Asset Enhancement',
      to: '/property-management#asset-enhancement',
      imageKey: 'heroVilla' as const,
      highlights: [
        'Asset Improvement & Valuation',
        'Recurring Cash-Flow Uplift',
        'Furnishing & Modernisation Scope',
        'Market-Aligned Rent Repositioning',
      ],
    },
  ],
  whyHighlights: [
    'Owner-focused management',
    'Supervised decision-making',
    'Transparent financial records',
    'Structured maintenance coordination',
    'Documentation management',
    'Periodic property inspections',
    'Clear reporting',
    'Local coordination',
    'Comprehensive property support',
  ],
  differentiators: [
    {
      code: '01',
      title: 'ONE POINT OF COORDINATION',
      description:
        'Property-related requirements are organised through a structured management arrangement.',
    },
    {
      code: '02',
      title: 'OWNER CONTROL',
      description:
        'Important decisions and significant expenditure remain subject to owner approval.',
    },
    {
      code: '03',
      title: 'FINANCIAL TRANSPARENCY',
      description:
        'Rental, expense and maintenance records are organised for clear reporting.',
    },
    {
      code: '04',
      title: 'STRUCTURED MAINTENANCE',
      description:
        'Requests, estimates, approvals and work completion are coordinated.',
    },
    {
      code: '05',
      title: 'PROPERTY OVERSIGHT',
      description:
        'Inspection and condition updates help owners stay informed.',
    },
    {
      code: '06',
      title: 'COMPREHENSIVE SUPPORT',
      description:
        'Residential, commercial, industrial and land-related requirements can be discussed.',
    },
    {
      code: '07',
      title: 'LOCAL COORDINATION',
      description:
        'A Hyderabad-focused service approach.',
    },
    {
      code: '08',
      title: 'RESPONSIBLE COMMUNICATION',
      description:
        'Regular updates and clear communication are central to our management approach.',
    },
  ],
  conversionSection: {
    eyebrow: 'BEGIN THE CONVERSATION',
    headline: "LET'S TAKE THE NEXT STEP FOR YOUR PROPERTY.",
    subtitle:
      'Select the pathway that aligns with your current property requirement to explore tailored capabilities or initiate a direct enquiry.',
    options: [
      {
        title: 'I Own a Property',
        description:
          'Explore structured property management, periodic inspections, tenant coordination, and NRI oversight.',
        ctaLabel: 'Property Onboarding',
        to: '/property-management',
        enquiryPreset: 'property-management' as const,
      },
      {
        title: 'I Need Real Estate Consultancy',
        description:
          'Discuss buying, selling, leasing, property shortlisting, or investment-oriented evaluation in Hyderabad.',
        ctaLabel: 'Consultancy & Shortlisting',
        to: '/real-estate-consultancy',
        enquiryPreset: 'consultancy' as const,
      },
      {
        title: 'I Want to Know More',
        description:
          'Review our supervised management framework, reporting standards, and active service coverage.',
        ctaLabel: 'Explore Company Dossier',
        to: '/about#company-dossier',
        enquiryPreset: 'general' as const,
      },
    ],
  },
  about: {
    eyebrow: 'ABOUT SD CONSULTING',
    headline: 'STRUCTURED STEWARDSHIP FOR MODERN PROPERTY OWNERSHIP.',
    positioningSummary:
      'SD Consulting is an operational sole proprietorship based in Hyderabad, Telangana, delivering structured property management as its primary practice and real estate consultancy as its secondary practice.',
    promise:
      'Property ownership involves responsibilities beyond the initial purchase. It requires regular attention, proper documentation, tenant coordination, financial tracking, maintenance, communication and informed decisions. SD Consulting brings these responsibilities together through an organised, owner-focused and transparent management practice.',
    pillars: [
      'Responsibility',
      'Transparency',
      'Property protection',
      'Owner control',
      'Professional coordination',
      'Structured reporting',
      'Informed property decisions',
      'Long-term property care',
    ],
    disclosures: [
      'SD Consulting operates in Hyderabad, Telangana, India as a dedicated sole proprietorship focused on property management and real estate consultancy.',
      'Service scopes and fee terms are finalised individually after physical property assessment, ownership verification, and mutually agreed requirements.',
      'SD Consulting does not provide independent legal, tax, structural engineering, or regulated financial investment advice; qualified professionals should be engaged where statutory or legal verification is required.',
      'No guaranteed returns, rental yields, capital appreciation, automatic vendor selection, or automated bank payout claims are made.',
    ],
  },
} as const;
