/**
 * Barrel export for the service layer. Import from "@/services":
 *
 *   import { propertiesService, authService, ApiError } from "@/services";
 */
export { authService } from "./auth.service";
export { adminsService } from "./admins.service";
export { dashboardService } from "./dashboard.service";
export { propertiesService } from "./properties.service";
export { projectsService } from "./projects.service";
export { heroPropertiesService } from "./heroProperties.service";
export { mediaService } from "./media.service";

export { ApiError, getToken } from "@/lib/api/client";
export type {
  LoginResponse,
  ByTokenResponse,
  AdminsListResponse,
  MessageResponse,
  DashboardStats,
  PropertyDetailResponse,
  HeroPropertiesResponse,
  CreateAdminPayload,
  UpdatePasswordPayload,
} from "@/lib/api/types";
