# CLOUDS IN HEAVEN — Railway deployment

This repository contains the Docker deployment wrapper for the complete Next.js website source.

## One required upload

Upload the original file **CLOUDS-IN-HEAVEN-RAILWAY-DEPLOY.zip** from the ChatGPT conversation to the root of this repository (same level as Dockerfile). Keep the filename exactly as written. Do not extract or edit it.

[Open this repository on GitHub](https://github.com/hiieulee1080-cmd/clouds-in-heaven/upload/main)

After upload, Railway can build the original site from the archive. The Dockerfile extracts the archive, runs `npm ci`, builds Next.js and starts the production server.

## Railway settings

Keep these values:
- `NEXT_PUBLIC_DEMO_MODE=true`
- `NEXT_PUBLIC_ALLOW_INDEXING=false`
- `NEXT_PUBLIC_SITE_URL`: set to the generated Railway URL after deployment.

Supabase is intentionally not configured. Keep demo mode enabled until Supabase, RLS policies, legal text and contact details have been reviewed.

The existing Vercel website is not modified by this deployment.
