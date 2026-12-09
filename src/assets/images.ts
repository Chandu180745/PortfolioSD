import type { ArchitecturalImageKey } from '@/types';
import heroVilla from './images/hero-villa.jpg';
import residentialApartments from './images/residential-apartments.jpg';
import commercialTower from './images/commercial-tower.jpg';
import interiorLiving from './images/interior-living.jpg';
import industrialWarehouse from './images/industrial-warehouse.jpg';
import landPlots from './images/land-plots.jpg';
import hyderabadSkyline from './images/hyderabad-skyline.jpg';

import divisionPm from './images/division-pm.jpg';
import divisionConsultancy from './images/division-consultancy.jpg';
import divisionEnhancement from './images/division-enhancement.jpg';
import aboutStewardship from './images/about-stewardship.jpg';
import aboutInset from './images/about-inset.jpg';

import pmApartments from './images/pm-apartments.jpg';
import pmVillas from './images/pm-villas.jpg';
import pmCommercial from './images/pm-commercial.jpg';
import pmAssetEnhancement from './images/pm-asset-enhancement.jpg';

import consultHero1 from './images/consult-hero-1.jpg';
import consultHero2 from './images/consult-hero-2.jpg';
import consultBuying from './images/consult-buying.jpg';
import consultSelling from './images/consult-selling.jpg';
import consultLeaseOwner from './images/consult-lease-owner.jpg';
import consultLeaseTenant from './images/consult-lease-tenant.jpg';

import sectorRes from './images/sector-res.jpg';
import sectorComm from './images/sector-comm.jpg';

import mod01Onboarding from './images/mod-01-onboarding.jpg';
import mod02TenantSourcing from './images/mod-02-tenant-sourcing.jpg';
import mod03LeaseAdmin from './images/mod-03-lease-admin.jpg';
import mod04Financial from './images/mod-04-financial.jpg';
import mod05Inspections from './images/mod-05-inspections.jpg';
import mod06Repairs from './images/mod-06-repairs.jpg';
import mod07Vendor from './images/mod-07-vendor.jpg';
import mod08TenantSupport from './images/mod-08-tenant-support.jpg';
import mod09Utilities from './images/mod-09-utilities.jpg';
import mod10Vacant from './images/mod-10-vacant.jpg';
import mod11Documentation from './images/mod-11-documentation.jpg';
import mod12Reporting from './images/mod-12-reporting.jpg';
import mod13CommercialMgmt from './images/mod-13-commercial-mgmt.jpg';
import mod14IndustrialMgmt from './images/mod-14-industrial-mgmt.jpg';
import mod15Handover from './images/mod-15-handover.jpg';

export interface ArchitecturalImageAsset {
  src: string;
  alt: string;
  caption: string;
}

