# Alabiq

Alabiq is a React/Vite marketplace for food, local stores, and airport pick & drop in Saudi Arabia.

## Run locally

Prerequisite: Node.js.

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and set `VITE_SITE_URL` to the public site origin before building for deployment.
3. Start the development server: `npm run dev`

The development server is available at http://localhost:3000.

## SEO and deployment

The public landing, about, and how-it-works pages are prerendered during `npm run build`.
The build also creates `sitemap.xml`, `robots.txt`, and `llms.txt`. Account, checkout,
order, and rider screens use `noindex, nofollow` and are excluded from the sitemap.

Set `VITE_SITE_URL` to the exact production origin (for example, `https://alabiq.sa`)
before building. Static hosting must serve the generated directory routes and return a
real 404 response for unknown paths; redirect aliases to their canonical trailing-slash
URLs at the hosting layer.

Build and preview the production output with `npm run build` and `npm run preview`.
