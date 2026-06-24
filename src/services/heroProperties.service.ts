import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type { HeroPropertiesResponse } from "@/lib/api/types";

/** Manage which properties appear in the public site's hero section. */
export const heroPropertiesService = {
  /** Fetch hero and non-hero property lists. */
  async list(): Promise<HeroPropertiesResponse> {
    const { data } = await apiClient.get<HeroPropertiesResponse>(endpoints.heroProperties.list);
    return data;
  },

  /** Add a property to the hero section. */
  async add(id: string | number): Promise<void> {
    await apiClient.post(endpoints.heroProperties.add(id), {});
  },

  /** Remove a property from the hero section. */
  async remove(id: string | number): Promise<void> {
    await apiClient.delete(endpoints.heroProperties.remove(id));
  },
};
