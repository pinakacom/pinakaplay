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

## Deploy — GitHub Pages on pinakaplay.cloud

Production is GitHub Pages. `.github/workflows/pages.yml` builds the static export and publishes it on every push to `main`.

**One-time setup** — order matters: the Worker and the proxied subdomain records must exist **before**
the first deploy, because the build links every business site to its subdomain. Merging first leaves
every internal link pointing at a host that does not answer yet.

0. **Deploy the Worker**: `cd cloudflare/worker && npx wrangler deploy`, then add the four proxied
   records from `cloudflare/README.md` and import `cloudflare/redirects.csv`.
1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. **Settings → Pages → Custom domain: `pinakaplay.cloud`**, then tick *Enforce HTTPS*. GitHub provisions the certificate; it can take a few minutes to an hour.
3. **DNS in Cloudflare** — the zone is already there (`jillian.ns` / `odin.ns`). Point the apex at GitHub Pages and keep the records **DNS only** for the first deploy; the certificate is more reliable that way. Full runbook, including the proxied setup, short redirects and headers: `cloudflare/README.md`.

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153` · `.109.153` · `.110.153` · `.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` (through `::8003::153`) |

   Remove the old `A @ → 2.57.91.91` (a Hostinger parked page) and leave `www` unset until the
   apex works.

   `public/CNAME` pins the domain inside the build, so a deploy cannot silently fall back to `pinakacom.github.io`.

**Repo variables** (Settings → Secrets and variables → Actions → Variables): `CONTACT_EMAIL`, `FORM_ENDPOINT`, `LEGAL_NAME`, `REGISTERED_ADDRESS`.

**Preview the exact production output locally:** `npm run build:static && npx serve out` — no `NEXT_PUBLIC_BASE_PATH`, because the custom domain serves from the root.

### How the subdomains work

GitHub Pages serves one domain per repository, so `labs.` / `shop.` / `studio.` / `books.` are
served by the Cloudflare Worker in `cloudflare/worker/`. It rewrites the host to the matching path
on the apex (`labs.pinakaplay.cloud/erp` → `pinakaplay.cloud/labs/erp/`) and rewrites redirects
back onto the subdomain. The apex paths 301 to the subdomains, so each page has one canonical URL.

Still not available on this host:

| Not available | Instead |
|---|---|
| `app.shop.`, `docs.shop.`, `*.store.` | separate applications, separate deployments |
| Custom response headers (HSTS, `nosniff`, CSP) | set them at Cloudflare — `cloudflare/README.md` |
| `src/proxy.ts` middleware | never executed; the Worker does the routing |

The zone is already on Cloudflare (`jillian.ns` / `odin.ns`). `cloudflare/README.md` has the
records, the redirect rules and the order to do them in.

### Branding across five domains

The apex is branded **Pinaka Play**. Each subdomain keeps its own brand — `labs.` is **Pinaka Labs**, `shop.` **Pinaka Shop**, `studio.` **Pinaka Studio**, `books.` **Pinaka Books** — with its own nav, accent colour, page titles, social card, sitemap, and a "by Pinaka Intelligence" line under the shared mark.

Each site publishes its own `sitemap.xml` because a sitemap may only list URLs on its own host; `robots.txt` lists all five.

Do **not** host merchant storefronts on this project — they belong on a separate `*.store.pinakaplay.cloud` setup.

## Checks

`.github/workflows/ci.yml` runs on every PR and on `main`: `npm run typecheck`, `npm run build`, and `npm run build:static`. `main` is currently unprotected — enable branch protection so CI has to pass before merge, since a push to `main` deploys straight to production.

There is no ESLint config. `eslint-config-next` pulls in `typescript-eslint`, which **throws on import for TypeScript 7** (its peer range stops at `<6.1.0`), and the plugin set that would work with ESLint 10 caps at ESLint 9. Linting is blocked until typescript-eslint supports TS 7; `npm run typecheck` plus the build are the safety net until then.

## Alternative: Vercel

The code still supports the subdomain architecture, but nothing here needs it to launch:

1. Import the repo into Vercel (framework: Next.js).
2. Environment variables (see `.env.example`): `NEXT_PUBLIC_SUBDOMAINS=true`, `NEXT_PUBLIC_BASE_DOMAIN=pinakaplay.cloud`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LEGAL_NAME`, `NEXT_PUBLIC_REGISTERED_ADDRESS`, optionally `NEXT_PUBLIC_FORM_ENDPOINT`.
3. Add `pinakaplay.cloud`, `www.`, `labs.`, `shop.`, `studio.`, `books.` and the short addresses (`gcc.`, `launchpad.`, `tech.`, `commerce.`, `marketing.`, `cfo.`) or one wildcard.
4. Point DNS at Vercel as it instructs. Only then does `proxy.ts` run, and only there do the security headers in `next.config.ts` apply.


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
