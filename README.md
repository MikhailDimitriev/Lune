# Lune — Fine Jewelry

Lune is a jewelry storefront built with Next.js. It includes a public catalog, authentication, a cart, and an admin area for managing jewelry items and their images.

## Features

- Public pages: home, catalog, jewelry details, about, craftsmanship, FAQ, and contacts
- Catalog search by name, sorting, type filters, and pagination
- Credentials authentication with case-insensitive emails and role-based access
- Shopping cart with add/remove actions and a derived total
- Admin area protected by role: create, edit, and delete jewelry, upload images
- Responsive header/footer, loading states, error boundary, and toast notifications

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- React 19 and TypeScript
- Tailwind CSS 4
- [Prisma 7](https://www.prisma.io/) with PostgreSQL and the `pg` driver adapter
- [Auth.js / NextAuth v5](https://authjs.dev/) with JWT sessions
- Zod 4, bcryptjs, Vitest

## Requirements

- Node.js 20.9 or newer (LTS recommended)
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

4. Fill in `NEXTAUTH_SECRET`. A generated value works well:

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

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string used by the app and Prisma. |
| `NEXTAUTH_SECRET` | Yes | Secret used to sign session tokens. Generate it with `openssl rand -base64 32`. |
| `NEXTAUTH_URL` | Yes | Public application URL, for example `http://localhost:3000`. |
| `TEST_DATABASE_URL` | No | Database used by integration tests. When omitted, the test runner derives `<database>_test` from `DATABASE_URL` and creates it if needed. |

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

The admin area is available at `/admin/add-jewelry` and `/admin/edit-jewelry/:id`. Access is guarded by `proxy.ts`.

## Images

Uploaded jewelry images are stored in `public/jewelry` and served from `/jewelry/...`. The directory is excluded from Git.

When deploying, make sure that `public/jewelry` is backed by persistent storage, or replace the file storage implementation with an object storage service (S3, R2, etc.). A read-only filesystem will prevent uploads.

## Tests

Unit tests are fast and do not touch the database:

```bash
npm test
```

Integration tests use a real PostgreSQL database. The runner creates `<database>_test` from `DATABASE_URL` automatically (or uses `TEST_DATABASE_URL`), applies migrations, and runs the tests sequentially:

```bash
npm run test:integration
```

The integration suite covers cart operations, derived totals, jewelry server actions, and authorization. Unit tests cover the admin access decision, the proxy, validation, and cart total calculation.

## Deployment

The app uses Next.js `output: "standalone"`.

1. Build the application:

   ```bash
   npm run build
   ```

2. Apply migrations against the production database:

   ```bash
   npx prisma migrate deploy
   ```

3. Start the standalone server:

   ```bash
   npm run start
   ```

Provide `DATABASE_URL`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL` in the production environment. Also mount persistent storage for uploaded images as described above.

## Troubleshooting

- **Port 5432 is already in use** — stop the conflicting PostgreSQL instance or change the port in `docker-compose.yml` and `DATABASE_URL`.
- **Prisma client is missing or stale** — run `npm run db:generate` and restart `npm run dev`. A running dev server can keep the previous generated client in memory after a schema change.
- **Database schema is out of date** — run `npm run db:migrate`.
- **Login fails after changing the secret** — existing JWTs become invalid, so sign in again.
- **Integration tests cannot connect** — make sure the PostgreSQL container is running before `npm run test:integration`.
