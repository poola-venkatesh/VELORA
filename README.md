# VELORA — Shopping, Refined.

Curated lifestyle, technology, fashion, and accessories e-commerce storefront built with React, TypeScript, Vite, Tailwind CSS, Lucide React, and React Router.

## Brand Identity

- **Brand Name:** VELORA
- **Tagline:** Shopping, Refined.
- **Custom SVG Assets:** `/public/velora-logo.svg`, `/public/velora-icon.svg`, `/public/favicon.svg`, and `<VeloraLogo />`.
- *Note: VELORA is presented as a proposed brand identity showcase.*

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run typecheck
npm run build
```

## Deployment

Includes `vercel.json` (Vercel SPA rewrites + static image cache headers) and `public/_redirects` (Netlify / Cloudflare Pages SPA routing).

Deploy with Vercel CLI:

```bash
vercel --prod
```

## Demonstration Mode Transparency

- **Authentication:** Local demonstration mode (`src/services/authService.ts`) using Web Crypto SHA-256 salted password digests. Plaintext passwords are never stored in `localStorage`. Designed behind an `AuthProviderInterface` for seamless replacement with a production backend provider.
- **Checkout:** Generates local demonstration order previews without processing real payments.
