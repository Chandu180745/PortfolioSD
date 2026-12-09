import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { SITE_CONFIG } from '../src/config/site';
import { BRAND_DATA } from '../src/data/brand';
import { APPROACH_DATA, VISITOR_JOURNEYS } from '../src/data/approach';
import { PROPERTY_CATEGORIES_DATA } from '../src/data/propertyCategories';
import {
  ASSET_ENHANCEMENT_OFFERING,
  ILLUSTRATIVE_INSPECTION_REPORT,
  ILLUSTRATIVE_OWNER_REPORT,
  MAINTENANCE_WORKFLOW,
  NRI_PROPERTY_MANAGEMENT,
  ONBOARDING_JOURNEY,
  PROPERTY_MANAGEMENT_HERO,
  PROPERTY_MANAGEMENT_PACKAGES,
  PROPERTY_MANAGEMENT_SERVICES,
  RENTAL_WORKFLOW,
} from '../src/data/propertyManagement';
import {
  CONSULTANCY_ASSET_PRACTICES,
  CONSULTANCY_CORE_DIVISIONS,
  CONSULTANCY_EXECUTION_PILLARS,
  CONSULTANCY_HERO,
  CONSULTANCY_PROCESS_STEPS,
  ILLUSTRATIVE_COMPARISON_PROPERTIES,
  INVESTMENT_GUIDANCE,
} from '../src/data/realEstateConsultancy';
import { HYDERABAD_LOCATIONS_DATA } from '../src/data/locations';

const esc = (s: unknown): string =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const imgB64 = (relPath: string, mime = 'image/jpeg'): string =>
  `data:${mime};base64,${fs.readFileSync(path.resolve(relPath)).toString('base64')}`;

const logoLightSrc = imgB64('src/assets/sd-logo-light.png', 'image/png');
const pmImgSrc = imgB64('src/assets/images/division-pm.jpg');
const consultImgSrc = imgB64('src/assets/images/division-consultancy.jpg');
const enhanceImgSrc = imgB64('src/assets/images/pm-asset-enhancement.jpg');
const buyingImgSrc = imgB64('src/assets/images/consult-buying.jpg');
const skylineImgSrc = imgB64('src/assets/images/hyderabad-skyline.jpg');

const ABOUT_LENSES = [
  {
    label: 'Identity',
    title: 'Sole Proprietorship · Hyderabad',
    body: BRAND_DATA.about.positioningSummary,
  },
  {
    label: 'Primary Practice',
    title: 'Hassle-Free End-to-End Property Management',
    body: 'Register once and sign the management agreement—SD Consulting handles tenant onboarding, rent collection, security deposits, inspections, upkeep, and monthly settlements.',
  },
  {
    label: 'Advisory Scope',
    title: 'Real Estate Consultancy',
    body: 'Requirement-based property shortlisting, site visits, buying/selling coordination, rental advisory, and transparent evaluation across Hyderabad.',
  },
];

const HANDOVER_PROMISE = [
  {
    step: '01 / REGISTER & SIGN AGREEMENT',
    title: 'Simple Registration',
    detail:
      'Register your property once near SD Consulting and sign a clear start-to-end management agreement.',
  },
  {
    step: '02 / EFFORTLESS HANDOVER',
    title: 'Stay Tension-Free',
    detail:
      'Hand over keys and documents effortlessly—no tenant follow-ups, repair worries, or daily headaches.',
  },
  {
    step: '03 / SECURITY & TRUST',
    title: 'SD Consulting Handles All',
    detail:
      'We maintain rents, handle security deposits, supervise upkeep, and remit clean monthly settlements with full trust.',
  },
];

const CONTACT_DESK_OPTIONS = [
  {
    title: 'General Enquiry',
    subtitle: 'Open consultation & NRI time-zone scheduling',
  },
  {
    title: 'Property Management',
    subtitle: 'Agreement onboarding, rent & deposit handling, upkeep & oversight',
  },
  {
    title: 'Real Estate Consultancy',
    subtitle: 'Buying, selling, leasing & multi-factor property evaluation',
  },
  {
    title: 'Asset Enhancement',
    subtitle: 'Property improvement, valuation uplift & recurring cash-flow growth',
  },
];

const PM_FAQS = [
  {
    q: 'How does SD Consulting handle maintenance and repairs?',
    a: 'Once registered under our management agreement, SD Consulting handles all routine, preventive, and urgent repairs end-to-end—auditing fair estimates, manually assigning vetted technicians, supervising work, and sharing before-and-after photo proof with invoices so you stay tension-free.',
  },
  {
    q: 'How are rent collection and tenant security deposits handled?',
    a: 'Everything starts by registering your property with SD Consulting and signing the management agreement. From start to end, SD Consulting handles everything hassle-free—collecting and maintaining monthly rents, holding and administering security deposits, managing upkeep, and settling net proceeds to you every month with full security and trust.',
  },
  {
    q: 'What does an owner need to do to get started?',
    a: 'You simply register your property with SD Consulting and sign the management agreement. After an effortless handover, SD Consulting manages the entire property—tenants, rents, deposits, inspections, maintenance, and reporting—so you enjoy complete peace of mind.',
  },
  {
    q: 'Which properties are managed?',
    a: 'Apartments, villas, independent houses, offices, retail spaces, warehouses, industrial premises, and open plots across Hyderabad.',
  },
];

const CONSULTANCY_FAQS = [
  {
    q: 'What does SD Consulting cover under Real Estate Consultancy?',
    a: 'Advisory covers requirement-led buying support, owner-side selling coordination, rental consultancy, and accompanied site evaluations.',
  },
  {
    q: 'Which property categories are covered?',
    a: 'Apartments, villas, independent houses, offices, retail units, warehouses, industrial premises, and open plots.',
  },
  {
    q: 'Can overseas NRI buyers or sellers coordinate remotely?',
    a: 'Yes, through curated shortlists, video walkthroughs, and cross-time-zone coordination.',
  },
  {
    q: 'How is Consultancy different from legal or financial advice?',
    a: 'SD Consulting provides practical evaluation and transaction coordination without substituting independent legal or tax counsel.',
  },
];

