import { apiClient, getToken, TOKEN_STORAGE_KEY } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { Admin } from "@/types";
import type { LoginResponse, ByTokenResponse } from "@/lib/api/types";

/**
 * Authentication operations. The JWT is persisted in localStorage; the API
 * client's request interceptor reads it from there and attaches the
 * Authorization header automatically, so callers never pass it by hand.
 */
export const authService = {
  /** Exchange credentials for a token, persist it, and return the session. */
  async login(email: string, password: string): Promise<LoginResponse> {
    const { data } = await apiClient.post<LoginResponse>(endpoints.auth.login, {
      email,
      password,
    });
    if (typeof window !== "undefined") {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, data.token);
    }
    return data;
  },

  /** Clear the stored token. */
  logout(): null {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
    return null;
  },

  /** Restore a session from the stored token (used on app start). */
  async restoreSession(): Promise<{ admin: Admin; token: string } | null> {
    const token = getToken();
    if (!token) return null;
    const { data } = await apiClient.get<ByTokenResponse>(endpoints.auth.byToken);
    return { admin: data.admin, token };
  },
};
