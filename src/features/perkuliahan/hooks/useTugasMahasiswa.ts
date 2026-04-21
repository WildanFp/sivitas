import { useQuery } from "@tanstack/react-query";
import { tugasMahasiswaService } from "../services/tugasMahasiswaService";
import type { TugasMahasiswaParams } from "../types/tugas";

export function useTugasMahasiswa(params?: TugasMahasiswaParams) {
    return useQuery({
        queryKey: ["tugas-mahasiswa", "list", params],
        queryFn: () => tugasMahasiswaService.getListTugas(params ?? {}),
        staleTime: 2 * 60 * 1000,
    });
}
