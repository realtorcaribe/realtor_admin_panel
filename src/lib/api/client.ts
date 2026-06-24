import axios, { AxiosError, AxiosInstance } from "axios";
import { env } from "@/lib/config/env";

/** localStorage key under which the admin JWT is stored after login. */
export const TOKEN_STORAGE_KEY = "token";

/**
 * Pre-configured axios instance used by every service module.
 * ---------------------------------------------------------------------------
 * Two interceptors do the work that used to be repeated in every component:
 *
 *  1. REQUEST  – automatically attaches `Authorization: Bearer <token>` from
 *     localStorage, so no component ever has to pass auth headers by hand.
 *  2. RESPONSE – converts every failure into a consistent `ApiError`, so
 *     callers handle one predictable error shape.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: env.apiUrl,
  timeout: 30_000,
  headers: { "Content-Type": "application/json" },
});

/** Read the stored auth token (browser only). */
export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_STORAGE_KEY);
}

apiClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/** Normalised error thrown by all service calls. */
export class ApiError extends Error {
  /** HTTP status code, or 0 for network/timeout errors. */
  readonly status: number;
  /** Raw response body returned by the backend, if any. */
  readonly data: unknown;

  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    const status = error.response?.status ?? 0;
    const message =
      error.response?.data?.message ??
      error.message ??
      "An unexpected network error occurred.";
    return Promise.reject(new ApiError(message, status, error.response?.data));
  },
);
