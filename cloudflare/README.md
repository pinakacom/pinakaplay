# Cloudflare runbook — pinakaplay.cloud

Zone is already on Cloudflare (`jillian.ns.cloudflare.com`, `odin.ns.cloudflare.com`).

> **Deployed state (2026-12-01).** The apex is **proxied** and SSL mode is **Full**, so Cloudflare
> terminates TLS with its own certificate. This was necessary because GitHub's certificate for
> `pinakaplay.cloud` was never issued — GitHub served its default `github.io` cert, every browser
> showed "Not secure", and the subdomain Worker (which fetches the apex over HTTPS) returned 526.
>
> Proxying fixed all three at once: valid TLS at the edge, the Worker could reach the origin, and
> the apex path redirect rules started firing. `github.com`'s own Pages certificate is therefore
> irrelevant to visitors.
>
> Upgrade path: if GitHub ever issues its certificate, switch SSL mode to **Full (strict)** so the
> edge validates the origin. Do **not** enable GitHub's *Enforce HTTPS* while proxied — Cloudflare
> already talks HTTPS to the origin, and turning it on only adds a redirect hop that can loop if
> the mode is ever set to Flexible.

**State when this was written (verified by DNS + HTTP, 2026-12-01):**

| Record | Value | What it is |
|---|---|---|
| `A @` | `2.57.91.91` | Hostinger — currently serving a **parked domain page** ("Parked Domain name on Hostinger DNS system") |
| `CNAME www` | `pinakaplay.cloud` | follows the apex |
| `MX` | none | no mail on the domain yet |
| `TXT` | none | no SPF / DKIM / DMARC yet |

Nothing is live and no email exists, so repointing the apex breaks nothing. Do the email setup
(SPF/DKIM/DMARC) separately, before you start sending from `@pinakaplay.cloud`.

---

## Phase 1 — get GitHub Pages live (grey cloud)

Point the apex at GitHub Pages and keep Cloudflare **out of the path** (grey cloud, "DNS only").
GitHub then issues and renews its own certificate, which is the least fragile setup.

| Type | Name | Content | Proxy |
|---|---|---|---|
| A | `@` | `185.199.108.153` | DNS only |
| A | `@` | `185.199.109.153` | DNS only |
| A | `@` | `185.199.110.153` | DNS only |
| A | `@` | `185.199.111.153` | DNS only |
| AAAA | `@` | `2606:50c0:8000::153` | DNS only |
| AAAA | `@` | `2606:50c0:8001::153` | DNS only |
| AAAA | `@` | `2606:50c0:8002::153` | DNS only |
| AAAA | `@` | `2606:50c0:8003::153` | DNS only |

Delete the old `A @ → 2.57.91.91` and the `CNAME www` first. Leave `www` unset until Phase 2 —
a `www` record pointing at GitHub while only the apex is the custom domain just produces a
certificate error.

Then: GitHub → Settings → Pages → Custom domain `pinakaplay.cloud` → wait for the certificate →
**Enforce HTTPS**.

If you have CAA records anywhere, they must allow `letsencrypt.org` and `digicert.com`, or
GitHub cannot issue.

---

## Phase 2 — proxy through Cloudflare

Switch the records to **Proxied** only when you want the things GitHub cannot do: short
redirects, response headers, and (optionally) subdomains. All of them require Cloudflare to sit
in front — grey cloud bypasses every rule below.

**Settings that matter, in this order:**

1. **SSL/TLS → Overview → Full (strict).** Never `Flexible` — Cloudflare would talk HTTP to
   GitHub and you get a redirect loop.
2. **SSL/TLS → Edge Certificates → Always Use HTTPS: on.**
3. **Minimum TLS Version: 1.2.**
4. Keep GitHub's *Enforce HTTPS* on as well.

If GitHub's certificate stops renewing after you proxy, set the apex records back to DNS only
for an hour, let GitHub reissue, then re-proxy. That is the known failure mode of this pairing.

### Short addresses

These are **already deployed** through the API, not left for you to import — the zone has 10
dynamic redirect rules, which is the Free plan maximum. `cloudflare/redirects.csv` is the
reference copy of that set, not the source of truth.

| Host | Goes to |
|---|---|
| `www.` | apex, same path |
| `gcc.` | `labs.pinakaplay.cloud/launchpad/` |
| `tech.` | `labs.pinakaplay.cloud/` |
| `commerce.` | `shop.pinakaplay.cloud/` |
| `marketing.` | `studio.pinakaplay.cloud/` |
| `cfo.` | `books.pinakaplay.cloud/virtual-cfo/` |
| apex `/labs`, `/shop`, `/studio`, `/books` | the matching subdomain, path preserved |

