# Historical Netlify deployment notes

**These notes do not establish a deployable current build.** The earlier
assertion that the build succeeded and was ready to deploy is superseded by
the [current verification status](./README.md#current-verification-status).
The 9 September 2026 review reproduced frontend and API compilation failures.
No deployment was performed in that review.

## Configuration retained for reference

The checked-in `netlify.toml` describes a frontend build with:

- command: `npm run build`;
- output directory: `dist`;
- a catch-all SPA rewrite to `/index.html`;
- a historical Node 18 build setting.

These are configuration values, not evidence of a successful build, complete
image assets, correct routing on a hosted site or current runtime compatibility.
The latest local review used Node 24.4.0; the old hosting runtime has not been
reconciled or revalidated. A `dist` directory left from another checkout is not
proof that the current source compiles.

## Before any new deployment

1. Resolve the frontend and API compiler failures and pass the documented checks
   from a clean, reproducible installation.
2. Choose and verify a supported runtime and API dependency lockfile. Verify
   plain-Node API startup separately from TypeScript compilation.
3. Review authentication, authorisation, media validation, consent, provider
   integration and cost controls. Publishing and custom domains remain stubbed.
4. Confirm image/font provenance and reuse rights; keep fictional content
   clearly labelled and secrets out of the frontend bundle.
5. Define a new, reviewed hosting plan and verify the deployed routes and assets.

The public repository is the AI Portfolio Generator Prototype, not Rising UI
or Nathan's current portfolio website. The old instant-production-deploy
commands are intentionally no longer presented as a working setup path.
