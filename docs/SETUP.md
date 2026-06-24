# Setup & Operations

## Prerequisites
- Node.js 18.18+ (Node 20 LTS recommended).
- npm (a `package-lock.json` is committed).
- Access to: the backend API, a Google Maps API key, and a Cloudinary account.

## Local development
```bash
npm install
cp .env.example .env.local      # fill in real values
npm run dev                     # http://localhost:3000
```

### Environment variables
| Variable                               | Example                         | Notes                                                  |
| -------------------------------------- | ------------------------------- | ------------------------------------------------------ |
| `NEXT_PUBLIC_API_URL`                  | `https://api.realtorcaribe.com` | No trailing slash. Used as the axios `baseURL`.        |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`      | `AIza...`                       | Enable Maps JavaScript, Places, Geocoding. Restrict to your domains. |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`    | `realtorcaribe`                 | Cloudinary dashboard.                                  |
| `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` | `unsigned_admin`                | Must be an **unsigned** preset.                        |

> **Migration note:** the video uploader previously read `CLOUDINARY_CLOUD_NAME` /
> `CLOUDINARY_UPLOAD_PRESET` (no `NEXT_PUBLIC_` prefix), so those values never
> reached the browser and video uploads failed silently. `lib/config/env.ts`
> now reads the prefixed names (with a fallback). Set the `NEXT_PUBLIC_` versions
> in every environment.

## Building & deploying
```bash
npm run build   # type-checks + builds all routes
npm run start   # serve the production build
```
Deployed on **Vercel**: connect the repo, add the env vars under Project
Settings → Environment Variables, and Vercel runs `next build` automatically.

## Authentication model
- Login (`POST /admin/login`) returns a JWT, stored in `localStorage` under the
  key `token`.
- The API client's **request interceptor** attaches `Authorization: Bearer <token>`
  to every request automatically — components never handle the header.
- On app start, the root layout calls `authService.restoreSession()`
  (`GET /admin/by-token`) to rehydrate the logged-in admin; failure clears the token.
- Logout removes the token from `localStorage`.

## Troubleshooting
| Symptom                                       | Likely cause / fix                                                   |
| --------------------------------------------- | -------------------------------------------------------------------- |
| Redirected to the login screen unexpectedly   | Missing/expired token, or `GET /admin/by-token` failing.             |
| All API calls return status 0                 | `NEXT_PUBLIC_API_URL` unset/wrong, backend down, or CORS-blocked.    |
| Photo/video uploads fail                      | Cloudinary env vars missing the `NEXT_PUBLIC_` prefix or not unsigned. |
| Map / location picker blank                   | Missing `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` or required APIs disabled. |
| `Invalid src prop ... hostname not configured`| Add the image host to `images.remotePatterns` in `next.config.mjs`.  |
