import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const baseIndexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseIndexPath)) {
  console.error('dist/index.html not found; skipping SEO route generation.');
  process.exit(1);
}

const SITE_URL = 'https://sdconsulting.in';
const baseHtml = fs.readFileSync(baseIndexPath, 'utf8');
const isGhPages = process.env.GITHUB_PAGES === 'true' || process.argv.includes('--gh-pages');

const ROUTE_SEO = [
  {
    route: 'about',
    title: 'About SD Consulting | Supervised Property Stewardship — Hyderabad',
    description:
      'Learn about SD Consulting in Hyderabad—a trusted property management & consultancy sole proprietorship offering tension-free ownership through security, transparency, and end-to-end care.',
    canonical: `${SITE_URL}/about`,
    crumbName: 'About SD Consulting',
    schemaType: 'AboutPage',
  },
  {
    route: 'property-management',
    title: 'Property Management Services in Hyderabad | NRI & Owner Care — SD Consulting',
    description:
      'End-to-end property management in Hyderabad for apartments, villas, commercial spaces, industrial sheds, plots & NRI owners—inspections, tenants, and rent ledgers.',
    canonical: `${SITE_URL}/property-management`,
    crumbName: 'Property Management',
    schemaType: 'WebPage',
    faqs: [
      {
        question: 'How does SD Consulting coordinate property maintenance for NRI owners in Hyderabad?',
        answer:
          'Once you register your property and sign the management agreement, SD Consulting handles all repairs and preventive upkeep end-to-end. Our staff inspect the issue, audit fair estimates, supervise vetted local vendors manually, and share before-and-after photographic proof with clean invoices—so you stay completely tension-free.',
      },
      {
        question: 'How does SD Consulting handle rent collection, security deposits, and overall property care?',
        answer:
          'Everything starts by registering with SD Consulting and signing a clear management agreement. From start to end, SD Consulting handles everything hassle-free—collecting and maintaining monthly rents, holding and managing security deposits, coordinating tenants, utilities, and upkeep, and transferring reconciled net settlements to the owner every month.',
      },
      {
        question: 'Which types of properties are covered under property management?',
        answer:
          'SD Consulting manages apartments, villas, independent houses, offices, retail shops, warehouses, industrial sheds, and open land or plotted parcels across Hyderabad.',
      },
      {
        question: 'Which areas in Hyderabad does SD Consulting service?',
        answer:
          'Active field supervision spans 20 key localities across five Hyderabad corridors—including Gachibowli, Financial District, Kokapet, HITEC City, Jubilee Hills, Banjara Hills, Kompally, Uppal, and Shamshabad.',
      },
    ],
  },
  {
    route: 'real-estate-consultancy',
    title: 'Real Estate Consultancy in Hyderabad | Buying, Selling & Leasing — SD Consulting',
    description:
      'Structured property buying advisory, selling coordination, rental consultancy, and NRI transaction guidance across residential, commercial, industrial, and land assets in Hyderabad.',
    canonical: `${SITE_URL}/real-estate-consultancy`,
    crumbName: 'Real Estate Consultancy',
    schemaType: 'WebPage',
    faqs: [
      {
        question: 'What does SD Consulting cover under Real Estate Consultancy in Hyderabad?',
        answer:
          'Advisory covers requirement-led property buying support, owner-side selling coordination, residential and commercial rental consultancy, site walkthroughs, and multi-factor property shortlisting across Hyderabad.',
      },
      {
        question: 'Does SD Consulting advise across residential, commercial, industrial, and land plots?',
        answer:
          'Yes. Consultancy mandates span gated community apartments, villas, office floorplates, retail units, industrial sheds/warehouses, and residential or commercial open plots across 20 Hyderabad localities.',
      },
      {
        question: 'Can overseas NRI buyers or sellers coordinate shortlisting remotely?',
        answer:
          'Yes. SD Consulting prepares curated shortlists, arranges accompanied site visits or video walkthroughs with condition notes, and coordinates documentation readiness across US, UK, Gulf, and APAC time zones.',
      },
      {
        question: 'How is Consultancy different from legal title advice or financial guarantees?',
        answer:
          'SD Consulting provides structured market evaluation, property comparison, walkthroughs, and transaction coordination without making exaggerated return claims or substituting independent legal title opinions.',
      },
    ],
  },
  {
    route: 'locations',
    title: 'Hyderabad Property Management Areas & 5 Growth Corridors | SD Consulting',
    description:
      'On-ground property management and real estate advisory across 20 Hyderabad localities including Gachibowli, Financial District, Kokapet, Jubilee Hills, Banjara Hills & Kompally.',
    canonical: `${SITE_URL}/locations`,
    crumbName: 'Hyderabad Locations',
    schemaType: 'CollectionPage',
  },
  {
    route: 'contact',
    title: 'Contact SD Consulting Hyderabad | Property Management & Advisory Intake',
    description:
      'Submit a sector-tuned enquiry for General Consultation, Property Management Studio, or Real Estate Consultancy in Hyderabad—dispatched directly to SD Consulting.',
    canonical: `${SITE_URL}/contact`,
    crumbName: 'Contact',
    schemaType: 'ContactPage',
  },
  {
    route: 'our-approach',
    title: 'Company Dossier & Approach | SD Consulting — Hyderabad',
    description:
      'Explore SD Consulting’s supervised property stewardship framework and downloadable Company Dossier in Hyderabad.',
    canonical: `${SITE_URL}/about`,
    crumbName: 'About SD Consulting',
    schemaType: 'AboutPage',
  },
  {
    route: 'property-categories',
    title: 'Covered Property Categories in Hyderabad | SD Consulting',
    description:
      'Property management coverage across apartments, villas, commercial offices, retail spaces, industrial facilities, and open land plots in Hyderabad.',
    canonical: `${SITE_URL}/property-management`,
    crumbName: 'Property Management',
    schemaType: 'WebPage',
  },
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function escapeText(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildRouteHtml(entry) {
  let html = baseHtml;
  const safeTitleText = escapeText(entry.title);
  const safeTitleAttr = escapeAttr(entry.title);
  const safeDescAttr = escapeAttr(entry.description);
  const safeCanonical = escapeAttr(entry.canonical);

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitleText}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  );

  const graph = [
    {
      '@type': entry.schemaType,
      '@id': `${entry.canonical}#webpage`,
      url: entry.canonical,
      name: entry.title,
      description: entry.description,
      isPartOf: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: entry.crumbName, item: entry.canonical },
      ],
    },
  ];

  if (entry.faqs && entry.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: entry.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  const routeLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });

  html = html.replace(
    '</head>',
    `    <script id="sd-route-jsonld" type="application/ld+json">${routeLd}</script>\n  </head>`
  );

  return html;
}

// Always write flat Apache-friendly /seo-routes/<route>.html files (used by Hostinger .htaccess)
const seoRoutesDir = path.join(distDir, 'seo-routes');
fs.mkdirSync(seoRoutesDir, { recursive: true });

for (const entry of ROUTE_SEO) {
  const html = buildRouteHtml(entry);
  fs.writeFileSync(path.join(seoRoutesDir, `${entry.route}.html`), html, 'utf8');

  if (isGhPages) {
    const ghRouteDir = path.join(distDir, entry.route);
    fs.mkdirSync(ghRouteDir, { recursive: true });
    fs.writeFileSync(path.join(ghRouteDir, 'index.html'), html, 'utf8');
  }
}

if (isGhPages) {
  fs.copyFileSync(baseIndexPath, path.join(distDir, '404.html'));
}

console.log(
  `Generated ${ROUTE_SEO.length} Hostinger /seo-routes/*.html files${
    isGhPages ? ' + GitHub Pages route directories & 404.html' : ''
  }.`
);
