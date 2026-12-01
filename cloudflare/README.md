# Cloudflare runbook — pinakaplay.cloud

Zone is already on Cloudflare (`jillian.ns.cloudflare.com`, `odin.ns.cloudflare.com`).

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

`cloudflare/redirects.csv` is a Bulk Redirect list — Cloudflare → Rules → Redirect Rules →
Bulk Redirects → import it. All are 301s.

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
labs.pinakaplay.cloud/erp         -> pinakaplay.cloud/labs/erp/
labs.pinakaplay.cloud/_next/x.js  -> pinakaplay.cloud/_next/x.js
```

The mapping is a pure function (`mapPath`) covered by 11 tests — `npm test` in that directory,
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

