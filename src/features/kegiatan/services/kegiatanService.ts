import type { LevelKegiatanResponse, LevelKegiatanParams } from "../types";

export const kegiatanService = {
  getLevelKegiatan: async (
    params?: LevelKegiatanParams,
  ): Promise<LevelKegiatanResponse> => {
    // Use Next.js API route as proxy to avoid CORS issues
    const queryParams = new URLSearchParams();
    if (params?.limit) queryParams.append("limit", params.limit.toString());
    if (params?.page) queryParams.append("page", params.page.toString());

    const response = await fetch(
      `/api/kegiatan/level-kegiatan?${queryParams.toString()}`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch kegiatan data");
    }

    return response.json();
  },
};
