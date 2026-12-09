import fs from 'node:fs';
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

const heroImgB64 = fs.readFileSync(
  path.resolve('src/assets/images/division-pm.jpg')
).toString('base64');
const stealthImgB64 = fs.readFileSync(
  path.resolve('src/assets/images/division-consultancy.jpg')
).toString('base64');
const enhancementImgB64 = fs.readFileSync(
  path.resolve('src/assets/images/pm-asset-enhancement.jpg')
).toString('base64');

const PM_FAQS = [
  {
    q: 'How is maintenance approved and coordinated?',
    a: 'Written estimates are shared with the owner before execution, with on-site staff supervision and photo verification.',
  },
  {
    q: 'Who holds tenant security deposits and rent records?',
    a: 'Owners retain direct custody of security deposits while rent and approved expenses are reconciled monthly.',
  },
  {
    q: 'Which properties are managed?',
    a: 'Apartments, villas, independent houses, offices, retail spaces, warehouses, industrial premises, and open plots.',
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
    margin: 18mm 16mm 18mm 16mm;
  }
  @page :first {
    margin: 0;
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
    font-size: 9.5pt;
    line-height: 1.5;
  }
  h1, h2, h3, .serif {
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
    min-height: 297mm;
    background: #081612;
    color: #FFFFFF;
    padding: 20mm 18mm 18mm 18mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
    position: relative;
  }
  .cover-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #265E50;
    padding-bottom: 12px;
  }
  .brand-mark {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .monogram {
    width: 38px;
    height: 38px;
    border: 1.5px solid #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: Georgia, serif;
    font-size: 16px;
    letter-spacing: 0.08em;
  }
  .cover-badge {
    font-size: 8pt;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #C2D6CD;
    border: 1px solid #265E50;
    padding: 5px 10px;
  }
  .cover-hero {
    margin: 18px 0;
  }
  .cover-eyebrow {
    font-size: 8.5pt;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #C2D6CD;
    margin-bottom: 10px;
  }
  .cover-title {
    font-size: 34pt;
    line-height: 1.05;
    letter-spacing: -0.02em;
    color: #FFFFFF;
    margin-bottom: 14px;
  }
  .cover-lead {
    font-size: 11pt;
    line-height: 1.55;
    color: #D8E7E0;
    max-width: 92%;
  }
  .cover-images {
    display: grid;
    grid-template-columns: 1.35fr 1fr;
    gap: 12px;
    margin: 20px 0;
  }
  .cover-img-frame {
    border: 1px solid #265E50;
    background: #0E2821;
    padding: 5px;
  }
  .cover-img-frame img {
    width: 100%;
    height: 58mm;
    object-fit: cover;
    display: block;
  }
  .cover-divisions {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin-top: 10px;
  }
  .cover-div-box {
    border: 1px solid #265E50;
    background: #0E2821;
    padding: 10px 12px;
  }
  .cover-div-box .code {
    font-size: 7.5pt;
    letter-spacing: 0.16em;
    color: #C2D6CD;
    text-transform: uppercase;
  }
  .cover-div-box .title {
    font-family: Georgia, serif;
    font-size: 11pt;
    margin-top: 4px;
    color: #FFFFFF;
  }
  .cover-footer {
    border-top: 1px solid #265E50;
    padding-top: 10px;
    display: flex;
    justify-content: space-between;
    font-size: 8pt;
    color: #C2D6CD;
  }

  /* Running Section Styles */
  .section {
    margin-bottom: 18px;
  }
  .section-break {
    page-break-before: always;
  }
  .sec-header {
    border-bottom: 1.5px solid #173F35;
    padding-bottom: 6px;
    margin-bottom: 12px;
    break-inside: avoid;
    break-after: avoid;
  }
  .sec-kicker {
    font-size: 7.5pt;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #173F35;
    margin-bottom: 2px;
  }
  .sec-title {
    font-size: 18pt;
    color: #0E2821;
    line-height: 1.15;
  }
  .sec-sub {
    font-size: 9pt;
    color: #173F35;
    margin-top: 4px;
  }

  .grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .grid-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  .grid-4 {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }

  .card {
    border: 1px solid #173F35;
    background: #FFFFFF;
    padding: 9px 11px;
    break-inside: avoid;
  }
  .card-flow {
    border: 1px solid #173F35;
    background: #FFFFFF;
    padding: 9px 11px;
  }
  .card-tint {
    border: 1px solid #173F35;
    background: #F4F8F6;
    padding: 10px 12px;
    break-inside: avoid;
  }
  .card-ivory {
    border: 1px solid #173F35;
    background: #F4F0E6;
    padding: 10px 12px;
    break-inside: avoid;
  }
  .card-dark {
    border: 1px solid #173F35;
    background: #0E2821;
    color: #FFFFFF;
    padding: 12px 14px;
    break-inside: avoid;
  }
  .card-dark p, .card-dark li {
    color: #D8E7E0;
  }
  .card-title {
    font-family: Georgia, serif;
    font-size: 11pt;
    font-weight: 600;
    color: #0E2821;
    margin-bottom: 4px;
  }
  .card-dark .card-title {
    color: #FFFFFF;
  }
  .small-label {
    font-size: 7.5pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #173F35;
    font-weight: 600;
  }
  .card-dark .small-label {
    color: #C2D6CD;
  }

  ul.clean {
    margin: 4px 0 0 0;
    padding-left: 14px;
  }
  ul.clean li {
    margin-bottom: 2px;
    font-size: 8.5pt;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 6px;
    font-size: 8.3pt;
  }
  th, td {
    border: 1px solid rgba(23, 63, 53, 0.35);
    padding: 5px 7px;
    text-align: left;
    vertical-align: top;
  }
  th {
    background: #0E2821;
    color: #FFFFFF;
    font-size: 7.5pt;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    font-weight: 600;
  }
  tr {
    break-inside: avoid;
  }
  .note-box {
    border-left: 2.5px solid #173F35;
    background: #F4F8F6;
    padding: 8px 10px;
    font-size: 8.2pt;
    color: #173F35;
    margin-top: 8px;
    break-inside: avoid;
  }
  .pill-list {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-top: 6px;
  }
  .pill {
    border: 1px solid #173F35;
    background: #F4F8F6;
    padding: 3px 7px;
    font-size: 7.8pt;
    color: #0E2821;
  }
</style>
</head>
<body>

<!-- ==================== COVER PAGE ==================== -->
<section class="cover">
  <div>
    <div class="cover-top">
      <div class="brand-mark">
        <div class="monogram">SD</div>
        <div>
          <div style="font-family: Georgia, serif; font-size: 13pt; letter-spacing: 0.1em;">${esc(SITE_CONFIG.companyName.toUpperCase())}</div>
          <div class="mono" style="font-size: 7.5pt; color: #C2D6CD; letter-spacing: 0.14em;">${esc(SITE_CONFIG.location.toUpperCase())} · ${esc(SITE_CONFIG.businessStructure.toUpperCase())}</div>
        </div>
      </div>
      <div class="mono cover-badge">Complete Company Dossier</div>
    </div>

    <div class="cover-hero">
      <div class="mono cover-eyebrow">${esc(BRAND_DATA.heroSubheading)}</div>
      <h1 class="cover-title">${esc(BRAND_DATA.headline)}</h1>
      <p class="cover-lead">${esc(BRAND_DATA.heroSupportingText)}</p>
    </div>

    <div class="cover-images">
      <div class="cover-img-frame">
        <img src="data:image/jpeg;base64,${heroImgB64}" alt="Property Management" />
      </div>
      <div class="cover-img-frame">
        <img src="data:image/jpeg;base64,${stealthImgB64}" alt="Real Estate Consultancy" />
      </div>
    </div>

    <div class="cover-divisions">
      ${BRAND_DATA.divisions
        .map(
          (d) => `
        <div class="cover-div-box">
          <div class="mono code">${esc(d.label)}</div>
          <div class="title">${esc(d.title)}</div>
          <p style="font-size: 8pt; color: #D8E7E0; margin: 4px 0 0 0;">${esc(d.description)}</p>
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

<!-- ==================== PART 1: COMPANY OVERVIEW, ABOUT & 8 PRINCIPLES ==================== -->
<section class="section">
  <div class="sec-header">
    <div class="mono sec-kicker">Part I · Practice Identity &amp; Positioning</div>
    <h2 class="sec-title">${esc(BRAND_DATA.about.headline)} — ${esc(BRAND_DATA.intro.headline)}</h2>
    <p class="sec-sub">${esc(BRAND_DATA.about.positioningSummary)}</p>
  </div>

  <div class="grid-2" style="margin-bottom: 10px;">
    <div class="card-dark">
      <div class="mono small-label">Core Mandate</div>
      <h3 class="card-title" style="font-size: 13pt; margin-top: 3px;">${esc(BRAND_DATA.intro.headline)}</h3>
      <p style="font-size: 8.6pt; margin: 6px 0 0 0;">${esc(BRAND_DATA.about.promise)}</p>
      <p style="font-size: 8.2pt; margin: 6px 0 0 0; color: #C2D6CD;">${esc(BRAND_DATA.intro.paragraphs.join(' '))}</p>
    </div>
    <div class="card-tint">
      <div class="mono small-label">3 Foundational Practice Pillars</div>
      ${BRAND_DATA.intro.principles
        .map(
          (p) => `
        <div style="margin-top: 6px; padding-bottom: 5px; border-bottom: 1px solid rgba(23,63,53,0.15);">
          <strong style="font-size: 8.8pt;">${esc(p.title)}:</strong>
          <span style="font-size: 8.3pt; color: #173F35;">${esc(p.description)}</span>
        </div>`
        )
        .join('')}
    </div>
  </div>

  <div class="grid-4" style="margin-bottom: 10px;">
    ${BRAND_DATA.differentiators
      .map(
        (d) => `
      <div class="card">
        <div class="mono small-label">${esc(d.code)}</div>
        <div class="card-title" style="font-size: 9.5pt; margin-top: 3px;">${esc(d.title)}</div>
        <p style="font-size: 8pt; color: #173F35; margin: 4px 0 0 0;">${esc(d.description)}</p>
      </div>`
      )
      .join('')}
  </div>

  <div class="card-ivory" style="margin-bottom: 10px;">
    <div class="mono small-label">Why Owners Choose SD Consulting — Nine Practice Highlights</div>
    <div class="pill-list">
      ${BRAND_DATA.whyHighlights.map((w) => `<span class="pill">${esc(w)}</span>`).join('')}
    </div>
    <div class="mono small-label" style="margin-top: 10px;">Core Operational Commitments</div>
    <div class="pill-list">
      ${BRAND_DATA.about.pillars.map((p) => `<span class="pill">${esc(p)}</span>`).join('')}
    </div>
  </div>

  <div class="note-box">
    <strong>Clear Expectations &amp; Governance Disclosures:</strong>
    <ul class="clean">
      ${BRAND_DATA.about.disclosures.map((d) => `<li>${esc(d)}</li>`).join('')}
    </ul>
  </div>
</section>

<!-- ==================== PART 2: SUPERVISED MANAGEMENT, WORKFLOWS & LIFECYCLE ==================== -->
<section class="section">
  <div class="sec-header">
    <div class="mono sec-kicker">Part II · Operating Philosophy, Approvals &amp; Workflows</div>
    <h2 class="sec-title">${esc(APPROACH_DATA.headline)}</h2>
    <p class="sec-sub">${esc(APPROACH_DATA.introduction)}</p>
  </div>

  <div class="card-tint" style="margin-bottom: 10px;">
    <div class="mono small-label">Nine Pillars of Supervised Oversight</div>
    <div class="grid-3" style="margin-top: 6px; gap: 6px;">
      ${APPROACH_DATA.supervisedPrinciples
        .map(
          (p, i) => `
        <div style="border: 1px solid rgba(23,63,53,0.2); background: #FFFFFF; padding: 6px 8px; font-size: 8.2pt;">
          <span class="mono" style="font-size: 7pt; color: #173F35;">0${i + 1}</span> · ${esc(p)}
        </div>`
        )
        .join('')}
    </div>
  </div>

  <div class="card" style="margin-bottom: 10px;">
    <div class="mono small-label">End-to-End Methodology Flow</div>
    <div class="pill-list">
      ${APPROACH_DATA.methodologyFlow
        .map((step, i) => `<span class="pill">${i + 1}. ${esc(step)}</span>`)
        .join('')}
    </div>
  </div>

  <div class="grid-2" style="margin-bottom: 10px;">
    <div class="card">
      <div class="mono small-label">9-Step Maintenance &amp; Approval Chain</div>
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
      <p style="font-size: 7.8pt; color: #173F35; margin: 6px 0 0 0;"><em>${esc(APPROACH_DATA.maintenanceRuleNote)}</em></p>
    </div>

    <div class="card">
      <div class="mono small-label">7-Step Owner Settlement &amp; Financial Control</div>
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

<!-- ==================== PART 3: ONBOARDING, MAINTENANCE, RENTAL WORKFLOWS & ASSET ENHANCEMENT ==================== -->
<section class="section section-break">
  <div class="sec-header">
    <div class="mono sec-kicker">Part III · Primary Practice: Property Management &amp; Asset Enhancement</div>
    <h2 class="sec-title">${esc(PROPERTY_MANAGEMENT_HERO.headline)}</h2>
    <p class="sec-sub">${esc(PROPERTY_MANAGEMENT_HERO.introduction)}</p>
  </div>

  <!-- Asset Enhancement Featured Panel -->
  <div class="card-ivory" style="margin-bottom: 12px; display: grid; grid-template-columns: 1.5fr 1fr; gap: 12px; align-items: center;">
    <div>
      <div class="mono small-label">${esc(ASSET_ENHANCEMENT_OFFERING.subtitle)}</div>
      <h3 class="card-title" style="font-size: 14pt; margin-top: 3px;">${esc(ASSET_ENHANCEMENT_OFFERING.title)}</h3>
      <p style="font-size: 8.5pt; margin: 4px 0 8px 0;">${esc(ASSET_ENHANCEMENT_OFFERING.description)}</p>
      ${ASSET_ENHANCEMENT_OFFERING.pillars
        .map(
          (p) => `<div style="margin-bottom: 4px; font-size: 8.2pt;"><strong>${esc(p.title)}:</strong> ${esc(p.detail)}</div>`
        )
        .join('')}
    </div>
    <div style="border: 1px solid #173F35;">
      <img src="data:image/jpeg;base64,${enhancementImgB64}" style="width:100%; height:44mm; object-fit:cover; display:block;" />
    </div>
  </div>

  <div class="grid-3" style="margin-bottom: 10px;">
    <div class="card">
      <div class="mono small-label">7-Gate Property Onboarding Journey</div>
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

  <!-- NRI Management Scope -->
  <div class="card-dark">
    <div class="mono small-label">NRI Property Management Scope</div>
    <h3 class="card-title" style="font-size: 13pt; margin-top: 3px;">${esc(NRI_PROPERTY_MANAGEMENT.headline)}</h3>
    <p style="font-size: 8.4pt; margin: 4px 0 8px 0;">${esc(NRI_PROPERTY_MANAGEMENT.story)}</p>
    <div class="grid-4" style="gap: 5px;">
      ${NRI_PROPERTY_MANAGEMENT.services
        .map(
          (s) =>
            `<div style="border:1px solid #265E50; padding:4px 6px; font-size:7.8pt; color:#FFFFFF;">${esc(s)}</div>`
        )
        .join('')}
    </div>
    <p style="font-size: 7.6pt; margin: 8px 0 0 0; color: #C2D6CD;"><em>Note: ${esc(NRI_PROPERTY_MANAGEMENT.disclaimer)}</em></p>
  </div>
</section>

<!-- ==================== PART 4: ALL 15 STRUCTURED PROPERTY MANAGEMENT CAPABILITIES ==================== -->
<section class="section section-break">
  <div class="sec-header">
    <div class="mono sec-kicker">Part IV · Full Operational Matrix (All 15 Modules)</div>
    <h2 class="sec-title">FIFTEEN STRUCTURED CAPABILITIES. ONE COHESIVE SYSTEM.</h2>
    <p class="sec-sub">Complete scope, included procedures, and governance boundaries across every property management module.</p>
  </div>

  <div class="grid-2">
    ${PROPERTY_MANAGEMENT_SERVICES.map(
      (srv) => `
      <div class="card">
        <div class="mono small-label">Module ${esc(srv.number)} · ${esc(srv.relatedCategories.join(' / '))}</div>
        <h3 class="card-title" style="margin-top: 2px;">${esc(srv.title)}</h3>
        ${srv.subtitle ? `<p style="font-size: 7.9pt; font-style: italic; color: #173F35; margin: 2px 0;">${esc(srv.subtitle)}</p>` : ''}
        <p style="font-size: 8.2pt; color: #173F35; margin: 3px 0 5px 0;">${esc(srv.description)}</p>
        <ul class="clean">
          ${srv.services.map((inc) => `<li>${esc(inc)}</li>`).join('')}
        </ul>
        ${
          srv.workflow
            ? `<div style="margin-top:5px; font-size:7.6pt; color:#0E2821;"><strong>${esc(
                srv.workflow.title
              )}:</strong> ${esc(srv.workflow.steps.join(' → '))}</div>`
            : ''
        }
        ${
          srv.importantNotes && srv.importantNotes.length
            ? `<div style="margin-top:5px; padding-top:4px; border-top:1px solid rgba(23,63,53,0.15); font-size:7.6pt; color:#173F35;"><strong>Governance:</strong> ${esc(
                srv.importantNotes.join(' ')
              )}</div>`
            : ''
        }
      </div>`
    ).join('')}
  </div>
</section>

<!-- ==================== PART 5: PACKAGES & ILLUSTRATIVE REPORTS ==================== -->
<section class="section">
  <div class="sec-header">
    <div class="mono sec-kicker">Part V · Management Packages &amp; Sample Reporting Formats</div>
    <h2 class="sec-title">STRUCTURED PACKAGES, SAMPLE INSPECTION &amp; SETTLEMENT LEDGER.</h2>
  </div>

  <div class="grid-3" style="margin-bottom: 12px;">
    ${PROPERTY_MANAGEMENT_PACKAGES.map(
      (pkg) => `
      <div class="card-dark">
        <div class="mono small-label">${esc(pkg.code)}</div>
        <h3 class="card-title" style="font-size: 11.5pt; margin-top: 3px;">${esc(pkg.name)}</h3>
        <p style="font-size: 8pt; margin: 3px 0 6px 0;">${esc(pkg.tagline)}</p>
        <div style="font-size: 7.5pt; color: #C2D6CD; border-top:1px solid #265E50; padding-top:5px; margin-bottom:5px;">
          <strong>Suited For:</strong> ${esc(pkg.targetOwner)}
        </div>
        <ul class="clean">
          ${pkg.inclusions.map((i) => `<li>${esc(i)}</li>`).join('')}
        </ul>
        <p style="font-size: 7.4pt; margin: 6px 0 0 0; color: #C2D6CD;">${esc(pkg.scopeNote)}</p>
      </div>`
    ).join('')}
  </div>

  <div class="grid-2" style="margin-bottom: 12px;">
    <div class="card">
      <div class="mono small-label">${esc(ILLUSTRATIVE_INSPECTION_REPORT.bannerNote)}</div>
      <div style="font-size: 8.2pt; margin-top: 4px;">
        <strong>Ref:</strong> ${esc(ILLUSTRATIVE_INSPECTION_REPORT.propertyRef)} · ${esc(ILLUSTRATIVE_INSPECTION_REPORT.propertyType)}<br/>
        <strong>Locality:</strong> ${esc(ILLUSTRATIVE_INSPECTION_REPORT.locality)} · <strong>Overall:</strong> ${esc(ILLUSTRATIVE_INSPECTION_REPORT.overallCondition)}
      </div>
      <table>
        <thead><tr><th>Area</th><th>Status</th><th>Observation &amp; Recommended Action</th></tr></thead>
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
      <div style="font-size: 8.2pt; margin-top: 4px;">
        <strong>Cycle:</strong> ${esc(ILLUSTRATIVE_OWNER_REPORT.propertyLabel)}<br/>
        <strong>Rent Received:</strong> INR ${ILLUSTRATIVE_OWNER_REPORT.summary.rentReceived.toLocaleString('en-IN')} ·
        <strong>Net Owner Settlement:</strong> INR ${ILLUSTRATIVE_OWNER_REPORT.summary.netOwnerSettlement.toLocaleString('en-IN')}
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
      <ul class="clean" style="margin-top:6px;">
        ${ILLUSTRATIVE_OWNER_REPORT.pendingItems.map((p) => `<li>${esc(p)}</li>`).join('')}
      </ul>
    </div>
  </div>

  <div class="card-tint">
    <div class="mono small-label">Property Management Frequently Asked Questions</div>
    <div class="grid-3" style="margin-top: 6px;">
      ${PM_FAQS.map(
        (f) => `<div><strong style="font-size: 8.5pt;">${esc(f.q)}</strong><p style="font-size: 8pt; margin: 2px 0 0 0; color:#173F35;">${esc(f.a)}</p></div>`
      ).join('')}
    </div>
  </div>
</section>

<!-- ==================== PART 6: REAL ESTATE CONSULTANCY COMPLETE PRACTICE ==================== -->
<section class="section section-break">
  <div class="sec-header">
    <div class="mono sec-kicker">Part VI · Secondary Practice: Real Estate Consultancy</div>
    <h2 class="sec-title">${esc(CONSULTANCY_HERO.headline)}</h2>
    <p class="sec-sub">${esc(CONSULTANCY_HERO.introduction)}</p>
  </div>

  <div class="grid-2" style="margin-bottom: 10px;">
    ${CONSULTANCY_CORE_DIVISIONS.map(
      (div) => `
      <div class="card">
        <div class="mono small-label">Division ${esc(div.number)}</div>
        <h3 class="card-title" style="margin-top: 2px;">${esc(div.title)}</h3>
        <p style="font-size: 8.2pt; color:#173F35; margin: 3px 0 5px 0;">${esc(div.description)}</p>
        <ul class="clean">
          ${div.services.map((s) => `<li>${esc(s)}</li>`).join('')}
        </ul>
        ${div.note ? `<div class="note-box" style="margin-top:6px; padding:5px 7px;">${esc(div.note)}</div>` : ''}
      </div>`
    ).join('')}
  </div>

  <div class="card-dark" style="margin-bottom: 10px;">
    <div class="mono small-label">${esc(INVESTMENT_GUIDANCE.eyebrow)}</div>
    <h3 class="card-title" style="font-size: 13pt; margin-top: 2px;">${esc(INVESTMENT_GUIDANCE.headline)}</h3>
    <div class="grid-2" style="gap: 5px; margin-top: 6px;">
      ${INVESTMENT_GUIDANCE.services
        .map((s) => `<div style="font-size: 8pt; color: #FFFFFF;">• ${esc(s)}</div>`)
        .join('')}
    </div>
    <p style="font-size: 7.6pt; color: #C2D6CD; margin: 8px 0 0 0;"><em>${esc(INVESTMENT_GUIDANCE.disclaimer)}</em></p>
  </div>

  <div class="grid-2">
    <div class="card-tint">
      <div class="mono small-label">Consultancy Asset Sector Practices (4 Sectors)</div>
      <table>
        <thead><tr><th>Sector</th><th>Property Types &amp; Services</th></tr></thead>
        <tbody>
          ${CONSULTANCY_ASSET_PRACTICES.map(
            (ap) =>
              `<tr><td><strong>${esc(ap.title)}</strong></td><td><strong>Types:</strong> ${esc(
                ap.propertyTypes.join(', ')
              )}<br/><strong>Scope:</strong> ${esc(ap.services.join(', '))}</td></tr>`
          ).join('')}
        </tbody>
      </table>
    </div>

    <div class="card">
      <div class="mono small-label">6-Stage Consultancy Process &amp; 5 Execution Pillars</div>
      <table>
        <tbody>
          ${CONSULTANCY_PROCESS_STEPS.map(
            (st) => `<tr><td class="mono">${esc(st.step)}</td><td><strong>${esc(st.title)}</strong></td><td>${esc(st.description)}</td></tr>`
          ).join('')}
        </tbody>
      </table>
      <div style="margin-top: 6px;">
        ${CONSULTANCY_EXECUTION_PILLARS.map(
          (p) => `<div style="font-size:7.9pt; margin-bottom:3px;"><strong>${esc(p.number)} · ${esc(p.title)}:</strong> ${esc(p.services.slice(0, 5).join(', '))}${p.note ? ` <em>(${esc(p.note)})</em>` : ''}</div>`
        ).join('')}
      </div>
    </div>
  </div>
</section>

<!-- ==================== PART 7: ASSET CATEGORIES, COMPARISON, LOCATIONS & CONTACT ==================== -->
<section class="section">
  <div class="sec-header">
    <div class="mono sec-kicker">Part VII · Coverage Across Asset Classes, Hyderabad Corridors &amp; Visitor Pathways</div>
    <h2 class="sec-title">COVERAGE ACROSS EVERY PROPERTY CATEGORY &amp; HYDERABAD MICRO-MARKET.</h2>
  </div>

  <div class="card-flow" style="margin-bottom: 10px;">
    <div class="mono small-label" style="break-after: avoid;">All 11 Asset Classes — Management vs Consultancy Scope</div>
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

  <div class="grid-3" style="margin-bottom: 10px;">
    ${ILLUSTRATIVE_COMPARISON_PROPERTIES.map(
      (cp) => `
      <div class="card-ivory">
        <div class="mono small-label">${esc(cp.label)}</div>
        <div class="card-title" style="font-size: 9.8pt; margin-top: 2px;">${esc(cp.category)}</div>
        <div style="font-size: 7.8pt; color:#173F35;">${esc(cp.locality)} · ${esc(cp.builtUpArea)}<br/>${esc(cp.configuration)}</div>
        <ul class="clean">
          ${cp.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
        </ul>
      </div>`
    ).join('')}
  </div>

  <div class="card" style="margin-bottom: 10px;">
    <div class="mono small-label">Active Hyderabad Micro-Markets (All 20 Covered Localities)</div>
    <p style="font-size: 8.1pt; color:#173F35; margin: 3px 0 6px 0;">${esc(HYDERABAD_LOCATIONS_DATA.intro)}</p>
    <div class="grid-4" style="gap: 5px;">
      ${HYDERABAD_LOCATIONS_DATA.localities
        .map(
          (loc) =>
            `<div style="border:1px solid rgba(23,63,53,0.25); padding:4px 6px; font-size:7.6pt;"><strong>${esc(loc.name)}</strong><br/><span class="mono" style="font-size:6.8pt; color:#173F35;">${esc(loc.corridor)}</span><br/>${esc(loc.character)}</div>`
        )
        .join('')}
    </div>
  </div>

  <div class="grid-2">
    <div class="card-tint">
      <div class="mono small-label">6 Visitor &amp; Engagement Pathways</div>
      ${VISITOR_JOURNEYS.map(
        (v) => `<div style="font-size:7.9pt; margin-top:4px;"><strong>${esc(v.audience)} (${esc(v.prompt)}):</strong> ${esc(v.description)}</div>`
      ).join('')}
    </div>
    <div class="card-dark">
      <div class="mono small-label">Real Estate Consultancy FAQs &amp; Direct Contact</div>
      ${CONSULTANCY_FAQS.map(
        (f) => `<div style="font-size:7.8pt; margin-top:4px;"><strong style="color:#FFFFFF;">${esc(f.q)}</strong> ${esc(f.a)}</div>`
      ).join('')}
      <div style="margin-top:8px; padding-top:6px; border-top:1px solid #265E50; font-size:8pt;">
        <strong>Direct Contact:</strong> ${esc(SITE_CONFIG.email)} · ${esc(publicWebsiteUrl)} · Hyderabad, Telangana, India
      </div>
    </div>
  </div>
</section>

</body>
</html>`;

const htmlOutPath = '/Users/chandu/.gemini/antigravity/brain/1003e914-7f17-480f-9e80-19c3f891041c/scratch/dossier.html';
fs.mkdirSync(path.dirname(htmlOutPath), { recursive: true });
fs.writeFileSync(htmlOutPath, html, 'utf8');
console.log('Generated dossier HTML:', htmlOutPath, Buffer.byteLength(html, 'utf8'), 'bytes');
