/**
 * Thin backward-compatible wrappers around `authService`.
 * Existing imports (`login`, `logout`, `loginBack`) keep working; the actual
 * implementation now lives in `@/services/auth.service`.
 */
import { authService } from "@/services";

export const login = (email: string, password: string) => authService.login(email, password);

export const logout = async () => authService.logout();

export const loginBack = () => authService.restoreSession();
