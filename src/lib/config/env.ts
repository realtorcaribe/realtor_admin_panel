/**
 * Centralised, typed access to environment variables.
 * ---------------------------------------------------------------------------
 * This is the SINGLE place in the app where `process.env` is read. Every other
 * module imports from here, giving one source of truth, compile-time typing,
 * and a clear list of the configuration the admin panel expects (see
 * `.env.example`).
 *
 * Next.js rule: only variables prefixed with `NEXT_PUBLIC_` are inlined into
 * the browser bundle. Since this is a fully client-rendered admin panel, every
 * variable it uses must carry that prefix.
 *
 * The video uploader originally read `CLOUDINARY_*` (no prefix), so those
 * values were always `undefined` in the browser and video uploads failed
 * silently. We now read the correctly-prefixed `NEXT_PUBLIC_CLOUDINARY_*`
 * names (with a fallback to the old ones) and share them across both uploaders.
 */

function readEnv(value: string | undefined, name: string, required = false): string {
  if (!value && required && process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.warn(`[env] Missing environment variable: ${name}`);
  }
  return value ?? "";
}

export const env = {
  /** Base URL of the backend REST API, e.g. https://api.realtorcaribe.com */
  apiUrl: readEnv(process.env.NEXT_PUBLIC_API_URL, "NEXT_PUBLIC_API_URL", true),

  /** Google Maps JavaScript API key (Places + Geocoding enabled). */
  googleMapsApiKey: readEnv(
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
    "NEXT_PUBLIC_GOOGLE_MAPS_API_KEY",
    true,
  ),

  /** Cloudinary unsigned upload configuration (image + video uploaders). */
  cloudinary: {
    cloudName: readEnv(
      process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? process.env.CLOUDINARY_CLOUD_NAME,
      "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME",
    ),
    uploadPreset: readEnv(
      process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET ?? process.env.CLOUDINARY_UPLOAD_PRESET,
      "NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET",
    ),
  },
} as const;

export type Env = typeof env;
