# Architecture

## Overview
The admin panel is a **fully client-rendered** Next.js App Router app (every
route is a Client Component). There is no backend logic here — it renders UI and
talks to a separate REST API through a typed service layer. Authentication is
JWT-based and handled transparently by the API client.

```
  Browser (React Client Components)
        │  call a typed function
        ▼
  services/*.service.ts          ← one module per backend resource
        │  use the shared client
        ▼
  lib/api/client.ts (axios)      ← baseURL + AUTH interceptor + error normalisation
        │
        ▼
  Backend REST API (NEXT_PUBLIC_API_URL)
```

Third-party path: **Cloudinary** image/video uploads go directly to Cloudinary
(`services/media.service.ts`), not through the backend.

## The auth interceptor (key idea)
Instead of every component reading the token and setting an `Authorization`
header, the axios client has a **request interceptor** that reads the JWT from
`localStorage` and attaches it to every request. This removed dozens of repeated
header blocks and means new code is authenticated for free.

## Layered responsibilities
| Layer       | Location              | Responsibility                                              | Must NOT                          |
| ----------- | --------------------- | ----------------------------------------------------------- | --------------------------------- |
| Config      | `lib/config/env.ts`   | Read & type all env vars (single source of truth).          | Hold business logic.              |
| API client  | `lib/api/client.ts`   | axios instance, auth header, `ApiError` normalisation.      | Know specific endpoints.          |
| Endpoints   | `lib/api/endpoints.ts`| Registry of every backend path.                             | Make requests.                    |
| API types   | `lib/api/types.ts`    | Request payloads & response envelope shapes.                | Import React.                     |
| Services    | `services/*`          | Resource-oriented functions returning parsed, typed data.   | Touch the DOM/React state.        |
| UI          | `app/`, `components/` | Render, hold local state, call services, present data.      | Build URLs / read `process.env` / set auth headers. |

## End-to-end example: editing a property
1. User opens `/properties/edit/123`.
2. The page reads `id` from the route and calls `propertiesService.getById("123")`.
3. The service calls `apiClient.get("/properties/123")`; the interceptor adds the JWT, the base URL is prepended.
4. The typed property is loaded into the react-hook-form via `setValue(...)`.
5. On submit, `propertiesService.update("123", data)` sends the `PUT`; success toasts and routes back to `/properties`.

## Folder-by-folder
### `src/app/` — routes
| Route                 | File                              | Purpose                                            |
| --------------------- | --------------------------------- | -------------------------------------------------- |
| `/`                   | `app/page.tsx`                    | Dashboard (stats + charts).                        |
| `/properties`         | `app/properties/page.tsx`         | Property list with search/filter + delete.         |
| `/properties/add`     | `app/properties/add/page.tsx`     | Create a property (big react-hook-form).           |
| `/properties/edit/:id`| `app/properties/edit/[id]/page.tsx`| Edit a property.                                   |
| `/projects`           | `app/projects/page.tsx`           | Project list + delete.                             |
| `/projects/add`       | `app/projects/add/page.tsx`       | Create a project.                                  |
| `/projects/edit/:id`  | `app/projects/edit/[id]/page.tsx` | Edit a project.                                    |
| `/hero-properties`    | `app/hero-properties/page.tsx`    | Choose which properties appear in the public hero. |
| `/admins`             | `app/admins/page.tsx`             | Manage admin accounts (CRUD).                      |
| `/settings`           | `app/settings/page.tsx`           | Current admin's profile + password.                |
| `/blogs`              | `app/blogs/page.tsx`              | Blog management (currently commented-out/disabled).|
| (shell)               | `app/layout.tsx`                  | Auth gate, i18n provider, Google Maps loader, toaster. |

### `src/services/` — API service layer
`auth`, `admins`, `dashboard`, `properties`, `projects`, `heroProperties`,
`media`. Import via the barrel: `import { propertiesService } from "@/services"`.
Full reference in [`API.md`](API.md).

### `src/lib/`
- `api/` — axios client (auth + error interceptors), endpoint registry, API types.
- `config/env.ts` — typed environment access.
- `utils.ts` — `cn()` class merge helper.
- `amenities.ts` — amenity grouping logic shared with the public site.

### `src/store/` (Zustand)
- `authStore.ts` — current `user` (Admin) and `token` in memory; the durable copy lives in `localStorage`.
- `GoogleMapsStore.ts` — `isLoaded` flag for the Maps script.

### `src/hooks/`
- `auth.ts` — thin `login`/`logout`/`loginBack` wrappers around `authService`.
- `useGoogleMapsApi.ts` — loads the Maps JS API with `places`/`geocoding`.
- `useColorMode.tsx`, `useLocalStorage.tsx` — dark-mode and persisted-state helpers.

### `src/constants/`, `src/types/`
Static option lists / amenity catalogues, and the exported domain models
(`Admin`, `Property`, `Project`, `Blog`) plus assorted template view-model types.

## Styling
Tailwind CSS with the TailAdmin theme (`tailwind.config.ts`), the local
**Satoshi** font (`src/css/satoshi.css`, `src/fonts`), dark-mode support via a
`class` strategy, and ApexCharts for data viz.
