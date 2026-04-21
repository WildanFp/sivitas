import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/constants/queryKeys";
import { beasiswaService } from "../services/beasiswaService";
import { BeasiswaParams } from "../types";

export const useGetBeasiswa = (params?: BeasiswaParams) => {
  return useQuery({
    queryKey: queryKeys.beasiswa.list(params),
    queryFn: () => beasiswaService.getBeasiswa(params),
    staleTime: 5 * 60 * 1000,
  });
};
