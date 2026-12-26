# CLOUDS IN HEAVEN — Railway deployment

This repository is the deployment wrapper for the complete Next.js source bundle.

## Required source file

Upload the complete file `CLOUDS-IN-HEAVEN-RAILWAY-DEPLOY.zip` to this repository's root (same level as this Dockerfile). Do not extract it, rename it, or replace individual assets.

The Dockerfile extracts the archive, installs the locked dependencies, builds the original Next.js application, and starts it on Railway's assigned port.

## Railway environment variables

- `NEXT_PUBLIC_DEMO_MODE=true`
- `NEXT_PUBLIC_ALLOW_INDEXING=false`
- `NEXT_PUBLIC_SITE_URL=https://<generated-domain>` (set after Railway generates the domain)

Supabase remains unconfigured intentionally. The website should stay in demo mode until a Supabase project, RLS policies, and legal/contact content have been reviewed.

## Important

The ZIP file is the complete deployable source. Without it, a Railway build cannot succeed.
