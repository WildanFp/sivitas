import { useQuery } from "@tanstack/react-query";
import { praktikumMahasiswaService } from "../services/praktikumMahasiswaService";
import type { PraktikumMahasiswaParams } from "../types/praktikum";

export function usePraktikumMahasiswa(params?: PraktikumMahasiswaParams) {
    return useQuery({
        queryKey: ["praktikum-mahasiswa", "list", params],
        queryFn: () => praktikumMahasiswaService.getListPraktikum(params ?? {}),
        staleTime: 2 * 60 * 1000,
    });
}