const publicWebsiteUrl =
  SITE_CONFIG.mainWebsiteUrl && !SITE_CONFIG.mainWebsiteUrl.startsWith('REPLACE_')
    ? SITE_CONFIG.mainWebsiteUrl
    : 'https://sdconsulting.in';

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>SD Consulting — Complete Company Dossier & Operational Reference</title>
<style>
  @page {
    size: A4 portrait;
    margin: 15mm 13mm 15mm 13mm;
    @top-left {
      content: "SD CONSULTING · HYDERABAD";
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 7pt;
      letter-spacing: 0.14em;
      color: #265E50;
      border-bottom: 0.5pt solid rgba(23, 63, 53, 0.25);
      padding-bottom: 3pt;
      margin-bottom: 4pt;
    }
    @top-right {
      content: "COMPLETE COMPANY DOSSIER";
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 7pt;
      letter-spacing: 0.14em;
      color: #A77B4F;
      border-bottom: 0.5pt solid rgba(23, 63, 53, 0.25);
      padding-bottom: 3pt;
      margin-bottom: 4pt;
    }
    @bottom-left {
      content: "YOUR PROPERTY. OUR RESPONSIBILITY. · sdconsulting.in";
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 6.8pt;
      letter-spacing: 0.08em;
      color: #265E50;
      border-top: 0.5pt solid rgba(23, 63, 53, 0.2);
      padding-top: 3pt;
    }
    @bottom-right {
      content: "Page " counter(page) " of " counter(pages);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 7pt;
      font-weight: 600;
      color: #0E2821;
      border-top: 0.5pt solid rgba(23, 63, 53, 0.2);
      padding-top: 3pt;
    }
  }
  @page :first {
    margin: 0;
    @top-left { content: none; }
    @top-right { content: none; }
    @bottom-left { content: none; }
    @bottom-right { content: none; }
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #0E2821;
    background: #FFFFFF;
    font-size: 8.3pt;
    line-height: 1.38;
  }
  h1, h2, h3, h4, .serif {
    font-family: Georgia, "Times New Roman", serif;
    margin: 0;
    font-weight: 500;
  }
  .mono {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }

  /* Cover Page */
  .cover {
    width: 210mm;
    height: 297mm;
    background: radial-gradient(circle at 86% 18%, rgba(38, 94, 80, 0.35) 0%, transparent 45%), #081612;
    color: #FFFFFF;
    padding: 18mm 16mm 15mm 16mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
    position: relative;
  }
  .cover-frame {
    position: absolute;
    inset: 7mm;
    border: 0.75pt solid rgba(167, 123, 79, 0.45);
    pointer-events: none;
  }
  .cover-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #265E50;
    padding-bottom: 12px;
    position: relative;
  }
  .brand-mark {
    display: flex;
    align-items: center;
    gap: 11px;
  }
  .brand-mark img {
    width: 38px;
    height: 38px;
    object-fit: contain;
  }
  .cover-badge {
    font-size: 7.5pt;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #E8CFA9;
    border: 1px solid #A77B4F;
    background: rgba(167, 123, 79, 0.12);
    padding: 5px 10px;
  }
  .cover-hero {
    margin: 14px 0 12px 0;
  }
  .cover-eyebrow {
    font-size: 8pt;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #E8CFA9;
    margin-bottom: 8px;
  }
  .cover-title {
    font-size: 32pt;
    line-height: 1.03;
    letter-spacing: -0.02em;
    color: #FFFFFF;
    margin-bottom: 10px;
  }
  .cover-lead {
    font-size: 10pt;
    line-height: 1.5;
    color: #D8E7E0;
    max-width: 94%;
  }
  .cover-promise-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    margin: 12px 0;
  }
  .cover-promise-box {
    border: 1px solid #265E50;
    background: rgba(14, 40, 33, 0.85);
    padding: 8px 10px;
  }
  .cover-images {
    display: grid;
    grid-template-columns: 1.35fr 1fr;
    gap: 10px;
    margin: 12px 0;
  }
  .cover-img-frame {
    border: 1px solid #265E50;
    background: #0E2821;
    padding: 4px;
  }
  .cover-img-frame img {
    width: 100%;
    height: 52mm;
    object-fit: cover;
    display: block;
  }
  .cover-divisions {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 9px;
    margin-top: 8px;
  }
  .cover-div-box {
    border: 1px solid #265E50;
    border-top: 2px solid #A77B4F;
    background: #0E2821;
    padding: 9px 10px;
  }
  .cover-div-box .code {
    font-size: 7pt;
    letter-spacing: 0.14em;
    color: #E8CFA9;
    text-transform: uppercase;
  }
  .cover-div-box .title {
    font-family: Georgia, serif;
    font-size: 10.5pt;
    margin-top: 3px;
    color: #FFFFFF;
  }
  .cover-footer {
    border-top: 1px solid #265E50;
    padding-top: 9px;
    display: flex;
    justify-content: space-between;
    font-size: 7.8pt;
    color: #C2D6CD;
  }

  /* Section & Flow Typography */
  .section {
    margin-bottom: 7px;
  }
  .sec-header {
    border-left: 3.5px solid #A77B4F;
    border-bottom: 1px solid #173F35;
    background: #F4F8F6;
    padding: 5px 8px;
    margin-bottom: 6px;
    break-inside: avoid;
    break-after: avoid;
  }
  .sec-kicker {
    font-size: 7pt;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #A77B4F;
    font-weight: 600;
    margin-bottom: 2px;
  }
  .sec-title {
    font-size: 15.5pt;
    color: #0E2821;
    line-height: 1.12;
  }
  .sec-sub {
    font-size: 8.3pt;
    color: #173F35;
    margin-top: 3px;
  }

  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    align-items: stretch;
  }
  .grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    align-items: stretch;
  }
  .grid-4 {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 7px;
    align-items: stretch;
  }

  .card {
    border: 1px solid #173F35;
    background: #FFFFFF;
    padding: 7px 9px;
    break-inside: avoid;
  }
  .card-flow {
    border: 1px solid #173F35;
    background: #FFFFFF;
    padding: 7px 9px;
  }
  .card-tint {
    border: 1px solid #173F35;
    background: #F4F8F6;
    padding: 8px 10px;
    break-inside: avoid;
  }
  .card-ivory {
    border: 1px solid #173F35;
    border-top: 2.5px solid #A77B4F;
    background: #F4F0E6;
    padding: 8px 10px;
    break-inside: avoid;
  }
  .card-dark {
    border: 1px solid #265E50;
    background: #0E2821;
    color: #FFFFFF;
    padding: 9px 11px;
    break-inside: avoid;
  }
  .card-dark p, .card-dark li {
    color: #D8E7E0;
  }
  .card-title {
    font-family: Georgia, serif;
    font-size: 10.2pt;
    font-weight: 600;
    color: #0E2821;
    margin-bottom: 3px;
  }
  .card-dark .card-title {
    color: #FFFFFF;
  }
  .small-label {
    font-size: 7pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #173F35;
    font-weight: 600;
  }
  .card-dark .small-label {
    color: #E8CFA9;
  }
  .bronze-label {
    font-size: 7pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #A77B4F;
    font-weight: 600;
  }

  ul.clean {
    margin: 3px 0 0 0;
    padding-left: 13px;
  }
  ul.clean li {
    margin-bottom: 1.5px;
    font-size: 7.9pt;
    line-height: 1.35;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 3.5px;
    font-size: 7.6pt;
  }
  th, td {
    border: 1px solid rgba(23, 63, 53, 0.3);
    padding: 3.2px 5.5px;
    text-align: left;
    vertical-align: top;
  }
  th {
    background: #0E2821;
    color: #FFFFFF;
    font-size: 7pt;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    font-weight: 600;
  }
  tr {
    break-inside: avoid;
  }
  .note-box {
    border-left: 3px solid #A77B4F;
    background: #F4F8F6;
    padding: 6px 9px;
    font-size: 7.8pt;
    color: #173F35;
    margin-top: 6px;
    break-inside: avoid;
  }
  .pill-list {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: 4px;
  }
  .pill {
    border: 1px solid rgba(23, 63, 53, 0.45);
    background: #FFFFFF;
    padding: 2px 6px;
    font-size: 7.3pt;
    color: #0E2821;
  }
  .metric-strip {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 4px;
    margin: 6px 0;
  }
  .metric-cell {
    border: 1px solid rgba(23, 63, 53, 0.3);
    background: #F4F8F6;
    padding: 4px 6px;
  }
  .metric-cell.accent {
    background: #0E2821;
    color: #FFFFFF;
    border-color: #0E2821;
  }
  .img-banner {
    border: 1px solid #173F35;
    background: #0E2821;
    padding: 3px;
  }
  .img-banner img {
    width: 100%;
    height: 36mm;
    object-fit: cover;
    display: block;
  }
  .grid-2-no-break {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    align-items: stretch;
  }
  .pillars-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 7px;
    align-items: stretch;
  }
  .pillar-top {
    grid-column: span 2;
  }
  .pillar-bottom {
    grid-column: span 3;
  }
  .modules-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 7px;
  }
  .module-card {
    border: 1px solid #173F35;
    border-top: 2px solid #173F35;
    background: #FFFFFF;
    padding: 6px 8px;
    break-inside: avoid;
  }
  .module-card ul.clean {
    columns: 2;
    column-gap: 10px;
  }
