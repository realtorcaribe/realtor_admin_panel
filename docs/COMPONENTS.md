# Component Reference

Components live under `src/components/`. (Client) = uses browser features.

## Layout & navigation
| Component | File | Responsibility |
| --------- | ---- | -------------- |
| `DefaultLayout` | `Layouts/DefaultLayout.tsx` | App frame: Sidebar + Header + main content area; wraps every authenticated page. |
| `Sidebar` | `Sidebar/index.tsx` | Left navigation menu (sections, collapsible groups); uses `SidebarItem` / `SidebarDropdown`. |
| `SidebarItem` | `Sidebar/SidebarItem.tsx` | A single nav link with active state. |
| `SidebarDropdown` | `Sidebar/SidebarDropdown.tsx` | Nested nav group. |
| `Header` | `Header/index.tsx` | Top bar: logo, dark-mode switch, language toggle, logout. |
| `DarkModeSwitcher` | `Header/DarkModeSwitcher.tsx` | Toggles light/dark via `useColorMode`. |
| `Breadcrumb` | `Breadcrumbs/Breadcrumb.tsx` | Page title + breadcrumb trail. |
| `TranslateButton` | `TranslateButton/index.tsx` | Switches i18n language (es/en). |
| `ClickOutside` | `ClickOutside.tsx` | Utility wrapper that fires a callback on outside click (dropdowns/menus). |
| `Loader` | `common/Loader/index.tsx` | Full-screen spinner shown during async loads. |

## Auth
| Component | File | Data | Responsibility |
| --------- | ---- | ---- | -------------- |
| `Login` (Client) | `Login/index.tsx` | `authService.login` | Login screen; on success stores the session and redirects to the dashboard. The root layout renders this whenever there's no logged-in admin. |
| `Logout` (Client) | `Logout/index.tsx` | `authService.logout` | Confirmation modal that clears the session and returns to login. |

## Dashboard & charts
| Component | File | Data | Responsibility |
| --------- | ---- | ---- | -------------- |
| `Dashboard` (Client) | `Dashboard/index.tsx` | `dashboardService.getStats` | Dashboard body: stat cards + a donut chart of properties and site-view totals. |
| `CardDataStats` | `CardDataStats.tsx` | props | Single KPI stat card (title, value, icon, trend). |
| `ChartOne` | `Charts/ChartOne.tsx` | props | ApexCharts area/line chart (template). |
| `ChartThree` | `Charts/ChartThree.tsx` | props | ApexCharts donut chart (template). |

## Domain widgets
| Component | File | Data | Responsibility |
| --------- | ---- | ---- | -------------- |
| `Delete` (Client) | `Delete/index.tsx` | `apiClient.delete(api)` | Reusable delete button + confirm modal; takes an `api` path and optional `fetch` refetch callback. Auth handled by the client interceptor. |
| `SearchCard` (Client) | `PropertySearch/search.tsx` | — | The property filter panel used on the properties list (type, bathrooms, status, nearby infrastructure, amenities, location). Emits the selected filters to the parent. ~400 lines. |
| `PhotosUploader` (Client) | `Uploader/index.tsx` | `mediaService.uploadImage` | Drag/drop image uploader; validates count/size/type, compresses client-side, uploads to Cloudinary, returns URLs via `onChange`. |
| `VideosUploader` (Client) | `VideoUploader/index.tsx` | `mediaService.uploadVideo` | Same pattern for video (now using the fixed Cloudinary config). |

## Pages (in `src/app/`)
| Page | Data | Responsibility |
| ---- | ---- | -------------- |
| `properties/page.tsx` | `propertiesService.list` | List + client-side search/filter; row actions: edit, delete (`Delete`). |
| `properties/add` | `propertiesService.create` | Large react-hook-form (+ zod) with image/video uploaders, amenities, Google-Maps location picker. |
| `properties/edit/[id]` | `propertiesService.getById` / `update` | Same form pre-filled from the existing property. |
| `projects/page.tsx` | `projectsService.list` | Project list + delete. |
| `projects/add` | `projectsService.create` + `propertiesService.list` | Create a project; can attach existing properties. |
| `projects/edit/[id]` | `projectsService.getById` / `update` | Edit a project. |
| `hero-properties/page.tsx` | `heroPropertiesService.*` | Two tabs (hero / non-hero); add or remove properties from the public homepage hero. |
| `admins/page.tsx` | `adminsService.*` | List admins; modal form to create/edit; delete. |
| `settings/page.tsx` | `adminsService.update` / `updatePassword` | Edit the current admin's profile and change password. |

## Design-system primitives — `components/ui/`
shadcn/ui (Radix + Tailwind + CVA) building blocks: `accordion`, `avatar`,
`badge`, `button`, `card`, `dialog`, `dropdown-menu`, `input`, `label`,
`progress`, `radio-group`, `resizable`, `select`, `separator`, `sheet`,
`skeleton`, `switch`, `textarea`. Reuse these; add new ones with the shadcn CLI.
