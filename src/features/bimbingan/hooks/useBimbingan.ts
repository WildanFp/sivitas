import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { bimbinganService } from "../services/bimbinganService";
import {
    ListJadwalBimbinganParams,
    ListJadwalBimbinganResponse,
    CreateJadwalBimbinganBody,
} from "../types";

export const useListJadwalBimbingan = (params?: ListJadwalBimbinganParams) => {
    return useQuery<ListJadwalBimbinganResponse>({
        queryKey: ["bimbingan", "jadwal", params],
        queryFn: () => bimbinganService.getListJadwalBimbingan(params),
        staleTime: 2 * 60 * 1000,
    });
};

export const useHistoryBimbingan = (params?: ListJadwalBimbinganParams) => {
    return useQuery<ListJadwalBimbinganResponse>({
        queryKey: ["bimbingan", "history", params],
        queryFn: () => bimbinganService.getHistoryBimbingan(params),
        staleTime: 2 * 60 * 1000,
    });
};

export const useCreateJadwalBimbingan = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (body: CreateJadwalBimbinganBody) =>
            bimbinganService.createJadwalBimbingan(body),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["bimbingan"] });
        },
    });
};
