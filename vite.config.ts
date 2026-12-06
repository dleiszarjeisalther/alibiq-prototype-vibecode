import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'node:url';
import {defineConfig, loadEnv, type Plugin} from 'vite';
import {
  DEFAULT_SITE_URL,
  getPathForScreen,
  getScreenForPath,
  INDEXABLE_SCREENS,
  normalizeSiteUrl,
  SEO_PAGES,
} from './src/seo/routes.ts';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function createDiscoveryFiles(siteUrl: string): Record<string, string> {
  const publicPages = INDEXABLE_SCREENS.map((screen) => {
    const page = SEO_PAGES[screen];
    return {
      url: new URL(page.path, siteUrl).toString(),
      title: page.title,
      description: page.description,
    };
  });
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...publicPages.map(({url}) => `  <url><loc>${escapeXml(url)}</loc></url>`),
    '</urlset>',
  ].join('\n');
  const llms = [
    '# Alabiq',
    '',
    '> Alabiq is a marketplace for food, local stores, and airport pick & drop in Saudi Arabia.',
    '',
    '## Public pages',
    ...publicPages.map(
      ({url, title, description}) => `- [${title}](${url}): ${description}`
    ),
    '',
    '## Business information',
    '- Service area described on the website: Saudi Arabia.',
    '- The website describes transparent Saudi Riyal pricing and live delivery tracking.',
    '- Airport options include DMM, RUH, and JED.',
    '',
  ].join('\n');

  return {
    '/robots.txt': `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
    '/sitemap.xml': sitemap,
    '/llms.txt': llms,
  };
}

function create404Page(siteUrl: string): string {
  return [
    '<!doctype html>',
    '<html lang="en">',
    '  <head>',
    '    <meta charset="UTF-8" />',
    '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
    '    <meta name="robots" content="noindex, nofollow" />',
    '    <title>Page not found | Alabiq</title>',
    '  </head>',
    '  <body>',
    '    <main>',
    '      <h1>Page not found</h1>',
    '      <p>The page you requested does not exist.</p>',
    `      <a href="${siteUrl}/">Return to Alabiq</a>`,
    '    </main>',
    '  </body>',
    '</html>',
  ].join('\n');
}

function seoRequestMiddleware(
  files: Record<string, string>,
  notFoundHtml: string
): (
  request: import('node:http').IncomingMessage,
  response: import('node:http').ServerResponse,
  next: (error?: Error) => void
) => void {
  return (request, response, next) => {
    const requestUrl = new URL(request.url || '/', 'http://localhost');
    const requestPath = requestUrl.pathname;
    const content = files[requestPath];
    if (content !== undefined) {
      response.statusCode = 200;
      response.setHeader(
        'Content-Type',
        requestPath === '/sitemap.xml'
          ? 'application/xml; charset=utf-8'
          : 'text/plain; charset=utf-8'
      );
      response.end(content);
      return;
    }

    const screen = getScreenForPath(requestPath);
    if (screen) {
      const canonicalPath = getPathForScreen(screen);
      if (requestPath !== canonicalPath) {
        response.statusCode = 301;
        response.setHeader('Location', `${canonicalPath}${requestUrl.search}`);
        response.end();
        return;
      }
      next();
      return;
    }

    if (
      requestPath.startsWith('/@') ||
      requestPath.startsWith('/src/') ||
      requestPath.startsWith('/node_modules/') ||
      path.extname(requestPath) ||
      !request.headers.accept?.includes('text/html')
    ) {
      next();
      return;
    }

    response.statusCode = 404;
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    response.end(notFoundHtml);
  };
}

function seoDiscoveryPlugin(siteUrl: string): Plugin {
  const files = createDiscoveryFiles(siteUrl);
  const notFoundHtml = create404Page(siteUrl);
  const middleware = seoRequestMiddleware(files, notFoundHtml);
  return {
    name: 'alabiq-seo-discovery',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
    generateBundle() {
      Object.entries(files).forEach(([requestPath, source]) => {
        this.emitFile({
          type: 'asset',
          fileName: requestPath.slice(1),
          source,
        });
      });
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: notFoundHtml,
      });
    },
  };
}

export default defineConfig(({mode}) => {
  const environment = loadEnv(mode, process.cwd(), '');
  const configuredSiteUrl = environment.VITE_SITE_URL || DEFAULT_SITE_URL;
  const siteUrl = normalizeSiteUrl(configuredSiteUrl);

  return {
    plugins: [
      seoDiscoveryPlugin(siteUrl),
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(projectRoot, 'dist');
          const srcAssets = path.resolve(projectRoot, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    define: {
      __SITE_URL__: JSON.stringify(siteUrl),
    },
    resolve: {
      alias: {
        '@': projectRoot,
      },
    },
  };
});
