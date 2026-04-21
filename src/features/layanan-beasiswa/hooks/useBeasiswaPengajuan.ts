import { useQuery } from "@tanstack/react-query";
import {
    BeasiswaPengajuanListParams,
    BeasiswaPengajuanListResponse,
} from "../types";
import { layananBeasiswaService } from "../services/layananBeasiswaService";

export const useBeasiswaPengajuanList = (
    params: BeasiswaPengajuanListParams
) => {
    return useQuery<BeasiswaPengajuanListResponse>({
        queryKey: ["beasiswaPengajuan", params],
        queryFn: () => layananBeasiswaService.getBeasiswaPengajuanList(params),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};
