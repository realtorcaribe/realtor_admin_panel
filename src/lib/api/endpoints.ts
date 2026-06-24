/**
 * Central registry of every backend REST endpoint the admin panel consumes.
 * Paths are RELATIVE to `env.apiUrl` (configured on the axios client).
 */
export const endpoints = {
  auth: {
    /** POST – exchange credentials for a JWT. */
    login: "/admin/login",
    /** GET – resolve the current admin from the stored token. */
    byToken: "/admin/by-token",
  },

  admins: {
    /** GET – list all admins. */
    list: "/admin",
    /** POST – create a new admin account. */
    register: "/admin/register",
    /** PUT – update an admin (also used for the profile in Settings). */
    update: (id: string | number) => `/admin/${id}`,
    /** PUT – change the current admin's password. */
    updatePassword: "/admin/update-password",
  },

  dashboard: {
    /** GET – dashboard statistics (properties + site views). */
    stats: "/dashboard",
  },

  properties: {
    /** GET – list all properties. */
    list: "/properties",
    /** GET – a single property by id. */
    byId: (id: string | number) => `/properties/${id}`,
    /** POST – create a property. */
    create: "/properties",
    /** PUT – update a property by id. */
    update: (id: string | number) => `/properties/${id}`,
  },

  projects: {
    /** GET – list all projects. */
    list: "/projects",
    /** GET – a single project by id. */
    byId: (id: string | number) => `/projects/${id}`,
    /** POST – create a project. */
    create: "/projects",
    /** PUT – update a project by id. */
    update: (id: string | number) => `/projects/${id}`,
  },

  heroProperties: {
    /** GET – hero + non-hero property lists. */
    list: "/hero-property/list",
    /** POST – add a property to the hero section. */
    add: (id: string | number) => `/hero-property/add/${id}`,
    /** DELETE – remove a property from the hero section. */
    remove: (id: string | number) => `/hero-property/remove/${id}`,
  },
} as const;
