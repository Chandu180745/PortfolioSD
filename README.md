# SD Consulting — Digital Portfolio Website

**Tagline:** `YOUR PROPERTY. OUR RESPONSIBILITY.`  
**Location:** Hyderabad, Telangana, India  
**Official Email:** `sdconsultingadvisory@gmail.com`

An editorial, responsive, multi-page digital portfolio for **SD Consulting** showcasing its **Property Management** (primary division) and **Real Estate Consultancy** (secondary division) capabilities, supervised management workflows, Hyderabad locality coverage, and enquiry journeys.

## Tech Stack

- **React 18** + **TypeScript** (Strict Mode)
- **Vite** with code-split lazy routes
- **Tailwind CSS v4** with centralized brand design tokens (`src/styles/tokens.css`)
- **GSAP + ScrollTrigger** & **Framer Motion** (with `prefers-reduced-motion` support)
- **React Hook Form + Zod** validation
- **React Router DOM** multi-page routing (`/` + 7 dedicated pages)
- **Lucide React** icons

## Website Pages

- `/` — Homepage (Cinematic Hero, Company Introduction, Business Divisions, Property Category Showcase, Why SD Consulting, Conversion Pathways)
- `/about` — About SD Consulting, Brand Promise, Differentiators, Supervised Management Philosophy, Maintenance & Financial Workflows, 8-Stage Property Lifecycle, Reporting Formats & Pre-Launch Disclosures
- `/property-management` — 15-module Interactive Service Explorer, NRI Property Management, Onboarding & Maintenance Workflows, Inspection & Owner Report Previews, Proposed Packages
- `/real-estate-consultancy` — Buying, Selling, Rental (Owner & Tenant), Asset Practices, Investment Guidance, Interactive Shortlisting Comparison, 6-Step Consultancy Process
- `/property-categories` — Complete Residential, Commercial, Industrial & Land interactive gallery
- `/locations` — Stylized Hyderabad Metropolitan Blueprint & 20 Localities Explorer
- `/contact` — 7 Visitor Journeys & Progressive Multi-Mode Enquiry Form Suite

## Centralised Configuration & Content

All business copy, services, packages, localities, and brand tokens are centralised and easy to update without redesigning components:

- `src/config/site.ts` — Main website URL (`MAIN_WEBSITE_URL`), navigation, contact email, analytics & enquiry endpoint config
- `src/data/brand.ts` — Positioning, principles, differentiators, disclosures
- `src/data/propertyManagement.ts` — All 15 property management modules, NRI services, packages, and illustrative report data
- `src/data/realEstateConsultancy.ts` — Buying, selling, rental, sector practices, investment guidance, and process steps
- `src/data/propertyCategories.ts` — All 11 property categories
- `src/data/locations.ts` — 20 Hyderabad localities & corridor metadata
- `src/data/approach.ts` — Workflows, lifecycle stages, and 7 visitor journeys
- `src/components/brand/BrandLogo.tsx` — Centralised temporary `SD` monogram & wordmark component

## Environment Variables

Copy `.env.example` to `.env` before configuring external integrations:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `VITE_MAIN_WEBSITE_URL` | Official SD Consulting main website URL used for **Manage Your Property** CTAs (defaults to `REPLACE_WITH_OFFICIAL_MAIN_WEBSITE_URL`, which safely routes visitors to the property management enquiry flow until set). |
| `VITE_ENQUIRY_ENDPOINT` | Optional JSON POST endpoint for enquiry form submissions. When empty, the form validates input honestly and generates a formatted email brief + `mailto:sdconsultingadvisory@gmail.com` action without pretending server submission. |
| `VITE_ANALYTICS_ID` | Optional analytics ID for privacy-conscious CTA & enquiry event tracking (`src/lib/analytics.ts`). |

## Local Development & Build

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Deployment

This project is standalone and ready to deploy from GitHub to Vercel, Netlify, Cloudflare Pages, or any static host supporting SPA fallback (`vercel.json` and `public/_redirects` included).
