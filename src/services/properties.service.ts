import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { Property } from "@/types";
import type { MessageResponse, PropertyDetailResponse } from "@/lib/api/types";

/** CRUD for property listings. */
export const propertiesService = {
  /** List all properties. */
  async list(): Promise<Property[]> {
    const { data } = await apiClient.get<Property[]>(endpoints.properties.list);
    return data;
  },

  /** Fetch a single property by id (response wraps it under `property`). */
  async getById(id: string | number): Promise<Property> {
    const { data } = await apiClient.get<PropertyDetailResponse>(endpoints.properties.byId(id));
    return data.property;
  },

  /** Create a property. */
  async create(payload: Record<string, unknown>): Promise<MessageResponse> {
    const { data } = await apiClient.post<MessageResponse>(endpoints.properties.create, payload);
    return data;
  },

  /** Update a property by id. */
  async update(id: string | number, payload: Record<string, unknown>): Promise<MessageResponse> {
    const { data } = await apiClient.put<MessageResponse>(endpoints.properties.update(id), payload);
    return data;
  },
};
