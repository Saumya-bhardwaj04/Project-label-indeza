# Label Indeza Frontend

Production-ready React + TypeScript + Vite storefront.

## Requirements

- Node.js 20+
- npm 10+

## Local Development

1. Install dependencies:

   npm install

2. Create environment file:

   Copy .env.example to .env and set your values.

3. Start development server:

   npm run dev

## Production Checks

- Lint + type/build check:

  npm run check

- Build only:

  npm run build

- Preview production build:

  npm run preview

## Deployment Recommendation

Use Vercel (recommended) instead of GitHub Pages for this project.

### Why Vercel is better for your case

- You plan to add backend later.
- Vercel supports frontend + backend APIs in one platform (serverless/edge functions).
- Better support for SPA routing and environment variables.
- Easier CI/CD from Git branches.

### Why not GitHub Pages (for this project)

- GitHub Pages is static hosting only.
- No built-in backend execution.
- More limitations for dynamic API evolution and environment management.

## Vercel Setup

1. Push this repo to GitHub.
2. Import repo in Vercel.
3. Vercel auto-detects Vite.
4. Keep defaults:
   - Build Command: npm run build
   - Output Directory: dist
5. Add environment variables from .env.example.
6. Deploy.

Note: vercel.json is already configured for SPA route rewrites and cache/security headers.

## Backend Later (Suggested Path)

- Phase 1: Keep frontend on Vercel and point VITE_API_BASE_URL to your external backend.
- Phase 2: Move lightweight endpoints to Vercel Functions if needed.
- Phase 3: Keep heavy backend services on a dedicated backend platform and continue using Vercel for web delivery.
