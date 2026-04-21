import { useQuery } from "@tanstack/react-query";
import type { IzinItem } from "../types";
import { layananIzinService } from "../services/layananIzinService";

export function useIzinDetail(id: string) {
    return useQuery<IzinItem>({
        queryKey: ["izinDetail", id],
        queryFn: () => layananIzinService.getIzinDetail(id),
        enabled: !!id,
        staleTime: 2 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
}