</style>
</head>
<body>

<!-- ==================== COVER PAGE ==================== -->
<section class="cover">
  <div class="cover-frame"></div>
  <div>
    <div class="cover-top">
      <div class="brand-mark">
        <img src="${logoLightSrc}" alt="SD Consulting Logo" />
        <div>
          <div style="font-family: Georgia, serif; font-size: 13pt; letter-spacing: 0.12em;">${esc(SITE_CONFIG.companyName.toUpperCase())}</div>
          <div class="mono" style="font-size: 7.2pt; color: #C2D6CD; letter-spacing: 0.14em;">${esc(SITE_CONFIG.location.toUpperCase())} · ${esc(SITE_CONFIG.businessStructure.toUpperCase())}</div>
        </div>
      </div>
      <div class="mono cover-badge">Complete Company Dossier</div>
    </div>

    <div class="cover-hero">
      <div class="mono cover-eyebrow">${esc(BRAND_DATA.heroSubheading)}</div>
      <h1 class="cover-title">${esc(BRAND_DATA.headline)}</h1>
      <p class="cover-lead">${esc(BRAND_DATA.heroSupportingText)} Register your property once and sign the management agreement—SD Consulting handles rents, security deposits, tenants, inspections, upkeep, and reporting end-to-end with complete security and trust.</p>
    </div>

    <div class="cover-promise-strip">
      ${HANDOVER_PROMISE.map(
        (h) => `
        <div class="cover-promise-box">
          <div class="mono" style="font-size: 6.8pt; letter-spacing: 0.14em; color: #E8CFA9;">${esc(h.step)}</div>
          <div style="font-family: Georgia, serif; font-size: 10pt; color: #FFFFFF; margin-top: 2px;">${esc(h.title)}</div>
          <p style="font-size: 7.5pt; color: #D8E7E0; margin: 3px 0 0 0; line-height: 1.35;">${esc(h.detail)}</p>
        </div>`
      ).join('')}
    </div>

    <div class="cover-images">
      <div class="cover-img-frame">
        <img src="${pmImgSrc}" alt="Property Management" />
      </div>
      <div class="cover-img-frame">
        <img src="${consultImgSrc}" alt="Real Estate Consultancy" />
      </div>
    </div>

    <div class="cover-divisions">
      ${BRAND_DATA.divisions
        .map(
          (d) => `
        <div class="cover-div-box">
          <div class="mono code">${esc(d.label)}</div>
          <div class="title">${esc(d.title)}</div>
          <p style="font-size: 7.6pt; color: #D8E7E0; margin: 3px 0 0 0; line-height: 1.35;">${esc(d.description)}</p>
        </div>`
        )
        .join('')}
    </div>
  </div>

  <div class="cover-footer mono">
    <span>${esc(SITE_CONFIG.email)}</span>
    <span>${esc(publicWebsiteUrl)}</span>
    <span>Hyderabad, Telangana, India</span>
  </div>
</section>

