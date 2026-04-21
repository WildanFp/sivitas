import { useQuery } from "@tanstack/react-query";
import type { SuratPengesahanItem } from "../types";
import { suratPengesahanService } from "../services";

export const useSuratPengesahanDetail = (id: string | null) => {
    return useQuery<SuratPengesahanItem>({
        queryKey: ["suratPengesahanDetail", id],
        queryFn: () => suratPengesahanService.getSuratPengesahanDetail(id!),
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};
