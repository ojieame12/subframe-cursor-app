# Portfolio Generator API (Skeleton)

This is a minimal Express + BullMQ + Supabase skeleton designed to match the architecture and endpoints outlined for the AI portfolio generator.

## Scripts

- Dev: `npm run dev` (ts in-memory)
- Build: `npm run build`
- Start: `npm start` (after build)

## Env

Use the root `.env` or create a `server/.env` and configure:

- `API_PORT` (default 8787)
- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE`
- `REDIS_URL`
- AI: `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `REPLICATE_API_TOKEN`
- Images: `IDENTITY_GEN_ENDPOINT`, `IDENTITY_GEN_AUTH`
- Logos: `BRANDFETCH_API_KEY`, `LOGO_PROVIDER`

## SQL Migrations

Run `server/sql/001_init.sql` in your Supabase/Postgres to create initial tables and indexes. Add RLS policies when wiring Supabase Auth.

## Routes

- `GET /api/health`
- Sites: `POST /api/sites/create`, `GET /api/sites/:id`, `PUT /api/sites/:id`, `POST /api/sites/:id/publish`
- Jobs: `POST /api/jobs/process`, `GET /api/jobs/:id/status`, `POST /api/jobs/batch`
- Images: `POST /api/images/generate`
- Testimonials: `POST /api/testimonials/request`, `GET /api/testimonials/:token`, `POST /api/testimonials/:token/submit`
- Webhooks: `POST /webhooks/whatsapp`, `POST /webhooks/stripe`, `POST /webhooks/github`

All handlers are stubs where external services are required. Replace TODOs with provider calls (Gemini 2.5 Flash Image, Brandfetch, 360dialog, Stripe, etc.).

## Queue

BullMQ is wired with `REDIS_URL`. `enqueueJob(name, data)` returns a job id. Add a worker process via `createJobsWorker()` in a separate runtime or behind a CLI.

## Notes

- Keep server secrets out of the Vite client; only `VITE_*` keys are safe for the browser.
- Publish flow and domain provisioning are not included; wire Vercel/Cloudflare integrations as needed.
- Content moderation and rate limits should be added before production.
