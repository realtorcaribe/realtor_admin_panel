# API & Service Layer

All backend communication goes through the **service layer**. Components never
call axios directly, build URLs, read `process.env`, or set auth headers.

```
component  →  services/*.service.ts  →  lib/api/client.ts  →  backend
```

## Building blocks
- **`lib/config/env.ts`** — single source of truth for configuration.
- **`lib/api/client.ts`** — exports `apiClient` (axios) and `ApiError`.
  - `baseURL = env.apiUrl`, `timeout = 30s`.
  - **Request interceptor**: attaches `Authorization: Bearer <token>` from `localStorage`.
  - **Response interceptor**: converts every failure into `ApiError { message, status, data }` (`status` 0 = network/timeout).
- **`lib/api/endpoints.ts`** — every backend path, grouped by resource.
- **`lib/api/types.ts`** — request/response shapes; domain models come from `@/types`.

## Services reference

```ts
import { propertiesService, authService, ApiError } from "@/services";
```

### authService
| Function                      | Method & path           | Notes                                            |
| ----------------------------- | ----------------------- | ------------------------------------------------ |
| `login(email, password)`      | `POST /admin/login`     | Stores the JWT in localStorage; returns session. |
| `logout()`                    | — (local)               | Clears the stored token.                         |
| `restoreSession()`            | `GET /admin/by-token`   | Rehydrates the admin from the stored token.      |

### adminsService
| Function                  | Method & path                |
| ------------------------- | ---------------------------- |
| `list()`                  | `GET /admin`                 |
| `create(payload)`         | `POST /admin/register`       |
| `update(id, payload)`     | `PUT /admin/:id`             |
| `updatePassword(payload)` | `PUT /admin/update-password` |

### propertiesService
| Function               | Method & path           |
| ---------------------- | ----------------------- |
| `list()`               | `GET /properties`       |
| `getById(id)`          | `GET /properties/:id`   |
| `create(payload)`      | `POST /properties`      |
| `update(id, payload)`  | `PUT /properties/:id`   |

### projectsService
| Function               | Method & path        |
| ---------------------- | -------------------- |
| `list()`               | `GET /projects`      |
| `getById(id)`          | `GET /projects/:id`  (normalises flat vs nested) |
| `create(payload)`      | `POST /projects`     |
| `update(id, payload)`  | `PUT /projects/:id`  |

### heroPropertiesService
| Function       | Method & path                  |
| -------------- | ------------------------------ |
| `list()`       | `GET /hero-property/list`      |
| `add(id)`      | `POST /hero-property/add/:id`  |
| `remove(id)`   | `DELETE /hero-property/remove/:id` |

### dashboardService
| Function       | Method & path     |
| -------------- | ----------------- |
| `getStats()`   | `GET /dashboard`  |

### mediaService (Cloudinary — third-party)
| Function              | Target                                  | Returns           |
| --------------------- | --------------------------------------- | ----------------- |
| `uploadImage(file)`   | `POST api.cloudinary.com/.../image/upload` | secure CDN URL |
| `uploadVideo(file)`   | `POST api.cloudinary.com/.../video/upload` | secure CDN URL |

### Generic delete
The reusable `Delete` component takes an `api` prop (a relative path like
`/properties/123`) and calls `apiClient.delete(api)`, so the auth header is
attached automatically.

## Usage pattern
```ts
try {
  setLoading(true);
  const data = await propertiesService.list();
  setProperties(data);
} catch (err) {
  toast.error(err instanceof ApiError ? err.message : "Something went wrong");
} finally {
  setLoading(false);
}
```

## Adding/changing an endpoint
1. Edit the path in `lib/api/endpoints.ts`.
2. Add types to `lib/api/types.ts` if needed.
3. Add a typed function to the relevant `services/*.service.ts` (export from `services/index.ts` if new).
4. Call it from the component — no URLs, env reads, or auth headers there.
