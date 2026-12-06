# Factory Traffic & Bay Interlock

Phase 1 project foundation for a factory traffic and bay interlock system. The repository is a pnpm monorepo with separate web, API, domain, and database packages. No traffic scheduling or signal behavior is implemented.

## Requirements

- Node.js 20.19 or newer
- pnpm 11.25 or newer

## Setup

```sh
cp .env.example .env
pnpm install
pnpm db:generate
pnpm db:migrate
pnpm dev
```

The web app runs at <http://localhost:3000>; the API runs at <http://localhost:4000>. API health is available at <http://localhost:4000/api/health>.

## Checks

```sh
pnpm build
pnpm typecheck
pnpm test
pnpm db:status
```

## Environment

See [`.env.example`](.env.example). `API_PORT` and `API_HOST` configure Express, `FRONTEND_ORIGIN` controls CORS, `NEXT_PUBLIC_API_URL` sets the web app's API address, and `DATABASE_URL` configures Prisma's SQLite file. The web and API load the root `.env` during local development.

## Structure

```text
apps/web/          Next.js App Router application
apps/api/          Express API
packages/domain/   Framework-independent domain package
packages/database/ Prisma schema and reusable client
docs/              Project notes
```