Two things that cost time to discover:

**The 10-rule cap is real.** The Free plan allows 10 dynamic redirect rules and the API rejects
the 11th with `20083`. That is why `launchpad.pinakaplay.cloud` is not a redirect — it was
duplicating `gcc.`. If you need it, one of the others has to go.

**Rules apply to Worker subrequests.** The Worker fetches `pinakaplay.cloud/labs/...` on the same
zone, so the apex rule caught its own origin fetch and returned a 301 to the subdomain that
issued it — the four subdomains went from 200 to a self-referential redirect loop the moment the
rules were created. The Worker now sends `x-pinaka-origin: 1` and every apex rule carries
`and not (any(http.request.headers["x-pinaka-origin"][*] eq "1"))`. Header values are arrays in
Cloudflare's expression language, hence `any(...)`.

Rules only fire on proxied traffic, so the apex rules stay dormant until the apex is proxied.


### Response headers

Cloudflare → Rules → Transform Rules → **Modify Response Header**. Add as *Set static*:

| Header | Value |
|---|---|
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `X-Frame-Options` | `SAMEORIGIN` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |

These duplicate what `next.config.ts` sets for Vercel. That block has no effect on Pages, so
Cloudflare is the only way to send them here.

### Subdomains — required, served by the Worker in `cloudflare/worker/`

GitHub Pages serves one domain per repository, so `labs.pinakaplay.cloud` cannot be a second
custom domain on the same site. `cloudflare/worker/` solves that on the free plan
(100k requests/day): it rewrites host → path at the edge.

```
labs.pinakaplay.cloud/erp         -> 301 labs.pinakaplay.cloud/#erp
labs.pinakaplay.cloud/            -> pinakaplay.cloud/labs/
labs.pinakaplay.cloud/_next/x.js  -> pinakaplay.cloud/_next/x.js
```

The origin mapping is a pure function (`mapPath`), while `retiredSection` identifies
consolidated pages for an early 301. Both are covered by `npm test` in that directory,
no Cloudflare account needed. The cases that actually bite:

| Request | Mapped |
|---|---|
| `/` | `/labs/` |
| `/erp` | `/labs/erp/` |
| `/erp/` | `/labs/erp/` |
| `/solutions/d2c` on shop | `/shop/solutions/d2c/` |
| `/_next/…`, `/media/…`, `/brand/…` | unchanged — assets live at the apex root |
| `/robots.txt`, `/sitemap.xml`, `/icon.svg` | unchanged |
| `/opengraph-image` | `/labs/opengraph-image` — a file route, no trailing slash |
| `/labs/erp/` (already prefixed) | unchanged — prevents the double-prefix bug |
| `/erp/index.html` | `/labs/erp/index.html` — a file, no trailing slash |

**Deploy**

```bash
cd cloudflare/worker
npm test          # 11 passing
npx wrangler deploy
```

Business detail routes have been consolidated into their home-page sections. The Worker now
returns a 301 from old business URLs (including nested Shop solutions and form URLs) to the
corresponding home-page fragment, preserving query strings. Deploy the Pages artifact and
Worker together after review; until the Worker is updated, the exported old URLs serve
noindex redirect-only fallback pages rather than duplicate content. Group/company pages
remain separate.

**DNS** — each subdomain needs a proxied record for the route to fire. A proxied `AAAA` → `100::`
is the usual "Worker only, no origin" pattern; a proxied `CNAME` → `pinakaplay.cloud` also works.

| Type | Name | Content | Proxy |
|---|---|---|---|
| AAAA | `labs` | `100::` | Proxied |
| AAAA | `shop` | `100::` | Proxied |
| AAAA | `studio` | `100::` | Proxied |
| AAAA | `books` | `100::` | Proxied |

**Then flip the build.** In `pages.yml` set `NEXT_PUBLIC_SUBDOMAINS: "true"` and redeploy, so
canonical, `og:url` and cross-site links name the subdomain.

> Do it in that order. With `NEXT_PUBLIC_SUBDOMAINS=true` but no Worker, every internal link on
> the site points at a host that does not answer. The path URLs keep working throughout, so a
> rollback is flipping the variable back.

Trade-offs once live: cross-site links become full page loads (different origin, no client-side
navigation), and the Worker sits in the request path for every page and asset on the four
subdomains.

