# Forms backend

The site is static, so forms need somewhere to POST. `NEXT_PUBLIC_FORM_ENDPOINT` points the
browser at it. This directory ships a self-hosted, open-source backend: **[PocketBase](https://pocketbase.io)**
(MIT licence, one binary, SQLite).

Why PocketBase over the alternatives:

| Option | Licence | Catch |
|---|---|---|
| **PocketBase** | MIT | none — single binary + SQLite, admin UI, REST |
| Formspree / Web3Forms / Basin | proprietary | leads live in someone else's database; free tiers cap at 50–250/month |
| Formbricks / HeyForm / OpnForm | AGPL | form *builders* — they replace your designed forms with hosted ones |
| Supabase | Apache-2.0 (self-host) | heavier stack (Postgres, Kong, GoTrue…); hosted free tier pauses after 7 days idle |
| Staticman | MIT | commits leads into a git repo — PII in git history, and needs a GitHub App token |

## What it does

One `leads` collection. Every form on every site posts the same envelope:

```json
{
  "form": "Website enquiry",
  "site": "group",
  "page": "https://pinakaplay.cloud/contact/",
  "name": "Asha Rao",
  "email": "asha@example.com",
  "consent": true,
  "data": { "company": "Acme", "business": "Shop", "message": "…" },
  "submittedAt": "2026-12-01T10:00:00.000Z"
}
```

`data` is a JSON column, so each form can collect different fields without a migration.
Only `create` is public. Listing, viewing, updating and deleting are admin-only — nobody can
read other people's leads from the browser.

PocketBase timestamps the record itself in `created`; `submittedAt` is sent for backends that
want it and is ignored by this collection.

Verified against PocketBase 0.40.6 with the migration in this directory:

| Request | Result |
|---|---|
| `OPTIONS` preflight from `https://pinakaplay.cloud` | `204`, `Access-Control-Allow-Origin: *` |
| `POST` a full lead | `200`, record stored with `data` intact |
| `GET` the collection without auth | `403` |
| `POST` an invalid email | `400` |
| Unknown keys in the payload | ignored, request still succeeds |


## Deploy

Any box with Docker, in whichever region you want the data to live (India, for DPDP).

```bash
cd forms
docker compose up -d
```

Add `--encryptionEnv=PB_ENCRYPTION_KEY` to the `CMD` in the Dockerfile (plus that variable in
`docker-compose.yml`) if you want PocketBase to encrypt its stored settings with a key from the
environment. Optional, but worth it on a shared box.

Then open `http://<host>:8090/_/` and create the admin account on first visit. Create the
collection by running the migration that ships here, or by hand (see below).

Put it behind HTTPS — Caddy, Nginx, or Cloudflare — at something like
`forms.pinakaplay.cloud`. Point `NEXT_PUBLIC_FORM_ENDPOINT` at:

```
https://forms.pinakaplay.cloud/api/collections/leads/records
```

Set that as a repository variable (Settings → Secrets and variables → Actions → Variables →
`FORM_ENDPOINT`); `pages.yml` already passes it into the build.

### Create the collection

Either let PocketBase pick up `pb_migrations/`, or create it in the admin UI:

| Field | Type | Required | Notes |
|---|---|---|---|
| `form` | text (max 120) | yes | which form |
| `site` | text (max 40) | yes | group / labs / shop / studio / books |
| `page` | text (max 500) | no | full URL |
| `name` | text (max 200) | no | |
| `email` | email | yes | reply-to |
| `consent` | bool | no | DPDP evidence |
| `data` | json (max 20 KB) | no | the rest of the fields |

API rules — this is the part that matters:

| Rule | Value |
|---|---|
| List | *(empty = admin only)* |
| View | *(empty = admin only)* |
| **Create** | *(leave blank — public)* |
| Update | *(empty = admin only)* |
| Delete | *(empty = admin only)* |

An empty create rule means "anyone may create", which is what a public form needs.

## Spam

The client already sends a hidden `_gotcha` field and drops submissions where it is filled.
That stops naive bots. If you start seeing junk anyway, add a PocketBase hook
(`pb_hooks/`) that rejects submissions containing URLs, or put Cloudflare Turnstile in front
and verify the token server-side.

## Notifications

PocketBase can email on new records: **Settings → Mail settings** (SMTP), then a hook in
`pb_hooks/leads.pb.js` sending a notification. If you would rather use Resend, call its API
from the same hook — there is already a Resend key in the credential vault.

Until notifications are set up, check the admin UI — new leads appear there immediately.

## Backups

The database is one file. Copy `pb_data/` on a schedule:

```bash
docker compose exec pocketbase /pb/pocketbase export --output /pb_data/backups
```

or just snapshot the mounted volume.
