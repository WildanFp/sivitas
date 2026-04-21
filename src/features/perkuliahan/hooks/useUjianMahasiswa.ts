import { useQuery } from "@tanstack/react-query";
import { ujianMahasiswaService } from "../services/ujianMahasiswaService";
import type { UjianMahasiswaParams } from "../types/ujian";

export function useUjianMahasiswa(params?: UjianMahasiswaParams) {
    return useQuery({
        queryKey: ["ujian-mahasiswa", "list", params],
        queryFn: () => ujianMahasiswaService.getListUjian(params ?? {}),
        staleTime: 2 * 60 * 1000,
    });
}
