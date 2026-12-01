# pinakaplay

Websites for **Pinaka Play**, the umbrella brand of Pinaka Intelligence (the parent company, shown in every footer).

One Next.js app serves five sites:

| Site | Production address | Local path |
| --- | --- | --- |
| Pinaka Play (group) | `pinakaplay.cloud` | `/` |
| Pinaka Labs (incl. Launchpad) | `labs.pinakaplay.cloud` | `/labs` |
| Pinaka Shop | `shop.pinakaplay.cloud` | `/shop` |
| Pinaka Studio | `studio.pinakaplay.cloud` | `/studio` |
| Pinaka Books | `books.pinakaplay.cloud` | `/books` |

## Stack

- Next.js 16 (App Router, all pages statically generated) + React 19
- Tailwind CSS 4 — design tokens live in `src/app/globals.css` (`@theme`)
- Fonts: Geist (headings, UI, numbers) and Inter (body), self-hosted via npm
- Icons: Lucide
- Photos: Pexels (Pexels licence), stored in `public/media/pexels/` as WebP at 600/1200/1800 px — IDs in `src/content/images.ts`, attribution in `CREDITS.md`, `npm run media:fetch` re-downloads them

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000, sites at /labs, /shop, /studio, /books
npm run build && npm start
npm run typecheck    # tsc --noEmit
npm run build:static # static export in out/, needs no shell-specific env syntax
```

## How it's organised

```
src/
  app/                  routes: / and /[page] (group), /labs, /shop, /studio, /books (+ [...slug])
  proxy.ts              subdomain routing: labs.pinakaplay.cloud/erp → /labs/erp, short-address redirects
  content/              ALL copy lives here — one file per site (group, labs, shop, studio, books)
  content/extras.ts     photos, floating objects, flow diagrams, industries and spotlights per site
  content/images.ts     Pexels photo IDs and alt text
  components/
    layout/             group switcher, announcement bar, nav, footer
    sections/home.tsx   homepage sections (hero, marquee, pillars, diagram, steps, proof, FAQ, trust, CTA)
    sections/blocks.tsx inner-page blocks (features, table, pricing, form, stages, samples, …)
    sections/visuals.tsx photo collage, business bento, animated flow, industries grid, spotlight, cross-sell
    motion/             animated hero card, scroll-pinned problem story, auto-advancing tabs, reveals
    forms/              lead forms
  lib/sites.ts          site names, accents, navigation, link helper
```

To change words, edit `src/content/<site>.ts`. To add an inner page, add an entry to that site's `pages` array — the route is generated automatically.

## Deploy on GitHub Pages (preview, no subdomains)

The workflow in `.github/workflows/pages.yml` builds a static copy of every page and publishes it on each push to `main`.

1. One-time: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (or run the workflow from the Actions tab).
3. The site appears at **https://pinakacom.github.io/pinakaplay/** — group home at `/`, then `/labs/`, `/shop/`, `/studio/`, `/books/`.

Optional repo variables (Settings → Secrets and variables → Actions → Variables): `CONTACT_EMAIL`, `FORM_ENDPOINT`, `LEGAL_NAME`.

GitHub Pages serves one domain and plain files, so the `labs.` / `shop.` subdomains and the short redirects in `proxy.ts` don't run there. GitHub also says Pages isn't meant to run a commercial business site, so treat it as a preview and use Vercel for the real launch.

Build the same static copy locally with `npm run build:static` (output in `out/`; set `NEXT_PUBLIC_BASE_PATH=/pinakaplay` to match GitHub Pages).

Because the preview is a sub-path on someone else's domain, `app/robots.ts` writes `Disallow: /` whenever `NEXT_PUBLIC_BASE_PATH` is set — the preview never competes with the real domain in search results.

## Checks

`.github/workflows/ci.yml` runs on every PR and on `main`: `npm run typecheck`, `npm run build`, and `npm run build:static`. A failing build never reaches the deploy workflow by accident, but `main` is currently unprotected — enable branch protection so CI has to pass before merge.

There is no ESLint config. `eslint-config-next` pulls in `typescript-eslint`, which **throws on import for TypeScript 7** (its peer range stops at `<6.1.0`), and the plugin set that would work with ESLint 10 caps at ESLint 9. Linting is blocked until typescript-eslint supports TS 7; `npm run typecheck` plus the build are the safety net until then.

## Deploy (Vercel recommended)

1. Import the repo into Vercel (framework: Next.js).
2. Environment variables (see `.env.example`):
   - `NEXT_PUBLIC_SUBDOMAINS=true`
   - `NEXT_PUBLIC_BASE_DOMAIN=pinakaplay.cloud`
   - `NEXT_PUBLIC_CONTACT_EMAIL=hello@pinakaplay.cloud`
   - `NEXT_PUBLIC_LEGAL_NAME=` and `NEXT_PUBLIC_REGISTERED_ADDRESS=` (parent company details in the footer)
   - `NEXT_PUBLIC_FORM_ENDPOINT=` (optional — e.g. a Formspree or HubSpot form URL; without it, forms open an email draft)
3. Add domains to the project: `pinakaplay.cloud`, `www.pinakaplay.cloud`, `labs.`, `shop.`, `studio.`, `books.` and the short addresses `gcc.`, `launchpad.`, `tech.`, `commerce.`, `marketing.`, `cfo.` (or one wildcard `*.pinakaplay.cloud`).
4. Point DNS at Vercel as it instructs.

Do **not** host merchant storefronts on this project — they belong on a separate `*.store.pinakaplay.cloud` setup (see the domain plan).

`proxy.ts` handles:
- `labs.pinakaplay.cloud/x` → serves `/labs/x` (same for shop, studio, books)
- `pinakaplay.cloud/labs/x` → 301 to `labs.pinakaplay.cloud/x`
- `gcc.` and `launchpad.` → Labs `/launchpad`; `tech.` → Labs; `commerce.` → Shop; `marketing.` → Studio; `cfo.` → Books `/virtual-cfo`
- `labs.…/gcc` and `labs.…/ai-team` → `/launchpad`

## Before launch — fill in

- [x] Registered office address (footer)
- [ ] Legal company name of Pinaka Intelligence (footer, `NEXT_PUBLIC_LEGAL_NAME`)
- [ ] Swap stock photos for real team and product photos when available
- [ ] Prices (pricing pages currently say "Launch pricing" / "Custom quote")
- [ ] More leadership profiles on `/about` (founder is listed)
- [ ] Integration status on Shop `/integrations` (all marked "Coming soon")
- [ ] "Tools we work with" lists in each site's `marquee` — keep only true ones
- [ ] Contact email and a form endpoint
- [ ] Privacy policy and terms, reviewed by a lawyer
- [ ] Phase 2: swap `/founding-clients`, `/playbooks`, `/early-access`, `/samples` for case studies

Phase 1 rule: no invented numbers, logos or testimonials. Every sample, dummy report and concept creative is labelled.
