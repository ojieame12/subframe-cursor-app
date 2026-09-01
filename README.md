# AI Portfolio Generator Prototype

A design-to-code experiment for turning structured career information into a configurable personal portfolio. The project combines a Subframe-based React interface, a typed content model and early media-generation workflows to explore where AI can accelerate portfolio creation without removing human review.

> **Prototype status:** this repository documents active product and technical exploration. It is not a production service. Sample portfolio content is fictional, publishing is stubbed and the current frontend and API both have known compile errors listed below.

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

Checked on 1 September 2026:

- dependency installation succeeds for the frontend;
- frontend build fails on syntax errors in `src/App.tsx`;
- frontend lint reports hook-rule, parsing and TypeScript hygiene issues;
- API dependency installation succeeds;
- API TypeScript build fails on a duplicate import and a missing provider reference.

These are documented prototype debts rather than a production-readiness claim.

## Run locally

### Frontend

```bash
npm install
npm run dev
```

### API

```bash
cd server
npm install
npm run dev
```

Copy `.env.example` to a local `.env` and add only the services you are testing. Never commit credentials or provider tokens.

## Why this repository is public

This is a product-design and engineering case study: it shows how a generated portfolio can be modeled as a transparent system of content, jobs, validation and user approval—not just as a single prompt or opaque website generator.
