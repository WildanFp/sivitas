import { useQuery } from "@tanstack/react-query";
import { globalService, ListMahasiswaParams, ListMahasiswaResponse, DosenListParams, DosenListResponse } from "@/services/globalService";
import { PegawaiParams, PegawaiResponse } from "@/features/employee/types";

export const useGlobalMahasiswaList = (params?: ListMahasiswaParams) => {
    return useQuery<ListMahasiswaResponse>({
        queryKey: ["global", "mahasiswa", params],
        queryFn: () => globalService.getMahasiswa(params),
        staleTime: 5 * 60 * 1000,
    });
};

export const useGlobalDosenList = (params?: DosenListParams) => {
    return useQuery<DosenListResponse>({
        queryKey: ["global", "dosen", params],
        queryFn: () => globalService.getDosen(params),
        staleTime: 5 * 60 * 1000,
    });
};

export const useGlobalPegawaiList = (params?: PegawaiParams) => {
    return useQuery<PegawaiResponse>({
        queryKey: ["global", "pegawai", params],
        queryFn: () => globalService.getPegawai(params),
        staleTime: 5 * 60 * 1000,
    });
};

