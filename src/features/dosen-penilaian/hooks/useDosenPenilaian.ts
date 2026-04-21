import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { dosenPenilaianService } from "../services/dosenPenilaianService";
import type {
    TugasParams,
    TugasIndividuParams,
    TugasKelompokParams,
    UpdateNilaiIndividuBody,
    UpdateNilaiKelompokBody,
    UpdatePrepostScoreBody,
    UpdateLaporanUjianBody,
} from "../types/dosenPenilaian";

// Tugas Hooks
export function useDosenTugas(params?: TugasParams) {
    return useQuery({
        queryKey: ["dosen-tugas", "list", params],
        queryFn: () => dosenPenilaianService.getListTugas(params),
        staleTime: 2 * 60 * 1000,
    });
}

export function useDosenTugasIndividu(params?: TugasIndividuParams) {
    return useQuery({
        queryKey: ["dosen-tugas", "individu", params],
        queryFn: () => dosenPenilaianService.getListTugasIndividu(params),
        staleTime: 2 * 60 * 1000,
        enabled: !!params?.id_bloktugas,
    });
}

export function useDosenTugasKelompok(params?: TugasKelompokParams) {
    return useQuery({
        queryKey: ["dosen-tugas", "kelompok", params],
        queryFn: () => dosenPenilaianService.getListTugasKelompok(params),
        staleTime: 2 * 60 * 1000,
        enabled: !!params?.id_bloktugas,
    });
}

export function useUpdateTugasIndividu() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, body }: { id: number; body: UpdateNilaiIndividuBody }) =>
            dosenPenilaianService.updateTugasIndividu(id, body),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["dosen-tugas"] });
        },
    });
}

export function useUpdateTugasKelompok() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, body }: { id: number; body: UpdateNilaiKelompokBody }) =>
            dosenPenilaianService.updateTugasKelompok(id, body),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["dosen-tugas"] });
        },
    });
}

// Praktikum Hooks
export function useDosenPraktikum(params?: TugasParams) {
    return useQuery({
        queryKey: ["dosen-praktikum", "list", params],
        queryFn: () => dosenPenilaianService.getListPraktikum(params),
        staleTime: 2 * 60 * 1000,
    });
}

export function useDosenPraktikumDetail(id: number) {
    return useQuery({
        queryKey: ["dosen-praktikum", "detail", id],
        queryFn: () => dosenPenilaianService.getDetailPraktikum(id),
        staleTime: 5 * 60 * 1000,
        enabled: !!id,
    });
}

export function useUpdatePrepostScore() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, body }: { id: number; body: UpdatePrepostScoreBody }) =>
            dosenPenilaianService.updatePrepostScore(id, body),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["dosen-praktikum"] });
        },
    });
}

export function useUpdateLaporanUjian() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, body }: { id: number; body: UpdateLaporanUjianBody }) =>
            dosenPenilaianService.updateLaporanUjian(id, body),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["dosen-praktikum"] });
        },
    });
}
