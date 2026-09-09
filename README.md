# AI Portfolio Generator Prototype

A design-to-code experiment for turning structured career information into a configurable personal portfolio. The project combines a Subframe-based React interface, a typed content model and early media-generation workflows to explore where AI can accelerate portfolio creation without removing human review.

> **Prototype status:** this repository documents a product and technical exploration. It is not a production service. Sample portfolio content is fictional, publishing is stubbed and the current frontend and API both have known compile errors listed below.

This is the **AI Portfolio Generator Prototype**, not the separate Rising UI experiment. The [deployment note](./DEPLOY_INSTRUCTIONS.md) is historical and does not establish a deployable current build.

## Product question

Most portfolio builders ask people to start with an empty canvas or force every career into the same template. This prototype explores a different workflow:

1. collect a resume, profile photo, style choice and publishing preferences;
2. normalize that information into a typed content schema;
3. queue narrative, achievement, skill and media jobs;
4. validate generated image quality and focal points;
5. render the result through a reusable design system;
6. let the person review every section before publishing.

The intent is not to let a model invent a professional identity. AI is treated as an assistive layer inside a user-controlled editing and approval flow.

## What the prototype explores

- **Structured portfolio content.** A single `SiteContent` schema covers the hero, experience, achievements, skills, education, testimonials, contact modules and visual assets.
- **Design-to-code composition.** The interface began as a Subframe design and was extended into reusable React sections with configurable visibility, ordering, palettes and dark mode.
- **Progressive intake.** An intake flow captures only the information needed to assemble an initial draft, with browser-local draft persistence.
- **Asynchronous media jobs.** The API skeleton models queued resume parsing, narrative extraction, image generation, validation and upscaling work.
- **Provider abstraction.** Adapters sketch how text, image, parsing, storage and upscaling providers could be swapped without coupling the product to one vendor.
- **Human-controlled presentation.** Accent colors, template choices, integrations and optional sections remain explicit user decisions.

## System map

```text
Resume + profile photo + preferences
                  |
                  v
          Typed intake schema
                  |
          +-------+--------+
          |                |
          v                v
  Content extraction   Media generation
  and story jobs       and validation jobs
          |                |
          +-------+--------+
                  |
                  v
       Reviewable SiteContent draft
                  |
                  v
        React portfolio template
                  |
                  v
       Review -> publish (planned)
```

### Frontend

- React, TypeScript and Vite
- Subframe components and Radix UI primitives
- Framer Motion for transitions
- typed site-content context with local draft persistence
- reusable portfolio sections and multiple testimonial treatments

### API and worker skeleton

- Express and Zod routes
- BullMQ job orchestration backed by Redis
- Supabase storage and data-access scaffolding
- resume-parser and model-provider adapters
- image focal-point, sharpness and artifact checks
- pluggable upscaling experiments

## Implemented and exploratory scope

| Area | Current state |
| --- | --- |
| Typed portfolio content model | Implemented |
| Responsive portfolio sections | Implemented as a prototype |
| Theme, accent and section controls | Implemented as a prototype |
| Local draft persistence | Implemented |
| Resume and model-provider adapters | Partial scaffolding |
| Image generation and validation worker | Experimental |
| Testimonials and webhook routes | Partial scaffolding |
| Authentication and authorization | Incomplete |
| Moderation, rate limits and abuse controls | Not production-ready |
| Custom-domain publishing | Stubbed |

## Responsible-AI and trust boundaries

- All names, testimonials and performance metrics included in the demo are sample data, not verified claims.
- The narrative generator is an early heuristic with hard-coded examples. Its output requires review and should not be treated as biographical truth.
- External model and media calls still need complete authentication, consent, moderation, failure handling and cost controls.
- Identity-image workflows would require explicit user consent, clear provenance and a reliable deletion policy before deployment.
- A production version should make source evidence visible and prevent generated copy from silently introducing unsupported achievements.

## Current verification status

Rechecked on 9 September 2026 against source `f21500f`, using Node 24.4.0 and npm 11.4.2:

- locked dependency installation succeeds for the frontend with lifecycle scripts disabled;
- frontend build fails on syntax errors in `src/App.tsx`;
- frontend lint reports hook-rule, parsing and TypeScript hygiene issues;
- API dependency installation succeeds, but no server lockfile is committed, so its resolved dependency graph is not reproducible from a lockfile;
- API TypeScript build fails on a duplicate import and a missing provider reference.
- No dedicated automated test suite or GitHub Actions workflow is configured in this revision.

These are documented prototype debts rather than a production-readiness claim. No API, database, queue, model or media-provider flow was started or exercised. A mock provider is not proof of an entirely offline or validated image pipeline.

## Inspect without starting services

### Frontend

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm run build
npm run lint
```

Build and lint currently fail as described above. `npm run dev` is a Vite preview command, not a workaround that validates the source. The UI includes remote imagery and fictional sample content; do not submit real CVs, portraits or personal details to the prototype.

### API

```bash
cd server
npm install --ignore-scripts --package-lock=false --no-audit --no-fund
./node_modules/.bin/tsc --noEmit -p tsconfig.json
```

The API install resolves the manifest's current ranges because there is no server lockfile; it does not recreate a historical exact installation. Compilation still fails. A reviewed lockfile and compiled-start check are prerequisites for a reproducible integration setup, not completed work.

For a future isolated integration, see [server environment notes](./server/README.md#env). Running from `server/` reads `server/.env`, not the root `.env`, unless the path or process environment is explicitly supplied. Blank optional URL placeholders in the root example currently fail schema validation; omit unused URL keys rather than adding dummy credentials. Never commit secrets, start provider flows or infer publishing capability from the placeholder routes.

## Why this repository is public

This is a product-design and engineering case study: it shows how a generated portfolio can be modeled as a transparent system of content, jobs, validation and user approval—not just as a single prompt or opaque website generator.

## Credits and reuse

The UI began with Subframe and uses the frameworks and libraries listed in the manifests. Preserve generated component notices and third-party credits. This is public prototype source, not a claim of exclusive authorship or an established repository-wide reuse licence. Bundled fonts and external imagery require their own provenance and rights review; dependency licences do not automatically cover every asset.
