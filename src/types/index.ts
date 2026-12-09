export type ThemeEnvironment = 'dark' | 'light';

export interface CtaLink {
  label: string;
  to: string;
  external?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export interface ServiceCategoryItem {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  services: string[];
  workflow?: {
    title: string;
    steps: string[];
  };
  importantNotes?: string[];
  highlights?: string[];
  relatedCategories: string[];
  imageKey: ArchitecturalImageKey;
  ctaLabel: string;
  ctaTo: string;
}

export interface PropertyManagementPackage {
  id: string;
  code: string;
  name: string;
  tagline: string;
  targetOwner: string;
  featured?: boolean;
  inclusions: string[];
  scopeNote: string;
  ctaLabel: string;
}

export interface PropertyCategoryItem {
  id: string;
  group: 'Residential' | 'Commercial' | 'Industrial' | 'Land';
  title: string;
  shortDescription: string;
  description: string;
  managementAvailable: string;
  consultancyAvailable: string;
  imageKey: ArchitecturalImageKey;
  enquiryType: 'property-management' | 'consultancy';
}

export interface HyderabadLocality {
  id: string;
  name: string;
  corridor: 'West Corridor' | 'Central Core' | 'North Corridor' | 'East Corridor' | 'South Corridor';
  character: string;
  x: number; // Percentage on stylized Hyderabad architectural map (0-100)
  y: number; // Percentage on stylized Hyderabad architectural map (0-100)
}

export interface VisitorJourney {
  id: string;
  audience: string;
  prompt: string;
  description: string;
  destinations: { label: string; to: string }[];
  enquiryPreset: EnquiryTab;
}

export type EnquiryTab =
  | 'general'
  | 'property-management'
  | 'consultancy'
  | 'asset-enhancement';

export type ArchitecturalImageKey =
  | 'heroVilla'
  | 'residentialApartments'
  | 'commercialTower'
  | 'interiorLiving'
  | 'industrialWarehouse'
  | 'landPlots'
  | 'hyderabadSkyline'
  | 'divisionPm'
  | 'divisionConsultancy'
  | 'divisionEnhancement'
  | 'aboutStewardship'
  | 'aboutInset'
  | 'pmApartments'
  | 'pmVillas'
  | 'pmCommercial'
  | 'pmAssetEnhancement'
  | 'consultHero1'
  | 'consultHero2'
  | 'consultBuying'
  | 'consultSelling'
  | 'consultLeaseOwner'
  | 'consultLeaseTenant'
  | 'sectorRes'
  | 'sectorComm'
  | 'mod01Onboarding'
  | 'mod02TenantSourcing'
  | 'mod03LeaseAdmin'
  | 'mod04Financial'
  | 'mod05Inspections'
  | 'mod06Repairs'
  | 'mod07Vendor'
  | 'mod08TenantSupport'
  | 'mod09Utilities'
  | 'mod10Vacant'
  | 'mod11Documentation'
  | 'mod12Reporting'
  | 'mod13CommercialMgmt'
  | 'mod14IndustrialMgmt'
  | 'mod15Handover';

export interface IllustrativeComparisonProperty {
  id: string;
  label: string;
  category: string;
  locality: string;
  configuration: string;
  builtUpArea: string;
  indicativeBudgetBand: string;
  highlights: string[];
  evaluationNotes: string;
}
