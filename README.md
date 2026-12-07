# Lune — Fine Jewelry

Lune is a jewelry storefront built with Next.js. It includes a public catalog, authentication, a cart, and an admin area for managing jewelry items and their images.

## Features

- Public pages: home, catalog, jewelry details, about, craftsmanship, FAQ, and contacts
- Catalog search by name, sorting, type filters, and pagination
- Credentials authentication with case-insensitive emails and role-based access
- Shopping cart with add/remove actions and a derived total
- Admin area protected by role: create, edit, and delete jewelry, upload images
- Signed browser-to-Cloudinary image uploads with progress, cancellation, and orphan cleanup
- Responsive header/footer, loading states, error boundary, and toast notifications

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- React 19 and TypeScript
- Tailwind CSS 4
- [Prisma 7](https://www.prisma.io/) with PostgreSQL and the `pg` driver adapter
- [Auth.js / NextAuth v5](https://authjs.dev/) with JWT sessions
- [Cloudinary](https://cloudinary.com/) for image storage and transformations
- Zod 4, bcryptjs, Vitest

## Requirements

- Node.js 22.12 or newer (Prisma 7 requirement; LTS recommended)
- npm
- Docker (for the local PostgreSQL container)

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

   `postinstall` regenerates the Prisma client automatically.

2. Start PostgreSQL:

   ```bash
   docker compose up -d
   ```

3. Create the environment file:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell use `Copy-Item .env.example .env`.

4. Fill in `NEXTAUTH_SECRET` and the `CLOUDINARY_*` values. A generated secret works well:

   ```bash
   openssl rand -base64 32
   ```

   Uploads are disabled until `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and
   `CLOUDINARY_API_SECRET` are set.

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

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string used by the app and Prisma. |
| `DATABASE_POOL_MAX` | No | Maximum connections per app instance. Defaults to `5`; keep it small behind a pooled database endpoint. |
| `NEXTAUTH_SECRET` | Yes | Secret used to sign session tokens. Generate it with `openssl rand -base64 32`. |
| `NEXTAUTH_URL` | No | Public application URL, for example `http://localhost:3000`. Optional on Vercel, where the host is inferred from the request. Do not set it for Preview deployments. |
| `NEXT_PUBLIC_SITE_URL` | No | Public origin used for canonical URLs, social metadata, sitemap and robots. Falls back to `VERCEL_PROJECT_PRODUCTION_URL` on Vercel, then to the production domain in `src/shared/config/site.ts`. |
| `TEST_DATABASE_URL` | No | Database used by integration tests. When omitted, the test runner derives `<database>_test` from `DATABASE_URL` and creates it if needed. |
| `CLOUDINARY_CLOUD_NAME` | Yes | Cloudinary cloud name. |
| `CLOUDINARY_API_KEY` | Yes | Cloudinary API key. Safe to send to the browser as part of a signed upload. |
| `CLOUDINARY_API_SECRET` | Yes | Cloudinary API secret. Server-only; never expose it to the client. |
| `CLOUDINARY_FOLDER` | No | Asset folder. Defaults to `lune/dev`; use `lune/jewelry` in production. |

See `.env.example` for a template.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Start the production server. |
| `npm run lint` | Run ESLint. |
| `npm test` | Run unit tests. |
| `npm run test:watch` | Run unit tests in watch mode. |
| `npm run test:integration` | Prepare a test database and run integration tests. |
| `npm run db:generate` | Regenerate the Prisma client. |
| `npm run db:migrate` | Create and apply migrations in development. |
| `npm run db:push` | Push the Prisma schema without creating a migration. |
| `npm run cloudinary:cleanup-orphans` | List unreferenced Cloudinary assets older than 24 hours (dry run). Add `-- --apply` to delete them. |

## Project structure

The project follows a feature-sliced structure:

```text
app/                 Next.js routes (thin wrappers around pages)
src/_pages/          Page compositions
src/widgets/         Header and footer
src/features/        Auth and jewelry features (forms, actions, validation)
src/entities/        Cart and jewelry domain models
src/shared/          Database, auth config, UI kit, and shared utilities
src/test/            Test helpers and test-only replacements
prisma/              Prisma schema and migrations
scripts/             Development and test tooling
```

Path aliases:

- `~/*` maps to `src/*`
- `@/*` maps to the project root

## Authentication and admin access

Users register with an email and password. Emails are normalized to lowercase and stored in a `CITEXT` column, so addresses are case-insensitive.

New accounts receive the `USER` role. There is no admin UI for granting roles yet, so promote a user directly in the database:

```sql
UPDATE "User" SET "role" = 'ADMIN' WHERE "email" = 'you@example.com';
```

Sign out and back in afterwards: the role is copied into the JWT at login, so an
existing session keeps the old role until it is reissued.

The admin area is available at `/admin/add-jewelry` and `/admin/edit-jewelry/:id`. Access is guarded by `proxy.ts`.

## Images

Jewelry images are stored in Cloudinary. The browser uploads them directly; the file
never passes through a server action.

The upload flow is:

1. `createUploadSignatureAction` (admin only) generates a `public_id`, timestamp,
   folder, allowed formats, and an HMAC signature. The API secret stays on the server.
2. The browser posts the file and the signed parameters to the Cloudinary upload API
   with `XMLHttpRequest`, which provides progress reporting and cancellation.
3. The server action re-validates the `image` / `imagePublicId` pair through the
   Cloudinary Admin API before writing it to the database: ownership, exact
   `secure_url`, resource type, format, and the 5 MB limit.

`Jewelry.image` stores the Cloudinary `secure_url`; `Jewelry.imagePublicId` stores the
`public_id`. The folder is `lune/dev` locally and `lune/jewelry` in production. When an
image is replaced or a jewelry item is deleted, the old asset is removed from
Cloudinary. Uploads that are cancelled or removed before saving are cleaned up through
`deleteUploadedImageAction`.

If a tab closes between upload and save, the asset can be left behind. The cleanup
script lists assets in the configured folder that are not referenced by any jewelry
row, prints them, and only deletes with an explicit flag:

```bash
npm run cloudinary:cleanup-orphans
npm run cloudinary:cleanup-orphans -- --apply
```

Assets newer than 24 hours are always skipped. Change the threshold with
`--older-than-hours=<n>`.

`next/image` uses `src/shared/lib/cloudinaryLoader.ts`, which adds
`f_auto,q_auto,w_<width>,c_limit` to Cloudinary URLs and leaves local `/_next/...`
assets, `blob:` previews, and third-party URLs unchanged. Vercel image optimization is
not used for jewelry photos.

## SEO

Canonical URLs, Open Graph and Twitter metadata, the sitemap and robots rules all
derive from one public origin: `NEXT_PUBLIC_SITE_URL`, then
`VERCEL_PROJECT_PRODUCTION_URL`, then the fallback in `src/shared/config/site.ts`.
Set `NEXT_PUBLIC_SITE_URL` explicitly when the public domain differs from the Vercel
project domain.

- `src/shared/lib/seo.ts` builds page metadata (title, description, canonical, Open
  Graph and Twitter card) and is used by every public route.
- `app/sitemap.ts` lists static pages and jewelry details; it revalidates hourly.
- `app/robots.ts` allows public pages and disallows `/admin/`, `/api/` and `/cart`.
- `public/og-image.jpg` (home) and `public/og-catalog.jpg` (catalog) are 1200×630
  JPEGs. Product pages generate a padded 1200×630 Cloudinary variant so previews
  are not cropped.

## Tests

Unit tests are fast and do not touch the database:

```bash
npm test
```

Integration tests use a real PostgreSQL database. The runner creates `<database>_test` from `DATABASE_URL` automatically (or uses `TEST_DATABASE_URL`), applies migrations, and runs the tests sequentially:

```bash
npm run test:integration
```

The integration suite covers cart operations, derived totals, jewelry server actions, and authorization. Unit tests cover the admin access decision, the proxy, validation, cart total calculation, Cloudinary signing and Admin API checks, the image URL loader, and the upload signature action.

## Deployment

The reference deployment is Vercel Hobby with a Neon Free PostgreSQL database and a
Cloudinary Free account. No persistent filesystem is required.

1. Create a Neon project and copy both connection strings: the pooled one for the app
   and the direct one for migrations. This project targets Neon in AWS Europe Central 1
   (Frankfurt); set the Vercel Function region to Frankfurt (`fra1`) in the project
   settings, because Hobby allows a single region. Both strings need SSL
   (`sslmode=require`, or `sslmode=verify-full` to pin strict verification); the app
   uses the node-postgres/pooled string.
2. Apply migrations with `DATABASE_URL` set to the direct (non-pooled) URL, then set it
   back to the pooled URL for the app:

   ```bash
   npx prisma migrate deploy
   ```

   Vercel builds do not run migrations. Repeat this step whenever a migration is added.

3. Import the repository into Vercel and set these environment variables for
   Production and Preview:
   - `DATABASE_URL`: Neon pooled connection string
   - `NEXTAUTH_SECRET`: a generated secret
   - `NEXT_PUBLIC_SITE_URL`: the public production origin, for example
     `https://lune-jewelry-bice.vercel.app`. Set it for Production only; preview
     deployments fall back to `VERCEL_PROJECT_PRODUCTION_URL`.
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
   - `CLOUDINARY_FOLDER`: `lune/jewelry` for Production, `lune/dev` for Preview.
     Always set it explicitly; the `lune/dev` default is for local development.
   - `DATABASE_POOL_MAX`: optional, defaults to `5`

   Do not set `NEXTAUTH_URL` for Preview deployments. Auth.js derives the host from the
   request on Vercel, and a fixed URL would send preview traffic to the wrong host.
   Set it for Production only if you use a custom domain that is not the request host.

   Use a separate Neon branch or database for Preview deployments, or disable them,
   so preview builds cannot modify production data.
4. Deploy. Vercel runs `npm install` (including `prisma generate`) and `next build`.
5. Promote the first user to admin directly in the database, then sign out and back in:

   ```sql
   UPDATE "User" SET "role" = 'ADMIN' WHERE "email" = 'you@example.com';
   ```

The custom image loader sends `f_auto,q_auto,w_<width>,c_limit` to Cloudinary, so the
Vercel image optimization API is not used for jewelry photos.

## Troubleshooting

- **Port 5432 is already in use** — stop the conflicting PostgreSQL instance or change the port in `docker-compose.yml` and `DATABASE_URL`.
- **Prisma client is missing or stale** — run `npm run db:generate` and restart `npm run dev`. A running dev server can keep the previous generated client in memory after a schema change.
- **Database schema is out of date** — run `npm run db:migrate`.
- **Login fails after changing the secret** — existing JWTs become invalid, so sign in again.
- **Integration tests cannot connect** — make sure the PostgreSQL container is running before `npm run test:integration`.
