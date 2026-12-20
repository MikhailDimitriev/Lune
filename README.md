# Lune — Fine Jewelry

Lune is a jewelry storefront demo built with Next.js. It includes a public catalog, product pages, authentication, a demo cart, and an admin area for managing jewelry items and images.

**Live demo:** https://lune-jewelry-bice.vercel.app/

> Portfolio/demo project: the cart supports adding/removing items and total calculation, but checkout, payments, and order processing are intentionally not implemented.

## Features

- Public pages: home, catalog, jewelry details, about, craftsmanship, FAQ, contacts, and a custom 404 page
- Catalog with name search, type filter, sorting, and pagination
- Product pages with server-rendered metadata and JSON-LD
- Credentials authentication (email + password) with case-insensitive emails
- Role-based access control (`USER` / `ADMIN`)
- Demo shopping cart with add/remove actions and a derived total
- Admin area for creating, editing, and deleting jewelry items
- Signed direct browser-to-Cloudinary image uploads with progress, cancellation, and orphan cleanup
- SEO setup: metadata, canonical URLs, Open Graph/Twitter cards, JSON-LD, sitemap, and robots rules
- Responsive UI, loading skeletons, error boundary, and toast notifications

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- React 19 + TypeScript
- Tailwind CSS 4
- [Prisma 7](https://www.prisma.io/) + PostgreSQL (`pg` adapter)
- [Auth.js / NextAuth v5](https://authjs.dev/) (Credentials provider, JWT sessions)
- [Cloudinary](https://cloudinary.com/) (image storage/transformations)
- Zod 4, bcryptjs, Vitest

## Project structure

The project follows a feature-sliced structure:

```text
app/                 Next.js routes (thin wrappers around pages)
src/_pages/          Page compositions
src/widgets/         Header and footer
src/features/        Auth and jewelry features (forms, actions, validation)
src/entities/        Cart and jewelry domain models
src/shared/          DB, auth config, SEO/config, UI kit, shared utilities
src/test/            Test helpers and test-only replacements
prisma/              Prisma schema and migrations
scripts/             Dev/test/maintenance scripts
public/              Static assets (including OG images)
```

Path aliases:

- `~/*` → `src/*`
- `@/*` → project root

## Requirements

- Node.js 22.12+ (Prisma 7 requirement; LTS recommended)
- npm
- Docker (for local PostgreSQL via `docker-compose.yml`)

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

   `postinstall` runs `prisma generate`.

2. Start PostgreSQL:

   ```bash
   docker compose up -d
   ```

   The default compose file exposes PostgreSQL on `localhost:5432`.

3. Create an environment file:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

4. Fill in environment variables (see the table below). At minimum set `DATABASE_URL`, `NEXTAUTH_SECRET`, and Cloudinary credentials if you want admin image uploads to work.

   Generate a secret:

   ```bash
   openssl rand -base64 32
   ```

5. Apply database migrations:

   ```bash
   npm run db:migrate
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

See `.env.example` for a template.

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string used by the app and Prisma. |
| `DATABASE_POOL_MAX` | No | Max connections per app instance. Defaults to `5`; keep it small behind a pooled DB endpoint. |
| `NEXTAUTH_SECRET` | Yes | Secret used to sign Auth.js/JWT session tokens. |
| `NEXTAUTH_URL` | No | Public app URL (e.g. `http://localhost:3000`). Optional on Vercel where host can be inferred. Do not set for Preview deployments. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public origin used for canonical URLs, Open Graph/Twitter metadata, sitemap, and robots. Falls back to `VERCEL_PROJECT_PRODUCTION_URL`, then to the fallback in `src/shared/config/site.ts`. |
| `TEST_DATABASE_URL` | No | Database used by integration tests. If omitted, the test runner derives `<database>_test` from `DATABASE_URL`. |
| `CLOUDINARY_CLOUD_NAME` | Yes for uploads | Cloudinary cloud name. |
| `CLOUDINARY_API_KEY` | Yes for uploads | Cloudinary API key. |
| `CLOUDINARY_API_SECRET` | Yes for uploads | Cloudinary API secret (server-only). |
| `CLOUDINARY_FOLDER` | No | Cloudinary folder. Defaults to `lune/dev`; use `lune/jewelry` in production. |

Notes:
- Admin image uploads are disabled until all `CLOUDINARY_*` variables are configured.
- For correct SEO URLs in production, set `NEXT_PUBLIC_SITE_URL` explicitly to your public domain.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Start the production server. |
| `npm run lint` | Run ESLint. |
| `npm test` | Run unit tests (Vitest). |
| `npm run test:watch` | Run unit tests in watch mode. |
| `npm run test:integration` | Prepare a test DB and run integration tests. |
| `npm run db:generate` | Regenerate Prisma client. |
| `npm run db:migrate` | Create/apply migrations in development. |
| `npm run db:push` | Push Prisma schema without creating a migration. |
| `npm run cloudinary:cleanup-orphans` | List unreferenced Cloudinary assets older than 24h (dry run). Add `-- --apply` to delete. |

## Authentication and admin access

- Users register with email/password.
- Emails are normalized to lowercase and stored as `CITEXT` (case-insensitive).
- New users get the `USER` role by default.
- There is no admin UI for role management yet; promote a user directly in SQL:

```sql
UPDATE "User" SET "role" = 'ADMIN' WHERE "email" = 'you@example.com';
```

After changing a role, sign out and sign in again (the role is stored in the JWT at login).

Admin routes:
- `/admin/add-jewelry`
- `/admin/edit-jewelry/:id`

Protection:
- Route access is guarded in `proxy.ts` (middleware proxy).
- Server actions/pages also enforce admin checks server-side.

## Images (Cloudinary)

Jewelry images are stored in Cloudinary. Files are uploaded directly from the browser (not through a server action body).

Upload flow:
1. `createUploadSignatureAction` (admin-only) generates a signed upload payload (`public_id`, timestamp, folder, allowed formats, signature).
2. The browser uploads the file directly to Cloudinary (`XMLHttpRequest`, so progress/cancel are supported).
3. The server validates the submitted `image` / `imagePublicId` pair via Cloudinary Admin API before saving (ownership/folder, exact `secure_url`, resource type, format, size limit).

Behavior details:
- `Jewelry.image` stores the Cloudinary `secure_url`.
- `Jewelry.imagePublicId` stores the Cloudinary `public_id`.
- When an image is replaced or a jewelry item is deleted, the old Cloudinary asset is removed.
- Canceled/removed unsaved uploads are cleaned up via `deleteUploadedImageAction`.

Orphan cleanup (for uploads left behind if a tab closes before save):

```bash
npm run cloudinary:cleanup-orphans          # dry run
npm run cloudinary:cleanup-orphans -- --apply
```

Assets newer than 24 hours are skipped by default. Use `--older-than-hours=<n>` to change the threshold.

`next/image` uses a custom loader (`src/shared/lib/cloudinaryLoader.ts`) that adds `f_auto,q_auto,w_<width>,c_limit` for Cloudinary URLs and leaves local/`blob:`/non-Cloudinary URLs unchanged.

## SEO

The project includes a basic production-style SEO setup for a storefront demo.

### What is implemented

- **Central site config** (`src/shared/config/site.ts`)
  - Resolves the public site origin from `NEXT_PUBLIC_SITE_URL`, then `VERCEL_PROJECT_PRODUCTION_URL`, then a fallback URL.
  - Stores shared site name/title/description/keywords and default OG image config.
- **Reusable metadata helper** (`src/shared/lib/seo.ts`)
  - Builds page metadata (title, description, canonical URL, Open Graph, Twitter card).
  - Supports `absoluteTitle` and `index: false` for non-indexable pages.
- **Global metadata** (`app/layout.tsx`)
  - Sets `metadataBase`, title template, default description/keywords, robots defaults, and site-wide OG/Twitter metadata.
- **Page-level metadata**
  - Public pages use `createPageMetadata(...)`.
  - Product pages (`app/catalog/[id]/page.tsx`) generate metadata dynamically from jewelry data.
  - Admin/auth pages (`/admin/*`, `/login`, `/register`) are marked `noindex, follow`.
- **Structured data (JSON-LD)**
  - Home page: `WebSite` + `Organization` (+ `SearchAction`).
  - Product page: `Product` with offer/price/availability.
- **Sitemap** (`app/sitemap.ts`)
  - Includes static public routes and jewelry product URLs from the database.
  - Revalidates hourly (`revalidate = 3600`).
- **Robots** (`app/robots.ts`)
  - Allows public pages.
  - Disallows `/admin/`, `/api/`, and `/cart`.
  - Publishes sitemap URL and host.
- **Social preview images**
  - Static OG images: `public/og-image.jpg` (home) and `public/og-catalog.jpg` (catalog).
  - Product pages generate a padded 1200x630 Cloudinary social image URL when possible.

### SEO configuration notes

- Set `NEXT_PUBLIC_SITE_URL` to the real public domain in production so canonicals, sitemap, robots, and social URLs are correct.
- If the public domain differs from the Vercel project domain, do not rely on the fallback.
- `robots.ts` and `sitemap.ts` depend on the resolved site URL.

## Tests

Unit tests (fast, no DB):

```bash
npm test
```

Watch mode:

```bash
npm run test:watch
```

Integration tests (real PostgreSQL):

```bash
npm run test:integration
```

The integration runner creates/uses a test database (from `TEST_DATABASE_URL` or `<database>_test` derived from `DATABASE_URL`), applies migrations, and runs tests sequentially.

Coverage focus (examples):
- admin access/proxy behavior
- auth/validation helpers
- cart totals/queries
- jewelry server actions and upload signature flow
- Cloudinary URL/signing/verification helpers

## Deployment

Reference setup: Vercel (Hobby) + Neon PostgreSQL + Cloudinary.

1. Create a Neon project and copy both connection strings:
   - pooled connection string for the app (`DATABASE_URL`)
   - direct connection string for migrations
2. Apply migrations against the **direct** DB URL:

   ```bash
   npx prisma migrate deploy
   ```

   Then use the pooled URL for the app runtime.
3. Configure environment variables in Vercel (Production/Preview as appropriate):
   - `DATABASE_URL` (pooled)
   - `NEXTAUTH_SECRET`
   - `NEXT_PUBLIC_SITE_URL` (Production only, recommended)
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
   - `CLOUDINARY_FOLDER` (`lune/jewelry` for Production, `lune/dev` for Preview)
   - `DATABASE_POOL_MAX` (optional)
4. Deploy. Vercel runs install/build; Prisma client is generated via `postinstall`.
5. Promote the first admin user in SQL and re-login.

Deployment notes:
- Do not set `NEXTAUTH_URL` for Preview deployments (Auth.js can infer host on Vercel). Set it only when needed for a fixed production domain.
- Use a separate Neon branch/database for Preview, or disable Preview deployments, to avoid modifying production data.
- Vercel builds do not run migrations automatically.

## Demo notes / limitations

- Cart is demo-only (no checkout, payments, shipping, or order persistence beyond cart items).
- Newsletter subscription form is UI-only (no backend submission/storage).
- Contacts/social links are demo placeholders and should be replaced with real brand links before a real launch.
- Jewelry catalog content/images are seeded/demo content for portfolio purposes.

## Troubleshooting

- **Port 5432 is already in use** — stop the conflicting PostgreSQL instance or change the port mapping in `docker-compose.yml` and update `DATABASE_URL`.
- **Prisma client is missing or stale** — run `npm run db:generate` and restart `npm run dev`.
- **Database schema is out of date** — run `npm run db:migrate`.
- **Login fails after changing the secret** — existing JWT sessions become invalid; sign in again.
- **Integration tests cannot connect** — make sure PostgreSQL is running before `npm run test:integration`.
- **Image uploads fail** — verify all `CLOUDINARY_*` env vars are set and `CLOUDINARY_FOLDER` is valid.
