# Realtor Caribe — Admin Panel

Internal admin dashboard for **[realtorcaribe.com](https://realtorcaribe.com)**.
Staff use it to manage property listings, development projects, the public
homepage hero selection, admin accounts, and their own profile, and to view
dashboard statistics.

Built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, and
**Tailwind CSS**, on top of the TailAdmin/NextAdmin dashboard template. It is a
fully client-rendered SPA-style app that talks to a separate REST backend
through a typed **service layer**, with JWT auth, Google Maps, TinyMCE rich
text, ApexCharts, and Cloudinary uploads.

> **New here?** Read in this order:
> 1. [`docs/SETUP.md`](docs/SETUP.md) — run it locally.
> 2. [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — how it's laid out.
> 3. [`docs/API.md`](docs/API.md) — auth + the service layer.
> 4. [`docs/COMPONENTS.md`](docs/COMPONENTS.md) — what each component does.
> 5. [`docs/CONVENTIONS.md`](docs/CONVENTIONS.md) — coding standards.

## Quick start

```bash
npm install
cp .env.example .env.local      # fill in the values
npm run dev                     # http://localhost:3000
```

## Scripts

| Command         | Purpose                                  |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Dev server with hot reload.              |
| `npm run build` | Production build (also type-checks).     |
| `npm run start` | Serve the production build.              |
| `npm run lint`  | ESLint via next lint.                    |

## Environment variables

| Variable                               | Required | Purpose                                     |
| -------------------------------------- | -------- | ------------------------------------------- |
| `NEXT_PUBLIC_API_URL`                  | yes      | Base URL of the backend REST API.           |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`      | yes      | Google Maps JS (Maps + Places + Geocoding). |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`    | uploads  | Cloudinary cloud name.                      |
| `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` | uploads  | Cloudinary unsigned upload preset.          |

All `process.env` access is centralised in `src/lib/config/env.ts`.

## Structure (high level)

```
src/app/            App Router routes (one folder per admin section)
src/components/     UI components (feature folders + ui/ primitives)
src/services/       Typed API service layer (one module per backend resource)
src/lib/api/        Configured axios client (auth + error interceptors), endpoints, types
src/lib/config/     Typed environment configuration
src/store/          Zustand stores (auth session, Google Maps load flag)
src/hooks/          Reusable hooks (auth wrappers, color mode, maps loader)
src/constants/      Static option lists and amenity catalogues
src/types/          Domain models (Admin, Property, Project, Blog) + view-model types
src/css, src/fonts  Satoshi font + template base styles
docs/               Detailed handover documentation
```

## Deployment

Deployed on **Vercel** (`vercel.json` included). Set the environment variables
in the Vercel project settings. See [`docs/SETUP.md`](docs/SETUP.md#deployment).
