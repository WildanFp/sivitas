import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/constants/queryKeys";
import { kegiatanService } from "../services/kegiatanService";
import type { LevelKegiatanParams } from "../types";

export const useGetLevelKegiatan = (params?: LevelKegiatanParams) => {
  return useQuery({
    queryKey: queryKeys.kegiatan.levelKegiatan(params),
    queryFn: () => kegiatanService.getLevelKegiatan(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
};
