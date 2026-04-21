import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { mahasiswaBlokService } from "../services/mahasiswaBlokService";
import {
    CreateMahasiswaBlokPayload,
    UpdateMahasiswaBlokPayload,
    CreateDosenPblPayload,
    UpdateDosenPblPayload,
    CreateDosenTrainerPayload,
    UpdateDosenTrainerPayload,
    KehadiranType,
} from "../types/mahasiswaBlok";

// ── PBL Group Summary ─────────────────────────────────────────────────

export const usePblGroupSummary = (idBlok: number, keyword?: string) => {
    return useQuery({
        queryKey: ["pbl-group-summary", idBlok, keyword],
        queryFn: () => mahasiswaBlokService.getPblGroupSummary(idBlok, keyword),
        enabled: !!idBlok,
    });
};

// ── Mahasiswa Blok ────────────────────────────────────────────────────

export const useMahasiswaBlok = (params: { idBlok: number; limit?: number; page?: number; keyword?: string }) => {
    return useQuery({
        queryKey: ["mahasiswa-blok", params],
        queryFn: () => mahasiswaBlokService.getMahasiswaBlok(params),
        enabled: !!params.idBlok,
    });
};

export const useCreateMahasiswaBlok = (idBlok: number) => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (payload: CreateMahasiswaBlokPayload) => mahasiswaBlokService.createMahasiswaBlok(payload),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["pbl-group-summary", idBlok] });
            qc.invalidateQueries({ queryKey: ["mahasiswa-blok"] });
        },
    });
};

export const useUpdateMahasiswaBlok = (idBlok: number) => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: UpdateMahasiswaBlokPayload }) =>
            mahasiswaBlokService.updateMahasiswaBlok(id, payload),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["pbl-group-summary", idBlok] });
            qc.invalidateQueries({ queryKey: ["mahasiswa-blok"] });
        },
    });
};

export const useDeleteMahasiswaBlok = (idBlok: number) => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => mahasiswaBlokService.deleteMahasiswaBlok(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["pbl-group-summary", idBlok] });
            qc.invalidateQueries({ queryKey: ["mahasiswa-blok"] });
        },
    });
};

// ── Dosen PBL ─────────────────────────────────────────────────────────

export const useDosenPbl = (params: { idBlok: number; limit?: number; page?: number; keyword?: string }) => {
    return useQuery({
        queryKey: ["dosen-pbl", params],
        queryFn: () => mahasiswaBlokService.getDosenPbl(params),
        enabled: !!params.idBlok,
    });
};

export const useCreateDosenPbl = (idBlok: number) => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (payload: CreateDosenPblPayload) => mahasiswaBlokService.createDosenPbl(payload),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["dosen-pbl", { id_blok: idBlok }] }),
    });
};

export const useUpdateDosenPbl = (idBlok: number) => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: UpdateDosenPblPayload }) =>
            mahasiswaBlokService.updateDosenPbl(id, payload),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["dosen-pbl"] }),
    });
};

export const useDeleteDosenPbl = (idBlok: number) => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => mahasiswaBlokService.deleteDosenPbl(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["dosen-pbl"] }),
    });
};

// ── Dosen Trainer ─────────────────────────────────────────────────────

export const useDosenTrainer = (params: { idBlok: number; limit?: number; page?: number; keyword?: string }) => {
    return useQuery({
        queryKey: ["dosen-trainer", params],
        queryFn: () => mahasiswaBlokService.getDosenTrainer(params),
        enabled: !!params.idBlok,
    });
};

export const useCreateDosenTrainer = (idBlok: number) => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (payload: CreateDosenTrainerPayload) => mahasiswaBlokService.createDosenTrainer(payload),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["dosen-trainer"] }),
    });
};

export const useUpdateDosenTrainer = (idBlok: number) => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: UpdateDosenTrainerPayload }) =>
            mahasiswaBlokService.updateDosenTrainer(id, payload),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["dosen-trainer"] }),
    });
};

export const useDeleteDosenTrainer = (idBlok: number) => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => mahasiswaBlokService.deleteDosenTrainer(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: ["dosen-trainer"] }),
    });
};

// ── Kehadiran ─────────────────────────────────────────────────────────

export const useKehadiranBlok = (idBlok: number, type: KehadiranType, enabled = false) => {
    return useQuery({
        queryKey: ["kehadiran-blok", idBlok, type],
        queryFn: () => mahasiswaBlokService.getKehadiranBlok(idBlok, type),
        enabled: !!idBlok && enabled,
    });
};
