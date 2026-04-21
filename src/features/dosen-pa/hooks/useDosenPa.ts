import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { dosenPaService } from "../services/dosenPaService";
import type {
    JadwalBimbinganParams,
    TambahJadwalBimbinganBody,
    UpdateStatusBimbinganBody,
} from "../types/dosenPa";

export function useJadwalBimbingan(params?: JadwalBimbinganParams) {
    return useQuery({
        queryKey: ["dosen-pa", "jadwal", params],
        queryFn: () => dosenPaService.getJadwalBimbingan(params),
        staleTime: 2 * 60 * 1000,
    });
}

export function useDosenBimbingan() {
    return useQuery({
        queryKey: ["dosen-pa", "dosen-bimbingan"],
        queryFn: () => dosenPaService.getDosenBimbingan(),
        staleTime: 5 * 60 * 1000,
    });
}

export function useTambahJadwal() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body: TambahJadwalBimbinganBody) =>
            dosenPaService.tambahJadwalBimbingan(body),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["dosen-pa"] });
        },
    });
}

export function useUpdateStatusBimbingan() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body: UpdateStatusBimbinganBody) =>
            dosenPaService.updateStatusBimbingan(body),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["dosen-pa", "jadwal"] });
        },
    });
}

export function useCountJadwalBimbingan() {
    return useQuery({
        queryKey: ["dosen-pa", "count-jadwal"],
        queryFn: () => dosenPaService.countJadwalBimbingan(),
        staleTime: 5 * 60 * 1000,
    });
}

export function useCountMahasiswaBimbingan() {
    return useQuery({
        queryKey: ["dosen-pa", "count-mahasiswa"],
        queryFn: () => dosenPaService.countMahasiswaBimbingan(),
        staleTime: 5 * 60 * 1000,
    });
}
