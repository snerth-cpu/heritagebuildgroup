# Native estimate form (replaces Jobber embed)

This branch ships a first-party `/estimate` form aligned with the archived Jobber work-request field set. **Production can stay on Jobber until this PR is reviewed and merged.** Rollback = revert the PR (Jobber embed is archived at `components/estimate-form-jobber.tsx`).

## Architecture

| Piece | Role |
| --- | --- |
| `components/estimate-form.tsx` | Native mobile-friendly form UI (Jobber-parity fields) |
| `components/estimate-form-jobber.tsx` | Archived Jobber embed (unused) |
| `POST /api/estimate` | Validate → **save first** → email notify |
| `GET /api/leads` | Admin retrieval (`LEADS_ADMIN_TOKEN`) |
| `lib/estimate/store.ts` | Durable storage (Netlify Blobs or `.data/leads`) |
| `lib/estimate/email.ts` | Staff notify to scott@ + customer confirmation (Resend or SMTP) |
| `lib/analytics.ts` | `estimate_cta_click`, `form_start`, and `generate_lead` once per saved id |

## Form fields

| Field | Required? | Notes |
| --- | --- | --- |
| Full name | Yes | `autocomplete="name"` |
| Phone | Yes | 10-digit U.S. number, `autocomplete="tel"` |
| Email | Yes | `autocomplete="email"` |
| Project ZIP | Yes | 5-digit or ZIP+4 |
| Project type | Yes | Dropdown of every current HBG service. `?service=` preselects the service; the customer can change it. Gutters links on `/` and `/services` use `/estimate?service=gutters#estimate-form` directly. `/roof-repair` preselects "Shingle roof repair". `/roof-replacement` preselects "Roof replacement". `/shingle-roofing` preselects "Shingle roofing". |
| Desired timeline | No | Ready to start, 30 days, 1–3 months, 3–6 months, or planning |
| Project description | No | Free text. No budget field. |
| Photos | No | JPEG, PNG, WebP, or HEIC. Up to 4, 4 MB each. Type is checked from file contents. |
| Blueprints | No | PDF only. Up to 2, 8 MB each. Combined uploads capped at 12 MB. |
| Financing interest | No | Checkbox only. Does not fire `financing_click` or `generate_lead`. |

Street, city, and state stay optional on the API for older clients. They are not on the form. A project budget is not collected.

After a successful save the browser goes to `/estimate/thanks`. That page does not fire `generate_lead`. The event fires once on the form, only after `POST /api/estimate` returns `{ ok: true, id }`. Staff email lists every answer, including blank optional fields, and attaches uploads when they total 10 MB or less. Larger files stay in private storage and are listed with their retrieval key (`GET /api/leads?id=&file=`, admin token required).

## Address entry (browser autofill)

Address fields are plain inputs inside a single `<form autoComplete="on">`. There is **no** Google Places, Nominatim, Mapbox, or other paid suggestion API.

Browsers (especially mobile Safari/Chrome with saved addresses) can autofill via standard HTML `autocomplete` attributes:

| Field | `autocomplete` |
| --- | --- |
| Street | `address-line1` |
| Unit | `address-line2` |
| City | `address-level2` |
| State | `address-level1` |
| ZIP | `postal-code` |
| Name / email / phone | `name` / `email` / `tel` |

The form asks for the project ZIP only. Street, city, and state are not shown. No API key or third-party address service is needed.

## Environment variables

