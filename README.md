# Sri Lalitha Sahasranama Parayana Mahotsavam

A premium, mobile-first, single-page registration website for the Parayana, with
a Node/Express/PostgreSQL backend that stores every registration.

Most devotees will open this link from WhatsApp on a phone, so the whole
experience is designed at 360-430px first and then opened up for tablets and
desktops.

```
singlePageForm/
├── frontend/     Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
└── backend/      Node + Express + PostgreSQL
```

---

## 1. Quick start

### Backend

```bash
cd backend
npm install
cp .env.example .env       # then edit .env - at minimum set PGPASSWORD
npm run db:init            # creates the database and applies the schema
npm run dev                # http://localhost:4000
```

### Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev                # http://localhost:3000
```

Open http://localhost:3000. Submitting the form writes a row to the
`registrations` table and returns a registration id such as `LSP-2026-0001`.

---

## 2. Where the content lives

Almost everything an organiser needs to change is in **one file**:

**`frontend/src/lib/eventConfig.ts`** - event date and timings, venue address,
landmark, parking, metro and bus stop, phone numbers, email, WhatsApp number,
social links, gallery captions, organiser name. Every `// TODO:` marks a
placeholder to fill in.

The registration dropdowns (batches, languages, attendance, participant limits)
live in **`backend/.env`** and are served to the form at runtime via
`GET /api/event-config`, so they can be changed without redeploying the site:

```
SITTING_OPTIONS=Batch 1|Batch 2|Batch 3|No Preference
LANGUAGE_OPTIONS=Hindi|English|Kannada
ATTENDANCE_OPTIONS=Yes, I will attend|Not Sure|Unable to Attend
MAX_PARTICIPANTS=20
```

Options are separated by `|` because labels themselves contain commas. The
values in `eventConfig.ts` are the fallback used when the API is unreachable.

### Photographs

- **Hero** - drop an image in `frontend/public/` and set `heroImage: '/lalitha.jpg'`
  in `eventConfig.ts`. Leave it empty to keep the built-in gold line-art
  illustration of the Goddess.
- **Gallery** - put files in `frontend/public/gallery/` and set `src` on the
  matching entry in `eventConfig.gallery`. Entries without a `src` render a
  hand-drawn devotional SVG panel, so the gallery always looks complete.
- **Venue** - set `venue.photo` to show a photograph above the address.
- **WhatsApp link preview** - `frontend/src/app/opengraph-image.png`. Regenerate
  after changing the date or venue:

  ```bash
  powershell -ExecutionPolicy Bypass -File frontend/scripts/generate-og.ps1
  ```

---

## 3. How a registration flows

```
Registration form (browser)
      |  POST /api/register        <- Next.js route handler
      v
Express API  POST /api/registrations
      |  validated with zod, rate limited, duplicate checked
      v
PostgreSQL  registrations table  ->  LSP-2026-0001
```

The browser never talks to Express directly. The Next.js route handler proxies
the request, which keeps the API URL server-side, removes the need for CORS on
the public site, and guarantees personal data travels in a POST body and never
in a URL.

### API endpoints

| Method | Path                                | Access | Purpose                                   |
|--------|-------------------------------------|--------|-------------------------------------------|
| GET    | `/api/health`                       | public | Service + database health                  |
| GET    | `/api/event-config`                 | public | Dropdown options and participant limits    |
| POST   | `/api/registrations`                | public | Create a registration                      |
| GET    | `/api/registrations`                | admin  | List registrations (`?format=csv` to export) |
| GET    | `/api/registrations/stats`          | admin  | Totals, per-batch and per-language counts  |
| GET    | `/api/registrations/:registrationId`| admin  | Look up one registration                   |

Admin endpoints need an `x-admin-key` header matching `ADMIN_API_KEY` in
`backend/.env` (they return 503 until that value is set):

```bash
curl -H "x-admin-key: YOUR_KEY" "http://localhost:4000/api/registrations?format=csv" -o registrations.csv
```

You can also export from the command line:

```bash
cd backend && npm run db:export
```

---

## 4. Database

The schema in `backend/src/schema.sql` is applied automatically on every boot -
all statements are idempotent, so there is no separate migration step.

| Column | Notes |
|---|---|
| `registration_id` | `LSP-2026-0001`, from a Postgres sequence so it is unique under concurrency |
| `mobile` | Stored as 10 normalised digits |
| `event_date` | `DATE`, returned as a plain string so it never shifts by timezone |
| `participants` | `CHECK (participants >= 1)` |
| `ip_hash` | Salted SHA-256 of the submitter IP - the raw address is never stored |
| `created_at` / `updated_at` | `updated_at` maintained by a trigger |

A unique index on `(mobile, event_date)` prevents accidental double
registration. Set `BLOCK_DUPLICATE_MOBILE=false` to allow duplicates - the index
is then dropped automatically on the next boot.

---

## 5. Security and privacy

- **Validated twice.** The browser validates for UX; the server re-validates
  every field with zod and never trusts the client.
- **No personal data in URLs.** Everything travels in POST bodies.
- **Nothing is public.** There is no endpoint that lists registrations without
  the admin key.
- **Minimal collection.** The ID field is required (`ID_PROOF_REQUIRED=true`)
  because the organisers verify entry at the venue, and the form says so right
  under the field. Set it to `false` for an event that does not need it. The
  site only ever asks for a reference number - never a photograph of an
  identity document.
- **Abuse controls.** Per-IP rate limiting, a honeypot field, and a 32kb body
  cap. Helmet sets the security headers.
- **IP addresses are hashed** with `IP_HASH_SALT`, never stored raw.

Before going live, change `IP_HASH_SALT`, set a strong `ADMIN_API_KEY`, set
`CORS_ORIGINS` to your real domain, and run the API behind HTTPS.

---

## 6. Notes

- Fonts are self-hosted by `next/font` (Cinzel for ceremonial headings,
  Cormorant Garamond for devotional text, Inter for form fields) - no
  render-blocking request to Google and no layout shift.
- All decoration is inline SVG: lotus, diyas, Sri Chakra, temple arches and the
  Goddess illustration. No animation library is used; reveals are a single
  shared `IntersectionObserver` and the rest is CSS.
- `prefers-reduced-motion` is honoured throughout.
- The Open Graph card is a committed PNG rather than a `next/og` route, because
  `@vercel/og` cannot prerender on Windows when the project path contains a
  space.
