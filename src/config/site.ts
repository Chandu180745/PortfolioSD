export const MAIN_WEBSITE_URL =
  import.meta.env.VITE_MAIN_WEBSITE_URL || 'REPLACE_WITH_OFFICIAL_MAIN_WEBSITE_URL';

export const SITE_CONFIG = {
  companyName: 'SD Consulting',
  shortMark: 'SD',
  siteUrl: 'https://sdconsulting.in',
  tagline: 'YOUR PROPERTY. OUR RESPONSIBILITY.',
  email: 'sdconsultingadvisory@gmail.com',
  location: 'Hyderabad, Telangana, India',
  businessStructure: 'Sole proprietorship',
  businessStage: 'Active Practice',
  mainWebsiteUrl: MAIN_WEBSITE_URL,
  enquiryEndpoint:
    import.meta.env.VITE_ENQUIRY_ENDPOINT ||
    'https://formsubmit.co/ajax/sdconsultingadvisory@gmail.com',
  analyticsId: import.meta.env.VITE_ANALYTICS_ID || '',
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About & Approach', to: '/about' },
    { label: 'Property Management', to: '/property-management' },
    { label: 'Real Estate Consultancy', to: '/real-estate-consultancy' },
    { label: 'Hyderabad', to: '/locations' },
    { label: 'Contact', to: '/contact' },
  ],
  headerLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Property Management', to: '/property-management' },
    { label: 'Real Estate Consultancy', to: '/real-estate-consultancy' },
    { label: 'Contact', to: '/contact' },
  ],
} as const;

export function isMainWebsiteConfigured(): boolean {
  return (
    Boolean(SITE_CONFIG.mainWebsiteUrl) &&
    SITE_CONFIG.mainWebsiteUrl !== 'REPLACE_WITH_OFFICIAL_MAIN_WEBSITE_URL' &&
    /^https?:\/\//i.test(SITE_CONFIG.mainWebsiteUrl)
  );
}
