import type { Admin, Property, Project } from "@/types";

/** `POST /admin/login` */
export interface LoginResponse {
  token: string;
  admin: Admin;
  message?: string;
}

/** `GET /admin/by-token` */
export interface ByTokenResponse {
  admin: Admin;
}

/** `GET /admin` */
export interface AdminsListResponse {
  admins: Admin[];
}

/** Generic `{ message }` envelope returned by many mutations. */
export interface MessageResponse {
  message?: string;
  admin?: Admin;
}

/** `GET /dashboard` */
export interface DashboardStats {
  properties: Property[];
  siteViews: number;
}

/** `GET /properties/:id` */
export interface PropertyDetailResponse {
  property: Property;
}

/** `GET /hero-property/list` */
export interface HeroPropertiesResponse {
  heroProperties: Property[];
  nonHeroProperties: Property[];
}

/** Payload to create a new admin. */
export interface CreateAdminPayload extends Partial<Admin> {
  password: string;
}

/** Payload to change the current admin's password. */
export interface UpdatePasswordPayload {
  old_password: string;
  new_password: string;
  new_password_confirmation: string;
}

export type { Admin, Property, Project };
