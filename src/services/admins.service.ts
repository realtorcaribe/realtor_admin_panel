import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { Admin } from "@/types";
import type {
  AdminsListResponse,
  CreateAdminPayload,
  MessageResponse,
  UpdatePasswordPayload,
} from "@/lib/api/types";

/** CRUD for admin accounts plus the current admin's password change. */
export const adminsService = {
  /** List all admins. */
  async list(): Promise<Admin[]> {
    const { data } = await apiClient.get<AdminsListResponse>(endpoints.admins.list);
    return data.admins;
  },

  /** Create a new admin account. */
  async create(payload: CreateAdminPayload): Promise<MessageResponse> {
    const { data } = await apiClient.post<MessageResponse>(endpoints.admins.register, payload);
    return data;
  },

  /** Update an admin (also used for the current admin's profile in Settings). */
  async update(id: string | number, payload: Partial<Admin>): Promise<MessageResponse> {
    const { data } = await apiClient.put<MessageResponse>(endpoints.admins.update(id), payload);
    return data;
  },

  /** Change the current admin's password. */
  async updatePassword(payload: UpdatePasswordPayload): Promise<MessageResponse> {
    const { data } = await apiClient.put<MessageResponse>(
      endpoints.admins.updatePassword,
      payload,
    );
    return data;
  },
};
