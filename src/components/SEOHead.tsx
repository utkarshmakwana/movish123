import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SEOHeadProps {
  title: string;
  description: string;
  lang?: 'en' | 'gu';
  breadcrumbs?: BreadcrumbItem[];
  schemaType?: 'home' | 'contact' | 'service' | 'article' | 'faq' | 'generic';
  serviceName?: string;
  serviceArea?: string;
  articleMeta?: {
    headline: string;
    datePublished: string;
    dateModified: string;
  };
  faqs?: { q: string; a: string }[];
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrVal: string, content: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(id: string, rel: string, href: string, hreflang?: string) {
  let el = document.head.querySelector(`link[data-seo-id="${id}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('data-seo-id', id);
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SEOHead({
  title,
  description,
  lang = 'en',
  breadcrumbs,
  schemaType = 'generic',
  serviceName,
  serviceArea,
  articleMeta,
  faqs,
}: SEOHeadProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.lang = lang === 'gu' ? 'gu-IN' : 'en-IN';
    document.title = title;

    const normalizedPath = pathname.endsWith('/') ? pathname : `${pathname}/`;
    const baseEnPath = normalizedPath.startsWith('/gu/')
      ? normalizedPath.replace(/^\/gu/, '') || '/'
      : normalizedPath;
    const guPath = baseEnPath === '/' ? '/gu/' : `/gu${baseEnPath}`;

    const origin =
      typeof window !== 'undefined' && window.location.origin && !window.location.origin.includes('localhost')
        ? window.location.origin
        : SITE_CONFIG.domain;

    const canonicalUrl = `${origin}${normalizedPath}`;
    const enUrl = `${origin}${baseEnPath}`;
    const guUrl = `${origin}${guPath}`;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    upsertLink('canonical', 'canonical', canonicalUrl);
    upsertLink('hreflang-en', 'alternate', enUrl, 'en-IN');
    upsertLink('hreflang-gu', 'alternate', guUrl, 'gu-IN');
    upsertLink('hreflang-default', 'alternate', enUrl, 'x-default');

    // Structured data JSON-LD graph
    const graph: Record<string, unknown>[] = [];

    if (schemaType === 'home' || schemaType === 'contact') {
      graph.push({
        '@type': 'LocalBusiness',
        '@id': `${origin}/#localbusiness`,
        name: SITE_CONFIG.brandName,
        description:
          'Authorised Registered Vehicle Scrapping Facility (RVSF) in Ahmedabad serving Gujarat with instant scrap valuation, Certificate of Deposit, and Vahan RC deregistration.',
        url: origin,
        telephone: SITE_CONFIG.phoneRaw,
        email: SITE_CONFIG.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${SITE_CONFIG.address.line1}, ${SITE_CONFIG.address.area}`,
          addressLocality: SITE_CONFIG.address.city,
          addressRegion: SITE_CONFIG.address.state,
          postalCode: SITE_CONFIG.address.pincode,
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: SITE_CONFIG.address.coordinates.lat,
          longitude: SITE_CONFIG.address.coordinates.lng,
        },
        areaServed: [
          'Ahmedabad',
          'Gandhinagar',
          'Sanand',
          'Vadodara',
          'Surat',
          'Rajkot',
          'Gujarat',
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '19:00',
          },
        ],
      });
    }

    if (schemaType === 'service' && serviceName) {
      graph.push({
        '@type': 'Service',
        name: serviceName,
        provider: {
          '@type': 'LocalBusiness',
          name: SITE_CONFIG.brandName,
          telephone: SITE_CONFIG.phoneRaw,
        },
        areaServed: {
          '@type': 'Place',
          name: serviceArea || 'Gujarat, India',
        },
        description,
      });
    }

    if (schemaType === 'article' && articleMeta) {
      graph.push({
        '@type': 'Article',
        headline: articleMeta.headline,
        datePublished: articleMeta.datePublished,
        dateModified: articleMeta.dateModified,
        author: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.brandName,
        },
      });
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${origin}${crumb.path}`,
        })),
      });
    }

    if (faqs && faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.slice(0, 8).map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      });
    }

    const scriptId = 'movish-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, lang, pathname, breadcrumbs, schemaType, serviceName, serviceArea, articleMeta, faqs]);

  return null;
}
