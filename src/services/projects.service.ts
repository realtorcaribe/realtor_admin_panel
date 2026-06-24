import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { Project } from "@/types";
import type { MessageResponse } from "@/lib/api/types";

/** CRUD for development projects. */
export const projectsService = {
  /** List all projects. */
  async list(): Promise<Project[]> {
    const { data } = await apiClient.get<Project[]>(endpoints.projects.list);
    return data;
  },

  /**
   * Fetch a single project by id. The backend may return it nested under
   * `project` or flat, so both shapes are normalised here.
   */
  async getById(id: string | number): Promise<Project> {
    const { data } = await apiClient.get<{ project?: Project } & Project>(
      endpoints.projects.byId(id),
    );
    return data.project ?? (data as Project);
  },

  /** Create a project. */
  async create(payload: Record<string, unknown>): Promise<MessageResponse> {
    const { data } = await apiClient.post<MessageResponse>(endpoints.projects.create, payload);
    return data;
  },

  /** Update a project by id. */
  async update(id: string | number, payload: Record<string, unknown>): Promise<MessageResponse> {
    const { data } = await apiClient.put<MessageResponse>(endpoints.projects.update(id), payload);
    return data;
  },
};