<!-- ==================== PART 1: COMPANY OVERVIEW, ABOUT & PRINCIPLES ==================== -->
<section class="section">
  <div class="sec-header">
    <div class="mono sec-kicker">Part I · Practice Identity, Ownership Promise &amp; Differentiators</div>
    <h2 class="sec-title">${esc(BRAND_DATA.about.headline)} — ${esc(BRAND_DATA.intro.headline)}</h2>
    <p class="sec-sub">${esc(BRAND_DATA.about.positioningSummary)}</p>
  </div>

  <div class="grid-2" style="margin-bottom: 8px;">
    <div class="card-dark">
      <div class="mono small-label">Our Core Promise — Register Once, Stay Tension-Free</div>
      <h3 class="card-title" style="font-size: 12pt; margin-top: 2px;">${esc(BRAND_DATA.intro.headline)}</h3>
      <p style="font-size: 8.1pt; margin: 4px 0 0 0;">${esc(BRAND_DATA.about.promise)}</p>
      <p style="font-size: 7.8pt; margin: 5px 0 0 0; color: #C2D6CD;">${esc(BRAND_DATA.intro.paragraphs.join(' '))}</p>
    </div>
    <div class="card-tint">
      <div class="mono small-label">Three Lenses &amp; Foundational Practice Pillars</div>
      ${ABOUT_LENSES.map(
        (l) => `
        <div style="margin-top: 4px; padding-bottom: 4px; border-bottom: 1px solid rgba(23,63,53,0.14);">
          <strong style="font-size: 8.2pt; color:#0E2821;">${esc(l.label)} (${esc(l.title)}):</strong>
          <span style="font-size: 7.8pt; color: #173F35;">${esc(l.body)}</span>
        </div>`
      ).join('')}
      ${BRAND_DATA.intro.principles
        .map(
          (p) => `
        <div style="margin-top: 4px;">
          <strong style="font-size: 8.1pt; color:#0E2821;">${esc(p.number)} · ${esc(p.title)}:</strong>
          <span style="font-size: 7.7pt; color: #173F35;">${esc(p.description)}</span>
        </div>`
        )
        .join('')}
    </div>
  </div>

  <div class="grid-4" style="margin-bottom: 8px;">
    ${BRAND_DATA.differentiators
      .map(
        (d) => `
      <div class="card">
        <div class="mono bronze-label">${esc(d.code)}</div>
        <div class="card-title" style="font-size: 9pt; margin-top: 2px;">${esc(d.title)}</div>
        <p style="font-size: 7.6pt; color: #173F35; margin: 2px 0 0 0;">${esc(d.description)}</p>
      </div>`
      )
      .join('')}
  </div>

  <div class="grid-2" style="margin-bottom: 8px;">
    <div class="card-ivory">
      <div class="mono small-label">Nine Practice Highlights &amp; Eight Core Commitments</div>
      <div class="pill-list">
        ${BRAND_DATA.whyHighlights.map((w) => `<span class="pill">✓ ${esc(w)}</span>`).join('')}
      </div>
      <div class="mono small-label" style="margin-top: 6px;">Operational Commitments</div>
      <div class="pill-list">
        ${BRAND_DATA.about.pillars.map((p) => `<span class="pill">${esc(p)}</span>`).join('')}
      </div>
    </div>

    <div class="card">
      <div class="mono small-label">Clear Expectations From Day One</div>
      <ul class="clean" style="margin-top: 4px;">
        ${BRAND_DATA.about.disclosures.map((d) => `<li>${esc(d)}</li>`).join('')}
      </ul>
    </div>
  </div>
</section>

<!-- ==================== PART 2: HASSLE-FREE OPERATING PHILOSOPHY & WORKFLOWS ==================== -->
<section class="section">
  <div class="sec-header">
    <div class="mono sec-kicker">Part II · Operating Philosophy, Security Safeguards &amp; Financial Reporting</div>
    <h2 class="sec-title">${esc(APPROACH_DATA.headline)}</h2>
    <p class="sec-sub">${esc(APPROACH_DATA.introduction)}</p>
  </div>

  <div class="card-tint" style="margin-bottom: 8px;">
    <div class="mono small-label">Nine Pillars of Hassle-Free Stewardship &amp; 7-Step Flow</div>
    <div class="grid-3" style="margin-top: 5px; gap: 5px;">
      ${APPROACH_DATA.supervisedPrinciples
        .map(
          (p, i) => `
        <div style="border: 1px solid rgba(23,63,53,0.2); background: #FFFFFF; padding: 4px 7px; font-size: 7.7pt;">
          <span class="mono" style="font-size: 6.8pt; color: #A77B4F; font-weight:600;">0${i + 1}</span> · ${esc(p)}
        </div>`
        )
        .join('')}
    </div>
    <div class="pill-list" style="margin-top: 6px;">
      ${APPROACH_DATA.methodologyFlow
        .map((step, i) => `<span class="pill"><strong>${i + 1}.</strong> ${esc(step)}</span>`)
        .join('')}
    </div>
  </div>

  <div class="grid-2" style="margin-bottom: 8px;">
    <div class="card">
      <div class="mono small-label">9-Step Maintenance &amp; Verification Chain</div>
      <table>
        <thead><tr><th>Step</th><th>Stage</th><th>Execution Control</th></tr></thead>
        <tbody>
          ${APPROACH_DATA.maintenanceApprovalSteps
            .map(
              (s) =>
                `<tr><td class="mono">${esc(s.step)}</td><td><strong>${esc(s.title)}</strong></td><td>${esc(s.detail)}</td></tr>`
            )
            .join('')}
        </tbody>
      </table>
      <p style="font-size: 7.4pt; color: #173F35; margin: 5px 0 0 0;"><em>${esc(APPROACH_DATA.maintenanceRuleNote)}</em></p>
    </div>

    <div class="card">
      <div class="mono small-label">7-Step Rent, Deposit &amp; Net Settlement Control</div>
      <table>
        <thead><tr><th>Step</th><th>Stage</th><th>Control</th></tr></thead>
        <tbody>
          ${APPROACH_DATA.financialReportingSteps
            .map(
              (s) =>
                `<tr><td class="mono">${esc(s.step)}</td><td><strong>${esc(s.title)}</strong></td><td>${esc(s.detail)}</td></tr>`
            )
            .join('')}
        </tbody>
      </table>
      <div class="note-box" style="margin-top:6px;">
        <strong>Security &amp; Trust Guarantee:</strong> SD Consulting maintains rents, security deposits, and expense bills end-to-end under the signed agreement—every receipt is reconciled against bank credits (never screenshots alone).
      </div>
    </div>
  </div>

  <div class="grid-2">
    <div class="card-tint">
      <div class="mono small-label">8 Managed Property Lifecycle States</div>
      <table>
        <thead><tr><th>State</th><th>Operational Meaning</th></tr></thead>
        <tbody>
          ${APPROACH_DATA.lifecycleStages
            .map((l) => `<tr><td class="mono"><strong>${esc(l.stage)}</strong></td><td>${esc(l.summary)}</td></tr>`)
            .join('')}
        </tbody>
      </table>
    </div>
    <div class="card">
      <div class="mono small-label">8 Structured Report Deliverables Sent to Owners</div>
      <table>
        <thead><tr><th>Report</th><th>Included Information</th></tr></thead>
        <tbody>
          ${APPROACH_DATA.reportTypes
            .map((r) => `<tr><td><strong>${esc(r.title)}</strong></td><td>${esc(r.description)}</td></tr>`)
            .join('')}
        </tbody>
      </table>
    </div>
  </div>
