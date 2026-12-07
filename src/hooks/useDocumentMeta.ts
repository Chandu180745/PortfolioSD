import { useEffect } from 'react';
import { SITE_CONFIG } from '@/config/site';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface FaqSchemaItem {
  question: string;
  answer: string;
}

interface DocumentMetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string;
  breadcrumbs?: BreadcrumbItem[];
  schemaType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'ServicePage';
  faqs?: readonly FaqSchemaItem[];
}

export function useDocumentMeta({
  title,
  description,
  canonicalPath = '/',
  keywords,
  breadcrumbs,
  schemaType = 'WebPage',
  faqs,
}: DocumentMetaOptions): void {
  useEffect(() => {
    document.title = title;

    const cleanCanonicalPath = canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_CONFIG.siteUrl}${cleanCanonicalPath}`;
    const ogImageUrl = `${SITE_CONFIG.siteUrl}/og-cover.jpg`;

    const updateMeta = (
      selector: string,
      attribute: 'name' | 'property',
      key: string,
      content: string
    ) => {
      let meta = document.querySelector<HTMLMetaElement>(selector);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, key);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    updateMeta('meta[name="description"]', 'name', 'description', description);
    if (keywords) {
      updateMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
    }
    updateMeta('meta[property="og:title"]', 'property', 'og:title', title);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', description);
    updateMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    updateMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
    updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    updateMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);

    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);

    // Update structured WebPage + BreadcrumbList JSON-LD for current route
    let jsonLdScript = document.getElementById('sd-route-jsonld') as HTMLScriptElement | null;
    if (!jsonLdScript) {
      jsonLdScript = document.createElement('script');
      jsonLdScript.id = 'sd-route-jsonld';
      jsonLdScript.type = 'application/ld+json';
      document.head.appendChild(jsonLdScript);
    }

    const trail: BreadcrumbItem[] =
      breadcrumbs && breadcrumbs.length > 0
        ? breadcrumbs
        : [
            { name: 'Home', path: '/' },
            ...(cleanCanonicalPath !== '/' ? [{ name: title.split('|')[0].trim(), path: cleanCanonicalPath }] : []),
          ];

    const graph: Record<string, unknown>[] = [
      {
        '@type': schemaType === 'ServicePage' ? 'WebPage' : schemaType,
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        isPartOf: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${SITE_CONFIG.siteUrl}${crumb.path === '/' ? '/' : crumb.path.replace(/\/+$/, '')}`,
        })),
      },
    ];

    if (schemaType === 'ServicePage') {
      graph.push({
        '@type': 'Service',
        name: title.split('|')[0].trim(),
        description,
        provider: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
        areaServed: {
          '@type': 'City',
          name: 'Hyderabad',
        },
        url: canonicalUrl,
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    jsonLdScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, canonicalPath, keywords, breadcrumbs, schemaType, faqs]);
}
