# Coding Conventions

1. **Never call the backend directly from a component.** No `axios`/`fetch`, no
   URL building, no `process.env`, and **no manual auth headers** — the API
   client attaches the JWT automatically. Always use a service.

   ```ts
   // ❌  await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/admin`, { headers: { Authorization: `Bearer ${token}` }})
   // ✅  import { adminsService } from "@/services"; const admins = await adminsService.list();
   ```

2. **Read configuration only from `lib/config/env.ts`.** New variable → add it there and to `.env.example`.

3. **Domain types** (`Admin`, `Property`, `Project`, `Blog`) live in `src/types`.
   API request/response shapes live in `lib/api/types.ts`.

4. **Auth**: the token lives in `localStorage` under `token`; the in-memory copy
   is `authStore`. Read it via `getToken()` if you ever need it directly, but you
   usually shouldn't — the interceptor handles requests.

5. **Errors**: services reject with `ApiError { message, status, data }`. Catch,
   log with `console.error`, and show a `toast`. Don't leave `console.log` debugging in.

6. **Forms**: use react-hook-form + zod (as the add/edit pages do). Upload media
   through `PhotosUploader`/`VideosUploader`, which return CDN URLs.

7. **Styling**: Tailwind + the TailAdmin theme tokens; compose classes with `cn()`.
   Dark mode is class-based — keep `dark:` variants working.

8. **i18n**: user-facing copy goes through `t("key")` and must exist in both
   `public/locales/en` and `public/locales/es`. Default language is Spanish.

9. **Imports**: use the `@/` alias and prefer the `@/services` barrel.

10. Run `npm run lint` and ensure `npm run build` passes before committing.

## Known clean-up opportunities (optional, for the next team)
- **Edit pages cast the fetched entity to `any`** (`projects/edit`, `properties/edit`)
  because the form uses fields not present on the strict `Project`/`Property`
  types (e.g. `delivery_time`, object-shaped `amenities`). Aligning the domain
  types with the real API payloads would remove these casts.
- **Raw `<img>` tags** in `Header` and `Uploader` trigger Next.js warnings;
  migrating to `next/image` improves performance.
- **`blogs/page.tsx` is almost entirely commented out** — either finish wiring it
  to a `blogsService` (easy to add following the existing pattern) or remove it.
- **Large form pages** (`properties/add` ~400+ lines, `PropertySearch` ~400) could
  be split into smaller field-group components.
