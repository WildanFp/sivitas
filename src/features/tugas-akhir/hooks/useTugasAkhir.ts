import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { tugasAkhirService } from "../services/tugasAkhirService";
import { getCurrentUserId } from "@/utils/jwt";
import type {
    CreateJudulBody,
    CreateSeminarBody,
    CreateBimbinganBody,
} from "../types";

const KEY = "tugas-akhir";

export const usePeriodeAktif = () => {
    return useQuery({
        queryKey: [KEY, "periode"],
        queryFn: () => tugasAkhirService.getPeriodeAktif(),
        staleTime: 5 * 60 * 1000,
    });
};

export const useListDosen = () => {
    return useQuery({
        queryKey: [KEY, "dosen"],
        queryFn: () => tugasAkhirService.getListDosen(),
        staleTime: 5 * 60 * 1000,
    });
};

export const useMyJudul = () => {
    return useQuery({
        queryKey: [KEY, "judul"],
        queryFn: () => {
            const idMahasiswa = getCurrentUserId();
            if (!idMahasiswa) {
                throw new Error("User ID not found. Please login again.");
            }
            return tugasAkhirService.getMyJudul(idMahasiswa);
        },
        staleTime: 2 * 60 * 1000,
    });
};

export const useCreateJudul = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({
            body,
            files,
        }: {
            body: CreateJudulBody;
            files?: {
                proposal_file?: File;
                khs_file?: File;
                application_form_file?: File;
            };
        }) => tugasAkhirService.createJudul(body, files),
        onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
    });
};

export const useUpdateJudul = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({
            id,
            body,
            files,
        }: {
            id: number;
            body: Partial<CreateJudulBody>;
            files?: {
                proposal_file?: File;
                khs_file?: File;
                application_form_file?: File;
            };
        }) => tugasAkhirService.updateJudul(id, body, files),
        onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
    });
};

export const useSubmitJudul = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => tugasAkhirService.submitJudul(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
    });
};

export const useSeminarsByJudul = (idJudul: number | null) => {
    return useQuery({
        queryKey: [KEY, "seminar", idJudul],
        queryFn: () => tugasAkhirService.getSeminarsByJudul(idJudul!),
        enabled: !!idJudul,
        staleTime: 2 * 60 * 1000,
    });
};

export const useCreateSeminar = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({
            body,
            turnitinFile,
        }: {
            body: CreateSeminarBody;
            turnitinFile?: File;
        }) => tugasAkhirService.createSeminar(body, turnitinFile),
        onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
    });
};

export const useMyBimbingan = () => {
    return useQuery({
        queryKey: [KEY, "bimbingan"],
        queryFn: () => tugasAkhirService.getMyBimbingan(),
        staleTime: 2 * 60 * 1000,
    });
};

export const useCreateBimbingan = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (body: CreateBimbinganBody) =>
            tugasAkhirService.createBimbingan(body),
        onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
    });
};

export const useUpdateBimbingan = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({
            id,
            body,
        }: {
            id: number;
            body: Partial<CreateBimbinganBody>;
        }) => tugasAkhirService.updateBimbingan(id, body),
        onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
    });
};

export const useDeleteBimbingan = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => tugasAkhirService.deleteBimbingan(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
    });
};
