# Local Taxi Service — localtaxiservice.in

Booking and enquiry website for taxis, Tempo Travellers, Force Urbania and buses across India and Nepal. It includes a secure admin panel for the people who run the business.

- **Public site**: homepage with booking widget, fleet, services, popular routes, city pages (`/taxi-service/[city]`), Nepal section, contact and legal pages.
- **Enquiry workflow**: the booking form creates an enquiry with a unique ID (e.g. `LTS-261217-K7QX9`) and shows a success page. It can also notify the team by email or webhook. Nothing is auto-confirmed: staff confirm availability and send a quotation before creating a booking.
- **Admin panel** (`/admin`): dashboard, enquiries (status pipeline, history, CSV export), bookings, customers, fleet, locations, routes, pricing, services, FAQs, testimonials, pages, SEO overrides and site settings.

## Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| UI | Tailwind CSS v4, shadcn/ui (Base UI primitives), Lucide; CSS scroll reveals |
| Design | "Travel & nature" palette: forest green `#123B35` / teal `#0E5E52`, saffron `#E8833A`, warm sand `#FBF8F3` (tokens in `src/app/globals.css`) |
| Forms | React Hook Form + Zod (the same schema validates on the server) |
| Data | PostgreSQL + Prisma 7 (`@prisma/adapter-pg`) |
| Auth | Admin users in the DB, bcrypt hashes, signed HTTP-only JWT cookie (jose) |
| Mutations | Server Actions; route handlers only for location search, uploads, media and CSV export |

## Quick start (local)

Requirements: Node 20.9+ and PostgreSQL 15+ (Docker works fine).

```bash
# 1. Database (example using Docker)
docker run -d --name lts-postgres -e POSTGRES_USER=lts -e POSTGRES_PASSWORD=change-me \
  -e POSTGRES_DB=localtaxiservice -p 5470:5432 -v lts_pgdata:/var/lib/postgresql/data postgres:17-alpine

# 2. Environment
cp .env.example .env        # then fill in DATABASE_URL, AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD

# 3. Install, migrate, seed
npm install                 # also runs `prisma generate`
npm run db:migrate          # applies prisma/migrations
npm run db:seed             # locations, fleet, routes, services, FAQs, first admin user

# 4. Run
npm run dev                 # http://localhost:3000, admin at /admin
```

Generate `AUTH_SECRET` with `openssl rand -base64 48` (it must be at least 32 characters).

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` / `build` / `start` | Next.js development, production build, production server |
| `npm run typecheck` / `lint` | `tsc --noEmit` / ESLint |
| `npm run db:migrate` | Create/apply migrations in development |
| `npm run db:deploy` | Apply migrations in production (`prisma migrate deploy`) |
| `npm run db:seed` | Idempotent seed. It never overwrites records you have edited in admin. |
| `npm run db:studio` | Prisma Studio |

## Environment variables

See [.env.example](.env.example). Summary:

| Variable | Required | Notes |
| --- | --- | --- |
| `DATABASE_URL` | yes | PostgreSQL connection string. Needed at **build time** too, because public pages are pre-rendered. |
| `AUTH_SECRET` | yes | 32+ characters; signs admin session cookies. Rotating it signs everyone out. |
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical origin, e.g. `https://localtaxiservice.in` (used for canonicals, sitemap and OG). |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | seed only | First owner account; created only if it does not exist. |
| `SMTP_*`, `ENQUIRY_WEBHOOK_URL` | optional | New-enquiry notifications. If neither is set, enquiries still save and appear in admin. |
| `NEXT_PUBLIC_GA_ID` | optional | GA4. Loads **only after** the visitor accepts analytics cookies. |
| `UPLOAD_DIR` | optional | Where admin image uploads are stored (default `./uploads`). Needs persistent disk. |

## Project layout

```
prisma/                 schema, migrations, seed + seed-data (geography, fleet, routes, content)
src/app/(site)/         public pages
src/app/admin/          login + (panel) admin pages
src/app/actions/        server actions (enquiry, auth, admin CRUD, operations)
src/app/api/            locations search, admin upload, enquiry CSV export
src/components/site/    public UI (header, booking widget, enquiry form, cards…)
src/components/admin/   admin UI (generic resource form, action form, chart)
src/lib/                db, auth, SEO helpers, data access, validation, formatting
src/lib/admin/          declarative resource definitions + generic CRUD engine
src/proxy.ts            optimistic /admin gate (every page and action re-checks the session against the DB)
```

## Before going live: content the business must supply

The site deliberately does **not** invent facts. These are empty or marked as drafts until you fill them in:

1. **Phone and WhatsApp number** (Admin → Settings). Call and WhatsApp buttons stay hidden until set.
2. **Address and business details**. The LocalBusiness schema is only output when the address and phone exist and the flag is on.
3. **Prices**. Vehicles show "Fare on request" until you enter prices **and** tick *verified*.
4. **Legal pages**. The privacy, terms and cancellation pages are drafts with `[bracketed]` placeholders. Have them reviewed.
5. **Testimonials**. None are seeded. Add only real customer reviews, with permission.
6. **Photos**. Free-licence Unsplash photos (credited on `/photo-credits`) are used as stand-ins for destinations, services and vehicles. Vehicle stock photos are labelled "Representative photo". Uploading your own photo for a city, vehicle category or the homepage hero (Admin → Settings) replaces the stock photo automatically. The stock set lives in [src/lib/stock-images.ts](src/lib/stock-images.ts).
7. **City content**. City pages without enough unique content are served `noindex` and left out of the sitemap. See [SEO_STRATEGY.md](SEO_STRATEGY.md).

## Further documentation

- [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md): models, relationships and enums
- [SEO_STRATEGY.md](SEO_STRATEGY.md): URL structure, indexing rules, structured data and content plan
- [ADMIN_GUIDE.md](ADMIN_GUIDE.md): day-to-day use of the admin panel
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md): production setup, backups and checklists
