import { useQuery } from "@tanstack/react-query";
import {
    IzinListParams,
    IzinListResponse,
} from "../types";
import { layananIzinService } from "../services/layananIzinService";

export const useIzinList = (params: IzinListParams) => {
    return useQuery<IzinListResponse>({
        queryKey: ["izinList", params],
        queryFn: () => layananIzinService.getIzinList(params),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};
