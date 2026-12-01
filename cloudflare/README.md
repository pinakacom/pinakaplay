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

### Subdomains (optional, and the only way to get them on GitHub)

GitHub Pages serves one domain per repository, so `labs.pinakaplay.cloud` cannot be a second
custom domain on the same site. A Cloudflare Worker can do it on the free plan (100k
requests/day):

1. Route `labs.pinakaplay.cloud/*` (and shop, studio, books) to the Worker.
2. The Worker fetches `https://pinakaplay.cloud/labs<path>` and returns the response.
3. `/_next/*`, `/media/*`, `/brand/*`, `/sitemap.xml`, `/robots.txt` must be fetched from the
   apex **root**, not the site prefix — otherwise every asset 404s.
4. Set `NEXT_PUBLIC_SUBDOMAINS=true` in the build so canonical, `og:url` and internal links name
   the subdomain.

Two consequences worth knowing before you do it: every cross-site link becomes a full page load
in the browser (different origin), and you inherit an extra dependency between the Worker and
the Pages build. Path-based works today with none of that.
