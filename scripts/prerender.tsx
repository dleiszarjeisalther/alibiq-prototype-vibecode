import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { renderToString } from 'react-dom/server';
import { loadEnv } from 'vite';
import App from '../src/App';
import {
  DEFAULT_SITE_URL,
  getCanonicalUrl,
  getStructuredData,
  INDEXABLE_SCREENS,
  normalizeSiteUrl,
  SEO_PAGES,
  SITE_NAME,
  SOCIAL_IMAGE_HEIGHT,
  SOCIAL_IMAGE_PATH,
  SOCIAL_IMAGE_WIDTH,
} from '../src/seo/routes';
import type { ScreenId } from '../src/types/alabiq';

const root = process.cwd();
const outputDirectory = path.join(root, 'dist');
const template = readFileSync(path.join(outputDirectory, 'index.html'), 'utf8');
const environment = loadEnv('production', root, '');
const configuredUrl = environment.VITE_SITE_URL;
const siteUrl = configuredUrl ? normalizeSiteUrl(configuredUrl) : DEFAULT_SITE_URL;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function createHeadMetadata(screen: ScreenId): string {
  const page = SEO_PAGES[screen];
  const canonicalUrl = getCanonicalUrl(siteUrl, screen);
  const imageUrl = new URL(SOCIAL_IMAGE_PATH, siteUrl).toString();
  const robots = page.indexable ? 'index, follow' : 'noindex, nofollow';
  const structuredData = getStructuredData(screen, siteUrl);
  const tags = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(imageUrl)}" />`,
    `<meta property="og:image:width" content="${SOCIAL_IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${SOCIAL_IMAGE_HEIGHT}" />`,
    `<meta property="og:image:alt" content="${SITE_NAME} delivery marketplace logo" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    '<meta property="og:locale" content="en_SA" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
  ];

  if (structuredData) {
    const jsonLd = JSON.stringify(structuredData).replace(/</g, '\\u003c');
    tags.push(
      `<script type="application/ld+json" data-alabiq-structured-data="true">${jsonLd}</script>`
    );
  }

  return `<!-- SEO_METADATA_START -->\n${tags.join('\n')}\n<!-- SEO_METADATA_END -->`;
}

function createPageHtml(screen: ScreenId): { filePath: string; html: string } {
  const page = SEO_PAGES[screen];
  const isPrerendered = INDEXABLE_SCREENS.includes(screen);
  const markup = isPrerendered
    ? renderToString(<App initialScreen={screen} />)
    : '';

  let html = template.replace(
    /<!-- SEO_METADATA_START -->[\s\S]*?<!-- SEO_METADATA_END -->/,
    createHeadMetadata(screen)
  );
  html = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);

  if (isPrerendered) {
    html = html.replace(
      '</body>',
      '<script>window.__ALABIQ_PRERENDERED__ = true;</script>\n</body>'
    );
  }

  const pageDirectory =
    page.path === '/' ? outputDirectory : path.join(outputDirectory, page.path.slice(1));
  mkdirSync(pageDirectory, { recursive: true });
  return {
    filePath: path.join(pageDirectory, 'index.html'),
    html,
  };
}

for (const screen of Object.keys(SEO_PAGES) as ScreenId[]) {
  const page = createPageHtml(screen);
  writeFileSync(page.filePath, page.html, 'utf8');
}
