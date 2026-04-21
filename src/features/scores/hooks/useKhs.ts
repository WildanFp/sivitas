import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { khsService } from "../services/khsService";
import { ListKhsParams, ListKhsResponse, IpkResponse } from "../types";

export const useKhsList = (params?: ListKhsParams) => {
    return useQuery<ListKhsResponse>({
        queryKey: ["khs", "list", params],
        queryFn: () => khsService.getKhsList(params),
        staleTime: 5 * 60 * 1000,
    });
};

export const useKhsListPaginated = (params?: ListKhsParams) => {
    const page = params?.page ?? 1;
    const limit = params?.limit ?? 10;
    const offset = params?.offset ?? 0;

    return useQuery<ListKhsResponse>({
        queryKey: ["khs", "list", "paginated", { ...params, page, limit, offset }],
        queryFn: () =>
            khsService.getKhsList({
                ...params,
                page,
                limit,
                offset,
            }),
        staleTime: 5 * 60 * 1000,
    });
};

export const useIpk = () => {
    return useQuery<IpkResponse>({
        queryKey: ["khs", "ipk"],
        queryFn: () => khsService.getIpk(),
        staleTime: 5 * 60 * 1000,
    });
};

export const useSyncKhs = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => khsService.syncKhs(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["khs"] });
        },
    });
};
