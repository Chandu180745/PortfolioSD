import type { PropertyCategoryItem } from '@/types';

export const PROPERTY_CATEGORIES_DATA: PropertyCategoryItem[] = [
  {
    id: 'apartments',
    group: 'Residential',
    title: 'Apartments',
    shortDescription: 'Individual urban apartments and multi-bedroom condominiums across Hyderabad.',
    description:
      'Structured management for owner-investors and NRI owners, alongside buying, selling, and rental consultancy across gated towers and standalone blocks.',
    managementAvailable: 'Tenant sourcing, rent tracking, periodic inspections, society coordination, and maintenance.',
    consultancyAvailable: 'Budget-based shortlisting, locality comparison, buying, selling, and leasing.',
    imageKey: 'interiorLiving',
    enquiryType: 'property-management',
  },
  {
    id: 'independent-houses',
    group: 'Residential',
    title: 'Independent Houses',
    shortDescription: 'Standalone urban residences requiring dedicated exterior and interior care.',
    description:
      'Comprehensive supervision covering plumbing, electrical, waterproofing, utility bills, vacant visits, and tenant coordination for standalone homes.',
    managementAvailable: 'Full onboarding, structural observation, preventive upkeep, and tenant administration.',
    consultancyAvailable: 'Resale evaluation, buyer shortlisting, documentation checklist coordination.',
    imageKey: 'residentialApartments',
    enquiryType: 'property-management',
  },
  {
    id: 'villas',
    group: 'Residential',
    title: 'Villas',
    shortDescription: 'Architectural villas and luxury residences requiring discreet, meticulous stewardship.',
    description:
      'Tailored oversight for occupied or vacant villas, preserving interiors, landscape coordination, equipment servicing, and high-touch reporting.',
    managementAvailable: 'Detailed photographic inspection updates, supervised maintenance, NRI oversight.',
    consultancyAvailable: 'Curated villa shortlisting, site walkthroughs, and transaction coordination.',
    imageKey: 'heroVilla',
    enquiryType: 'property-management',
  },
  {
    id: 'gated-communities',
    group: 'Residential',
    title: 'Gated Communities',
    shortDescription: 'Properties within master-planned residential enclaves and integrated townships.',
    description:
      'Coordinated unit-level management interfacing cleanly with community associations, resident guidelines, and move-in/move-out protocols.',
    managementAvailable: 'Association communication, tenancy lifecycle management, and regular condition checks.',
    consultancyAvailable: 'Community comparison, investment suitability, and lease positioning.',
    imageKey: 'residentialApartments',
    enquiryType: 'property-management',
  },
  {
    id: 'entire-residential-buildings',
    group: 'Residential',
    title: 'Entire Residential Buildings',
    shortDescription: 'Multi-unit residential buildings managed under a unified owner framework.',
    description:
      'Centralised administration for multi-floor residential assets covering multi-tenant rent ledgers, common-area maintenance, and consolidated statements.',
    managementAvailable: 'Multi-unit rent tracking, common-area vendor coordination, consolidated reporting.',
    consultancyAvailable: 'Building acquisition or disposal coordination and occupancy positioning.',
    imageKey: 'residentialApartments',
    enquiryType: 'property-management',
  },
  {
    id: 'office-spaces',
    group: 'Commercial',
    title: 'Office Spaces',
    shortDescription: 'Corporate suites, warm-shell floors, and business offices across commercial hubs.',
    description:
      'Professional administration for commercial office units covering lease escalation tracking, air-conditioning upkeep, and utility oversight.',
    managementAvailable: 'Commercial tenancy coordination, HVAC & electrical upkeep, monthly ledgers.',
    consultancyAvailable: 'Location analysis, commercial floor-plate comparison, and lease or purchase coordination.',
    imageKey: 'commercialTower',
    enquiryType: 'consultancy',
  },
  {
    id: 'retail-properties',
    group: 'Commercial',
    title: 'Retail Properties',
    shortDescription: 'High-street storefronts, showrooms, and neighbourhood retail premises.',
    description:
      'Structured oversight of retail leases, frontage upkeep coordination, and transparent expense reconciliation between landlords and occupants.',
    managementAvailable: 'Lease expiry & escalation tracking, exterior checks, and repair coordination.',
    consultancyAvailable: 'Footfall corridor comparison, leasing assistance, and sale coordination.',
    imageKey: 'commercialTower',
    enquiryType: 'consultancy',
  },
  {
    id: 'commercial-complexes',
    group: 'Commercial',
    title: 'Commercial Complexes & Buildings',
    shortDescription: 'Multi-tenant commercial complexes, business premises, and standalone commercial buildings.',
    description:
      'Coordinated oversight of common-area maintenance, lift and equipment servicing coordination, vendor estimates, and multi-tenant documentation.',
    managementAvailable: 'Common-area oversight, equipment maintenance coordination, and consolidated reporting.',
    consultancyAvailable: 'Multi-unit commercial acquisition, leasing, and transaction coordination.',
    imageKey: 'hyderabadSkyline',
    enquiryType: 'property-management',
  },
  {
    id: 'warehouses',
    group: 'Industrial',
    title: 'Warehouses',
    shortDescription: 'Storage, distribution, and logistics facilities along key highway corridors.',
    description:
      'Periodic condition monitoring, occupancy coordination, utility tracking, and documented maintenance coordination for warehousing spaces.',
    managementAvailable: 'Condition inspections, roof/leakage checks, vendor coordination, and reporting.',
    consultancyAvailable: 'Logistics requirement shortlisting, site visits, and lease/sale coordination.',
    imageKey: 'industrialWarehouse',
    enquiryType: 'property-management',
  },
  {
    id: 'industrial-properties',
    group: 'Industrial',
    title: 'Industrial Properties & Manufacturing Premises',
    shortDescription: 'Industrial sheds, manufacturing premises, and industrial plots.',
    description:
      'Administrative oversight, documentation tracking, and owner-approved maintenance coordination. Specialist safety and statutory inspections require qualified professionals.',
    managementAvailable: 'Periodic inspections, documentation tracking, utility & vendor coordination.',
    consultancyAvailable: 'Industrial corridor comparison, site evaluation, and transaction support.',
    imageKey: 'industrialWarehouse',
    enquiryType: 'consultancy',
  },
  {
    id: 'land-and-plots',
    group: 'Land',
    title: 'Land and Plots',
    shortDescription: 'Residential plots, commercial plots, and non-agricultural land parcels.',
    description:
      'Periodic site visits with photographic updates for vacant plots, alongside requirement-based shortlisting and documentation collection coordination.',
    managementAvailable: 'Vacant land periodic visits, boundary condition observation, tax & EC coordination.',
    consultancyAvailable: 'Plot shortlisting, budget & size comparison, site visits, and documentation collection.',
    imageKey: 'landPlots',
    enquiryType: 'consultancy',
  },
];

export const CATEGORY_GROUPS = ['All', 'Residential', 'Commercial', 'Industrial', 'Land'] as const;