</section>

<!-- ==================== PART 3: PROPERTY MANAGEMENT, HANDOVER, ASSET ENHANCEMENT & NRI ==================== -->
<section class="section">
  <div class="sec-header">
    <div class="mono sec-kicker">Part III · Primary Practice: Property Management, Asset Enhancement &amp; NRI Care</div>
    <h2 class="sec-title">${esc(PROPERTY_MANAGEMENT_HERO.headline)}</h2>
    <p class="sec-sub">${esc(PROPERTY_MANAGEMENT_HERO.introduction)}</p>
  </div>

  <div class="grid-3" style="margin-bottom: 8px;">
    ${HANDOVER_PROMISE.map(
      (item) => `
      <div class="card-ivory">
        <div class="mono bronze-label">${esc(item.step)}</div>
        <div class="card-title" style="margin-top: 2px;">${esc(item.title)}</div>
        <p style="font-size: 7.8pt; color: #173F35; margin: 2px 0 0 0;">${esc(item.detail)}</p>
      </div>`
    ).join('')}
  </div>

  <div class="card-ivory" style="margin-bottom: 8px; display: grid; grid-template-columns: 1.55fr 1fr; gap: 10px; align-items: center;">
    <div>
      <div class="mono bronze-label">${esc(ASSET_ENHANCEMENT_OFFERING.subtitle)}</div>
      <h3 class="card-title" style="font-size: 12.5pt; margin-top: 2px;">${esc(ASSET_ENHANCEMENT_OFFERING.title)}</h3>
      <p style="font-size: 8pt; margin: 3px 0 5px 0;">${esc(ASSET_ENHANCEMENT_OFFERING.description)}</p>
      ${ASSET_ENHANCEMENT_OFFERING.pillars
        .map(
          (p) => `<div style="margin-bottom: 3px; font-size: 7.7pt;"><strong>${esc(p.title)}:</strong> ${esc(p.detail)}</div>`
        )
        .join('')}
    </div>
    <div class="img-banner">
      <img src="${enhanceImgSrc}" alt="Asset Enhancement" style="height: 38mm;" />
    </div>
  </div>

  <div class="grid-3" style="margin-bottom: 8px;">
    <div class="card">
      <div class="mono small-label">7-Gate Onboarding Journey</div>
      <table>
        <tbody>
          ${ONBOARDING_JOURNEY.map((g, i) => `<tr><td class="mono">0${i + 1}</td><td>${esc(g)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="card">
      <div class="mono small-label">8-Stage Maintenance Execution</div>
      <table>
        <tbody>
          ${MAINTENANCE_WORKFLOW.map((m, i) => `<tr><td class="mono">0${i + 1}</td><td>${esc(m)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="card">
      <div class="mono small-label">6-Stage Rental Lifecycle</div>
      <table>
        <tbody>
          ${RENTAL_WORKFLOW.map((r, i) => `<tr><td class="mono">0${i + 1}</td><td>${esc(r)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>

  <div class="card-dark">
    <div class="mono small-label">${esc(NRI_PROPERTY_MANAGEMENT.eyebrow)}</div>
    <h3 class="card-title" style="font-size: 12pt; margin-top: 2px;">${esc(NRI_PROPERTY_MANAGEMENT.headline)}</h3>
    <p style="font-size: 8pt; margin: 3px 0 6px 0;">${esc(NRI_PROPERTY_MANAGEMENT.description)}</p>
    <div class="grid-4" style="gap: 4px;">
      ${NRI_PROPERTY_MANAGEMENT.services
        .map(
          (s) =>
            `<div style="border:1px solid #265E50; background:rgba(16,22,13,0.45); padding:3.5px 6px; font-size:7.4pt; color:#FFFFFF;">${esc(s)}</div>`
        )
        .join('')}
    </div>
    <p style="font-size: 7.3pt; margin: 6px 0 0 0; color: #C2D6CD;"><em>Note: ${esc(NRI_PROPERTY_MANAGEMENT.disclaimer)}</em></p>
  </div>
</section>

<!-- ==================== PART 4: ALL 15 STRUCTURED CAPABILITIES ==================== -->
<section class="section">
  <div class="sec-header">
    <div class="mono sec-kicker">Part IV · Full Operational Matrix (All 15 Property Management Modules)</div>
    <h2 class="sec-title">FIFTEEN STRUCTURED CAPABILITIES. ONE COHESIVE SYSTEM.</h2>
    <p class="sec-sub">Complete scope, included procedures, and end-to-end execution standards across every property management module.</p>
  </div>

  <div class="modules-grid">
    ${PROPERTY_MANAGEMENT_SERVICES.map(
      (srv) => `
      <div class="module-card">
        <div class="mono bronze-label">Module ${esc(srv.number)} · ${esc(srv.relatedCategories.join(' / '))}</div>
        <h3 class="card-title" style="margin-top: 1px;">${esc(srv.title)}</h3>
        ${srv.subtitle ? `<p style="font-size: 7.4pt; font-style: italic; color: #265E50; margin: 1px 0 2px 0;">${esc(srv.subtitle)}</p>` : ''}
        <p style="font-size: 7.7pt; color: #173F35; margin: 2px 0 4px 0;">${esc(srv.description)}</p>
        <ul class="clean">
          ${srv.services.map((inc) => `<li>${esc(inc)}</li>`).join('')}
        </ul>
        ${
          srv.workflow
            ? `<div style="margin-top:4px; font-size:7.2pt; color:#0E2821;"><strong>${esc(
                srv.workflow.title
              )}:</strong> ${esc(srv.workflow.steps.join(' → '))}</div>`
            : ''
        }
        ${
          srv.importantNotes && srv.importantNotes.length
            ? `<div style="margin-top:4px; padding-top:3px; border-top:1px solid rgba(23,63,53,0.14); font-size:7.2pt; color:#173F35;"><strong>Standard:</strong> ${esc(
                srv.importantNotes.join(' ')
              )}</div>`
            : ''
        }
      </div>`
    ).join('')}
  </div>
</section>

<!-- ==================== PART 5: PACKAGES, ILLUSTRATIVE REPORTS & PM FAQS ==================== -->
<section class="section">
  <div class="sec-header">
    <div class="mono sec-kicker">Part V · Management Packages, Sample Reporting Formats &amp; FAQs</div>
    <h2 class="sec-title">STRUCTURED PACKAGES, SAMPLE INSPECTION &amp; SETTLEMENT LEDGER.</h2>
  </div>

  <div class="grid-3" style="margin-bottom: 8px;">
    ${PROPERTY_MANAGEMENT_PACKAGES.map(
      (pkg) => `
      <div class="card-dark">
        <div class="mono small-label">${esc(pkg.code)}</div>
        <h3 class="card-title" style="font-size: 10.8pt; margin-top: 2px;">${esc(pkg.name)}</h3>
        <p style="font-size: 7.6pt; margin: 2px 0 4px 0;">${esc(pkg.tagline)}</p>
        <div style="font-size: 7.2pt; color: #C2D6CD; border-top:1px solid #265E50; padding-top:4px; margin-bottom:4px;">
          <strong>Suited For:</strong> ${esc(pkg.targetOwner)}
        </div>
        <ul class="clean">
          ${pkg.inclusions.map((i) => `<li>${esc(i)}</li>`).join('')}
        </ul>
        <p style="font-size: 7.1pt; margin: 5px 0 0 0; color: #C2D6CD;">${esc(pkg.scopeNote)}</p>
      </div>`
    ).join('')}
  </div>

  <div class="grid-2" style="margin-bottom: 8px;">
    <div class="card">
      <div class="mono small-label">${esc(ILLUSTRATIVE_INSPECTION_REPORT.bannerNote)}</div>
      <div style="font-size: 7.7pt; margin-top: 3px;">
        <strong>Ref:</strong> ${esc(ILLUSTRATIVE_INSPECTION_REPORT.propertyRef)} · ${esc(ILLUSTRATIVE_INSPECTION_REPORT.propertyType)}<br/>
        <strong>Locality:</strong> ${esc(ILLUSTRATIVE_INSPECTION_REPORT.locality)} · <strong>Overall:</strong> ${esc(ILLUSTRATIVE_INSPECTION_REPORT.overallCondition)}
      </div>
      <table>
        <thead><tr><th>Area</th><th>Status</th><th>Observation &amp; Action</th></tr></thead>
        <tbody>
          ${ILLUSTRATIVE_INSPECTION_REPORT.sections
            .map(
              (s) =>
                `<tr><td><strong>${esc(s.area)}</strong></td><td>${esc(s.status)}</td><td>${esc(s.observation)} — <em>${esc(s.action)}</em></td></tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>

    <div class="card">
      <div class="mono small-label">${esc(ILLUSTRATIVE_OWNER_REPORT.bannerNote)}</div>
      <div style="font-size: 7.7pt; margin-top: 3px;">
        <strong>Cycle:</strong> ${esc(ILLUSTRATIVE_OWNER_REPORT.propertyLabel)}
      </div>
      <div class="metric-strip">
        <div class="metric-cell"><div class="mono" style="font-size:6.2pt;">RENT DUE</div><strong>₹${ILLUSTRATIVE_OWNER_REPORT.summary.rentDue.toLocaleString('en-IN')}</strong></div>
        <div class="metric-cell"><div class="mono" style="font-size:6.2pt;">COLLECTED</div><strong>₹${ILLUSTRATIVE_OWNER_REPORT.summary.rentReceived.toLocaleString('en-IN')}</strong></div>
        <div class="metric-cell"><div class="mono" style="font-size:6.2pt;">PENDING</div><strong>₹${ILLUSTRATIVE_OWNER_REPORT.summary.rentPending.toLocaleString('en-IN')}</strong></div>
        <div class="metric-cell"><div class="mono" style="font-size:6.2pt;">MGMT FEE</div><strong>₹${ILLUSTRATIVE_OWNER_REPORT.summary.managementFee.toLocaleString('en-IN')}</strong></div>
        <div class="metric-cell"><div class="mono" style="font-size:6.2pt;">UPKEEP</div><strong>₹${(ILLUSTRATIVE_OWNER_REPORT.summary.approvedMaintenanceExpenses + ILLUSTRATIVE_OWNER_REPORT.summary.otherApprovedExpenses).toLocaleString('en-IN')}</strong></div>
        <div class="metric-cell accent"><div class="mono" style="font-size:6.2pt; color:#E8CFA9;">NET PAYOUT</div><strong>₹${ILLUSTRATIVE_OWNER_REPORT.summary.netOwnerSettlement.toLocaleString('en-IN')}</strong></div>
      </div>
      <table>
        <thead><tr><th>Date</th><th>Entry</th><th>Ref</th><th>INR</th></tr></thead>
        <tbody>
          ${ILLUSTRATIVE_OWNER_REPORT.lineItems
            .map(
              (li) =>
                `<tr><td class="mono">${esc(li.date)}</td><td><strong>${esc(li.category)}:</strong> ${esc(li.description)}</td><td>${esc(li.approvalRef)}</td><td class="mono"><strong>${esc(li.amount)}</strong></td></tr>`
            )
            .join('')}
        </tbody>
      </table>
      <ul class="clean" style="margin-top:4px;">
        ${ILLUSTRATIVE_OWNER_REPORT.pendingItems.map((p) => `<li>${esc(p)}</li>`).join('')}
      </ul>
    </div>
  </div>

  <div class="card-tint">
    <div class="mono small-label">Property Management Frequently Asked Questions</div>
    <div class="grid-2" style="margin-top: 5px;">
      ${PM_FAQS.map(
        (f) => `<div style="border-bottom:1px solid rgba(23,63,53,0.12); padding-bottom:4px;"><strong style="font-size: 8.1pt;">${esc(f.q)}</strong><p style="font-size: 7.6pt; margin: 2px 0 0 0; color:#173F35;">${esc(f.a)}</p></div>`
      ).join('')}
    </div>
  </div>
</section>

<!-- ==================== PART 6: REAL ESTATE CONSULTANCY COMPLETE PRACTICE ==================== -->
<section class="section">
  <div class="sec-header">
    <div class="mono sec-kicker">Part VI · Secondary Practice: Real Estate Consultancy</div>
    <h2 class="sec-title">${esc(CONSULTANCY_HERO.headline)}</h2>
    <p class="sec-sub">${esc(CONSULTANCY_HERO.introduction)}</p>
  </div>

  <div class="grid-2" style="margin-bottom: 8px;">
    ${CONSULTANCY_CORE_DIVISIONS.map(
      (div) => `
      <div class="card">
        <div class="mono bronze-label">Division ${esc(div.number)}</div>
        <h3 class="card-title" style="margin-top: 1px;">${esc(div.title)}</h3>
        <p style="font-size: 7.7pt; color:#173F35; margin: 2px 0 4px 0;">${esc(div.description)}</p>
        <ul class="clean" style="columns: 2; column-gap: 10px;">
          ${div.services.map((s) => `<li>${esc(s)}</li>`).join('')}
        </ul>
        ${div.note ? `<div class="note-box" style="margin-top:4px; padding:4px 7px;">${esc(div.note)}</div>` : ''}
      </div>`
    ).join('')}
  </div>

  <div class="card-dark" style="margin-bottom: 8px; display: grid; grid-template-columns: 1.65fr 1fr; gap: 10px; align-items: center;">
    <div>
      <div class="mono small-label">${esc(INVESTMENT_GUIDANCE.eyebrow)}</div>
      <h3 class="card-title" style="font-size: 11.8pt; margin-top: 2px;">${esc(INVESTMENT_GUIDANCE.headline)}</h3>
      <div class="grid-2" style="gap: 3px; margin-top: 5px;">
        ${INVESTMENT_GUIDANCE.services
          .map((s) => `<div style="font-size: 7.6pt; color: #FFFFFF;">• ${esc(s)}</div>`)
          .join('')}
      </div>
      <p style="font-size: 7.2pt; color: #C2D6CD; margin: 5px 0 0 0;"><em>${esc(INVESTMENT_GUIDANCE.disclaimer)}</em></p>
    </div>
    <div class="img-banner" style="border-color:#265E50;">
      <img src="${buyingImgSrc}" alt="Consultancy Walkthrough" style="height: 36mm;" />
    </div>
  </div>

  <div class="grid-2" style="margin-bottom: 8px;">
    <div class="card-tint">
      <div class="mono small-label">Consultancy Asset Sector Practices (4 Sectors)</div>
      <table>
        <thead><tr><th>Sector</th><th>Property Types &amp; Scope</th></tr></thead>
        <tbody>
          ${CONSULTANCY_ASSET_PRACTICES.map(
            (ap) =>
              `<tr><td><strong>${esc(ap.title)}</strong></td><td><strong>Types:</strong> ${esc(
                ap.propertyTypes.join(', ')
              )}<br/><strong>Scope:</strong> ${esc(ap.services.join(', '))}${ap.note ? `<br/><em>${esc(ap.note)}</em>` : ''}</td></tr>`
          ).join('')}
        </tbody>
      </table>
    </div>

    <div class="card">
      <div class="mono small-label">6-Stage Consultancy Process</div>
      <table>
        <tbody>
          ${CONSULTANCY_PROCESS_STEPS.map(
            (st) => `<tr><td class="mono">${esc(st.step)}</td><td><strong>${esc(st.title)}</strong></td><td>${esc(st.description)}</td></tr>`
          ).join('')}
        </tbody>
      </table>
      <div class="mono small-label" style="margin-top: 6px;">Illustrative Evaluation Comparison</div>
      <div style="margin-top: 4px; space-y: 3px;">
        ${ILLUSTRATIVE_COMPARISON_PROPERTIES.map(
          (cp) => `<div style="border:1px solid rgba(23,63,53,0.2); background:#F4F8F6; padding:4px 6px; margin-bottom:4px; font-size:7.3pt;"><strong>${esc(cp.label)} · ${esc(cp.category)}</strong> (${esc(cp.locality)}, ${esc(cp.builtUpArea)}) — ${esc(cp.highlights.join(' · '))}</div>`
        ).join('')}
      </div>
    </div>
  </div>

  <div class="pillars-grid" style="margin-bottom: 8px;">
    ${CONSULTANCY_EXECUTION_PILLARS.map(
      (p, idx) => `
      <div class="card ${idx < 3 ? 'pillar-top' : 'pillar-bottom'}">
        <div class="mono bronze-label">Pillar ${esc(p.number)}</div>
        <div class="card-title" style="font-size: 9.2pt;">${esc(p.title)}</div>
        <ul class="clean" ${idx >= 3 ? 'style="columns: 2; column-gap: 10px;"' : ''}>
          ${p.services.map((s) => `<li>${esc(s)}</li>`).join('')}
        </ul>
        ${p.note ? `<p style="font-size:7pt; color:#265E50; margin:4px 0 0 0;"><em>${esc(p.note)}</em></p>` : ''}
      </div>`
    ).join('')}
  </div>
</section>

<!-- ==================== PART 7: ASSET CATEGORIES, HYDERABAD CORRIDORS, CONTACT & FAQS ==================== -->
<section class="section">
  <div class="sec-header">
    <div class="mono sec-kicker">Part VII · Coverage Across All 11 Property Categories, 20 Hyderabad Localities &amp; Intake Studio</div>
    <h2 class="sec-title">COVERAGE ACROSS EVERY PROPERTY CATEGORY &amp; HYDERABAD MICRO-MARKET.</h2>
  </div>

  <div class="card-flow" style="margin-bottom: 7px;">
    <div class="mono small-label" style="break-after: avoid;">All 11 Property Categories — Management vs Consultancy Scope</div>
    <table>
      <thead><tr><th>Group</th><th>Property Category</th><th>Management Scope</th><th>Consultancy Scope</th></tr></thead>
      <tbody>
        ${PROPERTY_CATEGORIES_DATA.map(
          (c) =>
            `<tr><td class="mono">${esc(c.group)}</td><td><strong>${esc(c.title)}</strong><br/><span style="color:#173F35;">${esc(
              c.shortDescription
            )}</span></td><td>${esc(c.managementAvailable)}</td><td>${esc(c.consultancyAvailable)}</td></tr>`
        ).join('')}
      </tbody>
    </table>
  </div>

  <div class="card" style="margin-bottom: 7px;">
    <div style="display: grid; grid-template-columns: 1.85fr 1fr; gap: 8px; align-items: center; margin-bottom: 5px;">
      <div>
        <div class="mono bronze-label">${esc(HYDERABAD_LOCATIONS_DATA.eyebrow)}</div>
        <div class="card-title" style="font-size: 10.5pt;">${esc(HYDERABAD_LOCATIONS_DATA.headline)}</div>
        <p style="font-size: 7.5pt; color:#173F35; margin: 2px 0 0 0;">${esc(HYDERABAD_LOCATIONS_DATA.introduction)}</p>
      </div>
      <div class="img-banner">
        <img src="${skylineImgSrc}" alt="Hyderabad Corridors" style="height: 20mm;" />
      </div>
    </div>
    <div class="grid-4" style="gap: 4px;">
      ${HYDERABAD_LOCATIONS_DATA.localities
        .map(
          (loc) =>
            `<div style="border:1px solid rgba(23,63,53,0.25); background:#F4F8F6; padding:3.5px 5px; font-size:7pt; line-height:1.3;"><strong>${esc(loc.name)}</strong> · <span class="mono" style="font-size:6.3pt; color:#A77B4F;">${esc(loc.corridor)}</span><br/>${esc(loc.character)}</div>`
        )
        .join('')}
    </div>
    <p style="font-size: 7pt; color: #265E50; margin: 4px 0 0 0;"><em>${esc(HYDERABAD_LOCATIONS_DATA.availabilityDisclaimer)}</em></p>
  </div>

  <div class="grid-2" style="margin-bottom: 7px;">
    <div class="card-tint">
      <div class="mono small-label">6 Visitor &amp; Engagement Pathways</div>
      ${VISITOR_JOURNEYS.map(
        (v) => `<div style="font-size:7.3pt; margin-top:2.5px; line-height:1.32;"><strong>${esc(v.audience)} (${esc(v.prompt)}):</strong> ${esc(v.description)}</div>`
      ).join('')}
    </div>
    <div class="card-ivory">
      <div class="mono small-label">Contact &amp; Direct Enquiry Studio (4 Pathways)</div>
      <div class="grid-2" style="margin-top: 4px; gap: 4px;">
        ${CONTACT_DESK_OPTIONS.map(
          (o) => `<div style="border:1px solid rgba(23,63,53,0.22); background:#FFFFFF; padding:4px 6px;"><strong style="font-size:7.7pt;">${esc(o.title)}</strong><div style="font-size:7pt; color:#173F35; margin-top:1px;">${esc(o.subtitle)}</div></div>`
        ).join('')}
      </div>
      <div style="margin-top:5px; font-size:7.4pt; color:#0E2821;">
        <strong>Direct Contact:</strong> ${esc(SITE_CONFIG.email)} · <strong>Portal:</strong> ${esc(publicWebsiteUrl)}/contact
      </div>
    </div>
  </div>

  <div class="card-dark" style="display: grid; grid-template-columns: 1.7fr 1fr; gap: 8px; align-items: center;">
    <div>
      <div class="mono small-label">Real Estate Consultancy FAQs</div>
      <div class="grid-2" style="gap: 5px; margin-top: 3px;">
        ${CONSULTANCY_FAQS.map(
          (f) => `<div style="font-size:7.2pt; line-height:1.32;"><strong style="color:#FFFFFF;">${esc(f.q)}</strong><br/>${esc(f.a)}</div>`
        ).join('')}
      </div>
    </div>
    <div style="border-left: 1px solid #265E50; padding-left: 9px;">
      <div style="display:flex; align-items:center; gap:7px;">
        <img src="${logoLightSrc}" alt="SD Consulting" style="width:26px; height:26px; object-fit:contain;" />
        <div>
          <div style="font-family:Georgia,serif; font-size:10pt; color:#FFFFFF;">SD CONSULTING</div>
          <div class="mono" style="font-size:6.5pt; color:#E8CFA9;">YOUR PROPERTY. OUR RESPONSIBILITY.</div>
        </div>
      </div>
      <p style="font-size:7.2pt; color:#C2D6CD; margin:5px 0 0 0; line-height:1.4;">
        <strong>Email:</strong> ${esc(SITE_CONFIG.email)}<br/>
        <strong>Web:</strong> ${esc(publicWebsiteUrl)}<br/>
        <strong>Base:</strong> Hyderabad, Telangana, India
      </p>
    </div>
  </div>
</section>

</body>
</html>`;

const htmlOutPath =
  process.env.DOSSIER_HTML_OUT || path.join(os.tmpdir(), 'sd-consulting-dossier.html');
fs.mkdirSync(path.dirname(htmlOutPath), { recursive: true });
fs.writeFileSync(htmlOutPath, html, 'utf8');
console.log('Generated dossier HTML:', htmlOutPath, Buffer.byteLength(html, 'utf8'), 'bytes');