export const ARCHITECTURAL_IMAGES: Record<ArchitecturalImageKey, ArchitecturalImageAsset> = {
  heroVilla: {
    src: heroVilla,
    alt: 'Contemporary private residence managed with structured owner oversight',
    caption: 'Residential Stewardship & Villa Care',
  },
  residentialApartments: {
    src: residentialApartments,
    alt: 'Upscale modern apartment complex with landscaped grounds',
    caption: 'Residential Apartment Portfolio',
  },
  commercialTower: {
    src: commercialTower,
    alt: 'Modern glass-and-stone commercial workspace building',
    caption: 'Commercial & Office Representation',
  },
  interiorLiving: {
    src: interiorLiving,
    alt: 'Well-maintained serene living room inspected under owner protocol',
    caption: 'Ready-to-Occupy Asset Standards',
  },
  industrialWarehouse: {
    src: industrialWarehouse,
    alt: 'Modern industrial facility and warehouse perimeter management',
    caption: 'Industrial & Warehouse Supervision',
  },
  landPlots: {
    src: landPlots,
    alt: 'Marked open plot and land parcel under periodic verification',
    caption: 'Land & Open Plot Protection',
  },
  hyderabadSkyline: {
    src: hyderabadSkyline,
    alt: 'Hyderabad architectural skyline across primary residential and commercial hubs',
    caption: 'Hyderabad Real Estate Coverage',
  },
  divisionPm: {
    src: divisionPm,
    alt: 'Gated residential stone courtyard managed under property stewardship',
    caption: 'Property Management Division',
  },
  divisionConsultancy: {
    src: divisionConsultancy,
    alt: 'Private real estate consultancy lounge in honed travertine and oak',
    caption: 'Real Estate Consultancy Division',
  },
  divisionEnhancement: {
    src: divisionEnhancement,
    alt: 'Upgraded contemporary kitchen interior tailored for asset yield growth',
    caption: 'Asset Enhancement Division',
  },
  aboutStewardship: {
    src: aboutStewardship,
    alt: 'Structured residential courtyard complex managed under fiduciary accountability',
    caption: 'Structured Property Stewardship',
  },
  aboutInset: {
    src: aboutInset,
    alt: 'Minimalist architectural interior staircase inspected under transparent oversight',
    caption: 'Owner-First Accountability',
  },
  pmApartments: {
    src: pmApartments,
    alt: 'Contemporary apartment building balconies overseen for residential leasing',
    caption: 'Apartments & Gated Living',
  },
  pmVillas: {
    src: pmVillas,
    alt: 'Modern independent residential villa supervised under periodic inspection',
    caption: 'Independent Villa Management',
  },
  pmCommercial: {
    src: pmCommercial,
    alt: 'Modern glass commercial building coordinated under commercial management',
    caption: 'Commercial Space Operations',
  },
  pmAssetEnhancement: {
    src: pmAssetEnhancement,
    alt: 'Upgraded marble island kitchen and dining suite designed to improve valuation',
    caption: 'Asset Improvement & Valuation',
  },
  consultHero1: {
    src: consultHero1,
    alt: 'Contemporary residential duplex facade evaluated for buying and leasing',
    caption: 'Curated Residential Advisory',
  },
  consultHero2: {
    src: consultHero2,
    alt: 'Double-height corporate glass atrium representing commercial consultancy',
    caption: 'Commercial & Investment Advisory',
  },
  consultBuying: {
    src: consultBuying,
    alt: 'Bright honed-marble residence foyer prepared for buyer walkthrough',
    caption: 'Buying Consultancy',
  },
  consultSelling: {
    src: consultSelling,
    alt: 'Sunlit minimalist living space staged for owner-side divestment',
    caption: 'Selling Consultancy',
  },
  consultLeaseOwner: {
    src: consultLeaseOwner,
    alt: 'Elevated residential terrace positioned for qualified long-term tenancy',
    caption: 'Rental Consultancy — Owners',
  },
  consultLeaseTenant: {
    src: consultLeaseTenant,
    alt: 'Modern executive workspace inspected for commercial and corporate leasing',
    caption: 'Rental Consultancy — Tenants',
  },
  sectorRes: {
    src: sectorRes,
    alt: 'Modern multi-storey apartment architecture in residential sector',
    caption: 'Residential Properties',
  },
  sectorComm: {
    src: sectorComm,
    alt: 'Contemporary travertine commercial corner building at dusk',
    caption: 'Commercial & Retail Units',
  },
  mod01Onboarding: {
    src: mod01Onboarding,
    alt: 'Architectural floor plan and key handover set prepared during property onboarding',
    caption: 'Onboarding & Initial Assessment',
  },
  mod02TenantSourcing: {
    src: mod02TenantSourcing,
    alt: 'Sunlit luxury apartment terrace prepared for qualified tenant viewings',
    caption: 'Tenant Sourcing & Screening',
  },
  mod03LeaseAdmin: {
    src: mod03LeaseAdmin,
    alt: 'Minimalist wooden reception desk for lease documentation and renewal coordination',
    caption: 'Rental & Lease Administration',
  },
  mod04Financial: {
    src: mod04Financial,
    alt: 'Organized wooden desk workspace for transparent rent reconciliation and financial tracking',
    caption: 'Financial & Rent Coordination',
  },
  mod05Inspections: {
    src: mod05Inspections,
    alt: 'Minimalist sunlit gallery corridor inspected for documented condition reports',
    caption: 'Scheduled Property Inspections',
  },
  mod06Repairs: {
    src: mod06Repairs,
    alt: 'Contemporary bathroom finishes overseen under preventive maintenance protocols',
    caption: 'Repairs & Preventive Maintenance',
  },
  mod07Vendor: {
    src: mod07Vendor,
    alt: 'Landscaped exterior stone courtyard maintained through supervised vendors',
    caption: 'Vendor & Service Coordination',
  },
  mod08TenantSupport: {
    src: mod08TenantSupport,
    alt: 'Warm minimalist apartment lobby lounge representing single-point tenant support',
    caption: 'Tenant Coordination & Support',
  },
  mod09Utilities: {
    src: mod09Utilities,
    alt: 'Rooftop building infrastructure and landscaped deck monitored for utility continuity',
    caption: 'Utilities & Bills Administration',
  },
  mod10Vacant: {
    src: mod10Vacant,
    alt: 'Spotless unoccupied luxury residence maintained under vacant custody checks',
    caption: 'Vacant Property Supervision',
  },
  mod11Documentation: {
    src: mod11Documentation,
    alt: 'Frameless glass conference alcove for documented lease and compliance files',
    caption: 'Documentation & Records',
  },
  mod12Reporting: {
    src: mod12Reporting,
    alt: 'Contemporary multi-balcony apartment facade overseen with regular owner reporting',
    caption: 'Owner Communication & Reporting',
  },
  mod13CommercialMgmt: {
    src: mod13CommercialMgmt,
    alt: 'Architectural glass corporate atrium coordinated for commercial occupancy',
    caption: 'Commercial Property Management',
  },
  mod14IndustrialMgmt: {
    src: mod14IndustrialMgmt,
    alt: 'Industrial logistics warehouse building supervised for structural upkeep',
    caption: 'Industrial & Warehouse Supervision',
  },
  mod15Handover: {
    src: mod15Handover,
    alt: 'Illuminated timber and stone residence threshold prepared for exit handover',
    caption: 'Handover & Exit Management',
  },
};
