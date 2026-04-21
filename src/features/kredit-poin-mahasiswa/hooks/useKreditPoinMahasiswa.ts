import { useQuery } from "@tanstack/react-query";
import {
    KreditPoinMahasiswaListParams,
    KreditPoinMahasiswaListResponse,
} from "../types";
import { kreditPoinMahasiswaService } from "../services/kreditPoinMahasiswaService";

export const useKreditPoinMahasiswaList = (
    params: KreditPoinMahasiswaListParams,
) => {
    return useQuery<KreditPoinMahasiswaListResponse>({
        queryKey: ["kreditPoinMahasiswa", params],
        queryFn: () => kreditPoinMahasiswaService.getKreditPoinMahasiswa(params),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};

export const useNamaBidangCp = () => {
    return useQuery({
        queryKey: ["namaBidangCp"],
        queryFn: () => kreditPoinMahasiswaService.getNamaBidangCp(),
        staleTime: 30 * 60 * 1000, // 30 minutes since bidang CP data changes less frequently
        gcTime: 60 * 60 * 1000,
    });
};
