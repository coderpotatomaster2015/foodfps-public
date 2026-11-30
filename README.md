# FoodFPS

FoodFPS is a browser-based multiplayer game. This repository contains the public frontend used by the GitHub Pages deployment. The original development repository and backend implementation remain separate.

## Deployment

The `main` branch is built with Vite and deployed to GitHub Pages by `.github/workflows/deploy.yml`. The Vite base path is configured for this repository (`/foodfps-public/`). The workflow creates a `404.html` copy of the built application so React Router routes continue to load on GitHub Pages.

## Supabase configuration

The frontend connects to the existing Supabase project using its public URL, project ID, and **publishable** browser key in `.env.production`. A Supabase publishable key is designed to be exposed in browser code; it is not an administrative credential. Database security must be enforced with Row Level Security and server-side authorization. Never place a Supabase service-role key, database password, private API key, or other privileged secret in this repository or in any `VITE_` variable.

For local development, copy `.env.example` to `.env.local` and supply the public frontend configuration.

## Local development

```bash
npm install
npm run dev
```

Build for production with `npm run build`.