| Variable | Required? | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | **Required for email** | Send staff + customer emails via [Resend](https://resend.com) (free tier) |
| `ESTIMATE_FROM_EMAIL` | Required for production mail | Verified from-address, e.g. `HBG Roofing & Contracting <quotes@hbgroofing.com>`. Code fallback is `HBG Roofing & Contracting <onboarding@resend.dev>` until this is set. Resend must verify `hbgroofing.com` before that from-address will deliver. |
| `ESTIMATE_NOTIFY_EMAIL` | Optional | Staff inbox — default `scott@hbgroofing.com`. A host env value still overrides the default. |
| `SMTP_HOST` / `SMTP_USER` / `SMTP_PASS` | Alt to Resend | SMTP credentials |
| `SMTP_WEBHOOK_URL` | Optional | HTTP relay if using SMTP_* without nodemailer |
| `LEADS_ADMIN_TOKEN` | Recommended | Bearer token for `GET /api/leads` |
| `BLOB_STORE_ID` (+ `VERCEL_OIDC_TOKEN`) | **Required on Vercel** (auto) | Injected when a **private** Blob store is connected with OIDC — no `BLOB_READ_WRITE_TOKEN` |
| `BLOB_WEBHOOK_PUBLIC_KEY` | Auto | Injected with the store; unused by the estimate form |
| `NETLIFY_SITE_ID` + `NETLIFY_AUTH_TOKEN` | Alt durable store | Netlify Blobs from non-Vercel hosts |
| `NETLIFY_BLOBS_SITE_ID` / `NETLIFY_BLOBS_TOKEN` | Aliases | Same as above |
| `LEADS_LOCAL_DIR` | Optional | Local/dev store path (default `.data/leads`) |
| `NEXT_PUBLIC_GA_ID` | Optional | Defaults to `G-JJ9HCGZZEM` |

If email env vars are missing, **leads still save**; `emailStatus` is `skipped` and the error is stored on the lead record.

## Retrieving leads

The production origin is `https://www.hbgroofing.com`. These curls use that host.

```bash
curl -H "Authorization: Bearer $LEADS_ADMIN_TOKEN" \
  "https://www.hbgroofing.com/api/leads?limit=20"

curl -H "Authorization: Bearer $LEADS_ADMIN_TOKEN" \
  "https://www.hbgroofing.com/api/leads?id=<uuid>"
```

On Netlify Blobs: open the site’s Blobs store `hbg-estimate-leads` in the Netlify dashboard (keys `leads/<id>.json`, `photos/<id>/…`, `index.json`).

Locally: inspect `.data/leads/` (gitignored).

## GA4 / Google Ads

- Measurement ID: **`G-JJ9HCGZZEM`** (single tag via `@next/third-parties`).
- **Production hosts only:** `www.heritagebuildgroup.com`, `heritagebuildgroup.com`, `hbgroofing.com`, and `www.hbgroofing.com`, and only when Netlify `CONTEXT=production` (or Vercel `VERCEL_ENV=production`). The old hosts stay allowed so a request that reaches the app is still measured; they permanently redirect to `www.hbgroofing.com`. Netlify Deploy Previews / branch deploys / `*.netlify.app` / `*.vercel.app` do **not** load the tag or send events.
- `form_start` — first real interaction with the native form (production only).
- `estimate_cta_click` — one standard GA4 event when a visitor clicks a same-site link to `/estimate` (including `?service=` and `#estimate-form`) from any page other than `/estimate` itself. Routed only with `send_to` set to the GA4 measurement ID. Parameters are the source `page_path` (pathname only), `cta_placement`, `link_text`, and `service_slug` when the link or source page has a known service. No customer details and no raw click IDs (`gclid`, `gbraid`, `wbraid`). This is **not** a GA4 key event and **not** a Google Ads conversion — do not mark it as a key event or import it into Ads.
- `generate_lead` — **only** after `POST /api/estimate` returns `{ ok: true, id }`, with `sessionStorage` dedupe per submission id. No PII in the event. A CTA click does not fire it.
- Direct visits to `/estimate?submitted=…` or any thank-you URL do **not** fire `generate_lead`.
- Import GA4 `generate_lead` as the Google Ads primary conversion. **Do not** add a parallel primary `AW-` conversion for the same submit. No campaign/budget changes in this PR.
- Website **phone-call** conversions use a separate Google Ads action (“Calls to a phone number on your website”) — see `docs/GOOGLE_ADS_PHONE_CALLS.md`. That does not replace `generate_lead`. `click_to_call` and `email_click` are unchanged.

### Tag Assistant checks

1. From a service page such as `/metal-roofing`, click one estimate CTA → one `estimate_cta_click` and no `generate_lead`. Stop on `/estimate` without typing.
2. Open `/estimate`, interact → one `form_start`.
3. Submit a labeled TEST lead → one `generate_lead` with `lead_source: native_form_save`.
4. Reload / revisit success URL → **no** second `generate_lead`.
5. Failed validation → no `generate_lead`.
6. Clicks on `/estimate` itself (including the project-type links) → no `estimate_cta_click`.

## Email setup (Resend) — so Scott + the customer both get mail

After a successful save the form sends **two** emails (each best-effort; a failed email never drops the saved lead):

1. **Staff notify** → `scott@hbgroofing.com` (or `ESTIMATE_NOTIFY_EMAIL` when set) with the customer’s details  
2. **Customer confirmation** → the email address the customer entered  

### A. Create Resend + API key

1. Sign up at [https://resend.com](https://resend.com) (free tier is enough).
2. Open **API Keys** → **Create API Key** → copy the key (`re_…`).
3. **Domains** → **Add Domain** → `hbgroofing.com`  
   Add the DNS records Resend shows (SPF/DKIM). Wait until the domain shows **Verified**.  
   Without a verified domain, Resend only allows sending to your own Resend-login email using `onboarding@resend.dev` — customers and scott@ will **not** receive real mail.

### B. Add env vars on Netlify (primary host)

1. Netlify → your site (`heritagebuildgroup` / meek-hotteok…) → **Site configuration** → **Environment variables**.
2. Add:
   - `RESEND_API_KEY` = `re_…` (secret; not `NEXT_PUBLIC_`)
   - `ESTIMATE_FROM_EMAIL` = `HBG Roofing & Contracting <quotes@hbgroofing.com>`  
     (use an address on the **verified** domain)
   - Optional: `ESTIMATE_NOTIFY_EMAIL` = `scott@hbgroofing.com` (this is already the code default)
3. Scope variables to **Production** and **Deploy Previews** (so PR #18 preview can send mail too).
4. **Trigger a redeploy** of the deploy preview / production after saving env vars (env changes do not apply to an already-built deploy).

If you also use **Vercel** for production, add the same three variables there → Settings → Environment Variables → Production (and Preview if needed) → redeploy.

### C. Confirm it works

1. Submit a TEST lead on the preview with your real email as the customer email.
2. You should receive the short confirmation.
3. `scott@hbgroofing.com` should receive `[HBG Quote] …` with name, phone, email, address, project type, and description.
4. If staff/customer mail is missing, check Netlify function logs for `staffEmail=` / `customerEmail=` and Resend’s **Logs** dashboard for bounce/reject reasons.

## Fees / third parties

| Service | Cost note |
| --- | --- |
| Netlify Blobs | Included with Netlify; optional off-Netlify via site token |
| Local `.data/leads` | Free; durable on a persistent disk only (ephemeral on most serverless FS) |
| Resend | Free tier sufficient for estimate volume |
| SMTP | Whatever your existing mailbox provider charges |
| Jobber | Unchanged until this PR replaces production |

## Jobber rollback

1. Revert this PR, **or**
2. Point `app/estimate/page.tsx` at `EstimateForm` from `components/estimate-form-jobber.tsx` and restore Jobber listeners in `conversion-tracker.tsx` if needed.

## Deploy notes

- Hosting today: Vercel production + Netlify Deploy Previews (`@netlify/plugin-nextjs`).
- **Netlify (preview + prod):** `/api/estimate` is rewritten to a native Netlify Function (`netlify/functions/estimate.mts`) so `@netlify/blobs` gets automatic site context. No manual Blobs tokens are required on Netlify. Local `.data/leads` is **not** used on Netlify’s read-only filesystem.
- **Vercel production (current live host):** `/api/estimate` runs as a Next.js route.
- **Required Production env on Vercel** (Netlify preview env does **not** apply to the live production host):
  1. `RESEND_API_KEY`
  2. `ESTIMATE_FROM_EMAIL` (verified domain sender)
  3. `ESTIMATE_NOTIFY_EMAIL` (optional; defaults to `scott@hbgroofing.com`)
  4. Private Blob store connected to the project (OIDC) — Vercel injects `BLOB_STORE_ID` + `VERCEL_OIDC_TOKEN` (do **not** require `BLOB_READ_WRITE_TOKEN`)
  5. `LEADS_ADMIN_TOKEN` (random secret for `GET /api/leads` export)
- Lead JSON + photos are stored with `access: "private"` under `hbg-estimate-leads/…`.
- **Success UI / `generate_lead` only after durable storage succeeds.** If storage is missing, the API still emails scott@/customer as an emergency notify when Resend works, but the website returns an error (so we never claim success without a saved record).
- After a successful Blob save, email notify is best-effort — a failed email never drops the stored lead.

### Retrieve / export leads (after `LEADS_ADMIN_TOKEN` + Blob are set)

```bash
curl -H "Authorization: Bearer $LEADS_ADMIN_TOKEN" \
  "https://www.hbgroofing.com/api/leads?limit=50"

curl -H "Authorization: Bearer $LEADS_ADMIN_TOKEN" \
  "https://www.hbgroofing.com/api/leads?id=<uuid>"
```
- Never commit secrets. `.env*` is gitignored.
