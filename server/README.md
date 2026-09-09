# Portfolio Generator API (Skeleton)

This is a minimal Express + BullMQ + Supabase skeleton designed to match the architecture and endpoints outlined for the AI portfolio generator.

**Not ready for deployment.** Frontend and API compilation failures remain in
the 9 September 2026 review. Read the [root verification status](../README.md#current-verification-status)
before attempting startup. No API, queue, database or provider flow was
exercised in that review. This project is separate from Rising UI.

## Scripts

- Dev: `npm run dev` (ts in-memory)
- Build: `npm run build`
- Start: `npm start` (after a passing build; plain-Node compiled startup still needs verification)

## Env

The entrypoint uses default dotenv loading from the process working directory.
For `cd server` followed by `npm run dev`, use **`server/.env`**. A root `.env`
is not automatically read; choosing another file requires an explicit dotenv
path or process environment. Future isolated integrations may configure:

- `API_PORT` (default 8787)
- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE`
- `REDIS_URL`
- AI: `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `REPLICATE_API_TOKEN`
- Images: `IDENTITY_GEN_ENDPOINT`, `IDENTITY_GEN_AUTH`
- Logos: `BRANDFETCH_API_KEY`, `LOGO_PROVIDER`

The root `.env.example` is a broad inventory, not a tested starter file. In the
current schema, optional `SUPABASE_URL` and `IDENTITY_GEN_ENDPOINT` keys must be
omitted when unused: blank strings are not valid URLs. Do not invent provider
credentials to pass validation. There is no committed API dependency lockfile;
see the root service-free install/typecheck steps before assuming reproducibility.

## SQL Migrations

`server/sql/001_init.sql` describes initial tables and indexes. Applying it
changes database state and is not part of source inspection. Authentication,
authorisation and row-level policies require review before any integration;
do not use a customer database to explore this scaffold.

## Routes

- `GET /api/health`
- Sites: `POST /api/sites/create`, `GET /api/sites/:id`, `PUT /api/sites/:id`, `POST /api/sites/:id/publish`
- Jobs: `POST /api/jobs/process`, `GET /api/jobs/:id/status`, `POST /api/jobs/batch`
- Images: `POST /api/images/generate`
- Testimonials: `POST /api/testimonials/request`, `GET /api/testimonials/:token`, `POST /api/testimonials/:token/submit`
- Webhooks: `POST /webhooks/whatsapp`, `POST /webhooks/stripe`, `POST /webhooks/github`

This route inventory describes a scaffold with partial implementations and
placeholders, not verified end-to-end services. Provider integration, consent,
validation and failure handling remain incomplete. Do not supply real personal
documents or run paid provider calls as a source-review step.

## Queue

BullMQ is wired with `REDIS_URL`. `enqueueJob(name, data)` returns a job id. Add a worker process via `createJobsWorker()` in a separate runtime or behind a CLI.

## Notes

- Keep server secrets out of the Vite client; only `VITE_*` keys are safe for the browser.
- Publish flow and domain provisioning are not included; wire Vercel/Cloudflare integrations as needed.
- Content moderation and rate limits should be added before production.
