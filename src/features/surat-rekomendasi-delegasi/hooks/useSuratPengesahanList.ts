import { useQuery } from "@tanstack/react-query";
import {
    SuratPengesahanListParams,
    SuratPengesahanListResponse,
} from "../types";
import { suratPengesahanService } from "../services";

export const useSuratPengesahanList = (params: SuratPengesahanListParams) => {
    return useQuery<SuratPengesahanListResponse>({
        queryKey: ["suratPengesahanList", params],
        queryFn: () => suratPengesahanService.getSuratPengesahanList(params),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};
