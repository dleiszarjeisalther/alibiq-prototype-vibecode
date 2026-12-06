import { useEffect, type FC } from 'react';
import type { ScreenId } from '../types/alabiq';
import {
  getCanonicalUrl,
  getStructuredData,
  SEO_PAGES,
  SITE_NAME,
  SOCIAL_IMAGE_HEIGHT,
  SOCIAL_IMAGE_PATH,
  SOCIAL_IMAGE_WIDTH,
} from './routes';

declare const __SITE_URL__: string;

function setMeta(selector: string, attributes: Record<string, string>): void {
  const existing = document.head.querySelectorAll<HTMLMetaElement>(selector);
  const meta = existing[0] || document.createElement('meta');
  existing.forEach((element, index) => {
    if (index > 0) element.remove();
  });
  Object.entries(attributes).forEach(([name, value]) => meta.setAttribute(name, value));
  if (!meta.isConnected) document.head.appendChild(meta);
}

export const SeoHead: FC<{ screen: ScreenId }> = ({ screen }) => {
  useEffect(() => {
    const page = SEO_PAGES[screen];
    const canonicalUrl = getCanonicalUrl(__SITE_URL__, screen);
    const imageUrl = new URL(SOCIAL_IMAGE_PATH, __SITE_URL__).toString();

    document.title = page.title;
    setMeta('meta[name="description"]', { name: 'description', content: page.description });
    setMeta('meta[name="robots"]', {
      name: 'robots',
      content: page.indexable ? 'index, follow' : 'noindex, nofollow',
    });
    setMeta('meta[property="og:title"]', { property: 'og:title', content: page.title });
    setMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: page.description,
    });
    setMeta('meta[property="og:image"]', { property: 'og:image', content: imageUrl });
    setMeta('meta[property="og:image:width"]', {
      property: 'og:image:width',
      content: String(SOCIAL_IMAGE_WIDTH),
    });
    setMeta('meta[property="og:image:height"]', {
      property: 'og:image:height',
      content: String(SOCIAL_IMAGE_HEIGHT),
    });
    setMeta('meta[property="og:image:alt"]', {
      property: 'og:image:alt',
      content: `${SITE_NAME} delivery marketplace logo`,
    });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    setMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    setMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: SITE_NAME });
    setMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'en_SA' });
    setMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: page.title });
    setMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: page.description,
    });
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: imageUrl });

    const canonicalLinks = document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
    const canonicalLink = canonicalLinks[0] || document.createElement('link');
    canonicalLinks.forEach((element, index) => {
      if (index > 0) element.remove();
    });
    canonicalLink.rel = 'canonical';
    canonicalLink.href = canonicalUrl;
    if (!canonicalLink.isConnected) document.head.appendChild(canonicalLink);

    const structuredData = getStructuredData(screen, __SITE_URL__);
    let jsonLd = document.head.querySelector<HTMLScriptElement>(
      'script[data-alabiq-structured-data]'
    );
    if (!structuredData) {
      jsonLd?.remove();
      return;
    }

    if (!jsonLd) {
      jsonLd = document.createElement('script');
      jsonLd.type = 'application/ld+json';
      jsonLd.dataset.alabiqStructuredData = 'true';
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = JSON.stringify(structuredData).replace(/</g, '\\u003c');
  }, [screen]);

  return null;
};
